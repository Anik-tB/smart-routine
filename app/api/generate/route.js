// app/api/generate/route.js
// ─────────────────────────────────────────────────────────────────────────────
// POST /api/generate
//
// Request body:
//   {
//     "selections": {
//       "1": ["A", "B"],   // courseId → array of section_name strings
//       "2": ["A"]
//     }
//   }
//
// Response:
//   { "routines": [ [ {...slot}, {...slot}, … ], … ] }
//
// Each slot object in the response:
//   { section, course, teacher, day, start, end, room }
// ─────────────────────────────────────────────────────────────────────────────

import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { generateRoutines } from '@/lib/scheduler';

export async function POST(request) {
  try {
    const body = await request.json();
    const { selections } = body; // { courseId: [sectionName, ...] }

    if (!selections || Object.keys(selections).length === 0) {
      return NextResponse.json(
        { error: 'No selections provided.' },
        { status: 400 }
      );
    }

    // ── Fetch all selected section rows from DB ───────────────────────────
    // We query each course's chosen sections in one joined query.
    const courseIds    = Object.keys(selections).map(Number);
    const sectionsByCourse = new Map();

    for (const courseId of courseIds) {
      const sectionNames = selections[String(courseId)];
      if (!sectionNames || sectionNames.length === 0) continue;

      // Build placeholders: ?,?,?
      const placeholders = sectionNames.map(() => '?').join(', ');

      const rows = await query(
        `SELECT
           cs.section_id,
           cs.section_name,
           cs.day,
           cs.start_time,
           cs.end_time,
           cs.room,
           cs.course_id,
           c.course_name,
           t.teacher_id,
           t.teacher_name
         FROM class_sections cs
         JOIN courses  c ON cs.course_id  = c.course_id
         JOIN teachers t ON cs.teacher_id = t.teacher_id
         WHERE cs.course_id = ? AND cs.section_name IN (${placeholders})`,
        [courseId, ...sectionNames]
      );

      sectionsByCourse.set(courseId, rows);
    }

    // ── Run the backtracking scheduler ────────────────────────────────────
    const rawRoutines = generateRoutines(sectionsByCourse);

    // ── Shape the output ──────────────────────────────────────────────────
    const fmt = (t) => (t ? String(t).substring(0, 5) : t);

    const routines = rawRoutines.map((slots) =>
      slots.map((slot) => ({
        section:  slot.section_name,
        course:   slot.course_name,
        teacher:  slot.teacher_name,
        day:      slot.day,
        start:    fmt(slot.start_time),
        end:      fmt(slot.end_time),
        room:     slot.room,
      }))
    );

    // ── Sort by priority: earliest finish time = Option 1 ─────────────────
    // Score = latest end_time across all slots in the routine (HH:MM string)
    function routineScore(slots) {
      const maxEnd = slots.reduce(
        (max, s) => (s.end > max ? s.end : max),
        '00:00'
      );
      // Tiebreak: fewer distinct days = better (more compact schedule)
      const distinctDays = new Set(slots.map((s) => s.day)).size;
      return maxEnd + String(distinctDays).padStart(2, '0');
    }

    routines.sort((a, b) => routineScore(a).localeCompare(routineScore(b)));

    return NextResponse.json({ routines });
  } catch (err) {
    console.error('[/api/generate] Error:', err);
    return NextResponse.json(
      { error: 'Failed to generate routines. Please try again.' },
      { status: 500 }
    );
  }
}
