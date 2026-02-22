// app/api/courses/route.js
// ─────────────────────────────────────────────────────────────────────────────
// GET /api/courses
// Returns all courses, each with a list of their class sections (one row per
// day per section as stored in the DB), augmented with teacher name.
// ─────────────────────────────────────────────────────────────────────────────

import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
  try {
    // Fetch all section rows joined with course and teacher info
    const rows = await query(
      `SELECT
         cs.section_id,
         cs.section_name,
         cs.day,
         cs.start_time,
         cs.end_time,
         cs.room,
         c.course_id,
         c.course_name,
         t.teacher_id,
         t.teacher_name
       FROM class_sections cs
       JOIN courses  c ON cs.course_id  = c.course_id
       JOIN teachers t ON cs.teacher_id = t.teacher_id
       ORDER BY c.course_id, cs.section_name, cs.day`
    );

    // Group rows by course
    const courseMap = new Map();
    for (const row of rows) {
      if (!courseMap.has(row.course_id)) {
        courseMap.set(row.course_id, {
          course_id:   row.course_id,
          course_name: row.course_name,
          sections:    [],
        });
      }
      // Format times for display (strip seconds)
      const fmt = (t) => (t ? String(t).substring(0, 5) : t);
      courseMap.get(row.course_id).sections.push({
        section_id:   row.section_id,
        section_name: row.section_name,
        teacher_id:   row.teacher_id,
        teacher_name: row.teacher_name,
        day:          row.day,
        start_time:   fmt(row.start_time),
        end_time:     fmt(row.end_time),
        room:         row.room,
      });
    }

    const courses = Array.from(courseMap.values());
    return NextResponse.json({ courses });
  } catch (err) {
    console.error('[/api/courses] DB error:', err);
    return NextResponse.json(
      { error: 'Failed to fetch courses. Check your database connection.' },
      { status: 500 }
    );
  }
}
