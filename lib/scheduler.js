// lib/scheduler.js
// ─────────────────────────────────────────────────────────────────────────────
// RECURSIVE BACKTRACKING SCHEDULER
//
// Input:
//   sectionsByCourse — Map<courseId, SectionRow[]>
//   Each SectionRow represents ONE day of a section. A section that meets
//   on Sat + Mon has TWO rows (same section_name, same teacher, different day).
//
// Strategy:
//   - Group all rows by a composite key: `{courseId}_{sectionName}` so each
//     logical section is treated as a unit with multiple day-slots.
//   - Build a list of courses to pick from.
//   - Recurse: pick one logical section for the current course, check every
//     day-slot of that section against every already-chosen day-slot.
//   - If no conflict → recurse into the next course.
//   - If conflict detected → prune branch immediately.
//   - Base case: all courses assigned → add schedule to results.
// ─────────────────────────────────────────────────────────────────────────────

const DAY_ORDER = [
  'Saturday', 'Sunday', 'Monday', 'Tuesday',
  'Wednesday', 'Thursday', 'Friday',
];

/**
 * Convert "HH:MM:SS" or "HH:MM" to total minutes for comparison.
 * @param {string} timeStr
 * @returns {number}
 */
function toMinutes(timeStr) {
  const parts = timeStr.split(':').map(Number);
  return parts[0] * 60 + parts[1];
}

/**
 * Check whether two class slots (same day, overlapping time) conflict.
 * Rule: (A.start < B.end) AND (B.start < A.end)
 *
 * @param {object} slotA
 * @param {object} slotB
 * @returns {boolean}
 */
function hasConflict(slotA, slotB) {
  if (slotA.day !== slotB.day) return false;           // different day → no conflict
  const aStart = toMinutes(slotA.start_time);
  const aEnd   = toMinutes(slotA.end_time);
  const bStart = toMinutes(slotB.start_time);
  const bEnd   = toMinutes(slotB.end_time);
  return aStart < bEnd && bStart < aEnd;
}

/**
 * Check whether an array of candidate slots conflicts with any already-chosen slot.
 * @param {object[]} candidateSlots  — day-slots of the section we want to add
 * @param {object[]} chosenSlots     — all day-slots chosen so far
 * @returns {boolean}
 */
function conflictsWithChosen(candidateSlots, chosenSlots) {
  for (const candidate of candidateSlots) {
    for (const chosen of chosenSlots) {
      if (hasConflict(candidate, chosen)) return true;  // ← prune here
    }
  }
  return false;
}

/**
 * Sort a routine (flat array of day-slot rows) by day order then start time.
 * @param {object[]} slots
 * @returns {object[]}
 */
function sortRoutine(slots) {
  return [...slots].sort((a, b) => {
    const dayDiff = DAY_ORDER.indexOf(a.day) - DAY_ORDER.indexOf(b.day);
    if (dayDiff !== 0) return dayDiff;
    return toMinutes(a.start_time) - toMinutes(b.start_time);
  });
}

/**
 * MAIN EXPORT
 *
 * @param {Map<string|number, object[]>} sectionsByCourse
 *   Map where key = courseId, value = array of DB rows for that course's
 *   SELECTED sections (may contain multiple rows per logical section).
 *
 * @returns {object[][]}
 *   Array of valid routines.  Each routine is a sorted flat array of day-slot
 *   objects ready for rendering.
 */
export function generateRoutines(sectionsByCourse) {
  const results = [];

  // ── 1. Group rows into logical sections per course ─────────────────────────
  // Structure: courseGroups = [ { courseId, sections: Map<sectionKey, rows[]> } ]
  const courseGroups = [];

  for (const [courseId, rows] of sectionsByCourse.entries()) {
    const sectionMap = new Map();          // sectionKey → day-slot rows[]

    for (const row of rows) {
      const key = `${row.course_id}_${row.section_name}`;
      if (!sectionMap.has(key)) sectionMap.set(key, []);
      sectionMap.get(key).push(row);
    }

    // Convert map to array of section-slot arrays
    const logicalSections = Array.from(sectionMap.values());
    courseGroups.push({ courseId, logicalSections });
  }

  // ── 2. Recursive backtracking ──────────────────────────────────────────────
  /**
   * @param {number}   courseIndex  — which course we are currently assigning
   * @param {object[]} chosenSlots  — flat list of all day-slots committed so far
   * @param {object[]} currentSchedule — flat list of all rows in current partial schedule
   */
  function backtrack(courseIndex, chosenSlots, currentSchedule) {
    // Base case: all courses assigned → valid routine found
    if (courseIndex === courseGroups.length) {
      results.push(sortRoutine([...currentSchedule]));
      return;
    }

    const { logicalSections } = courseGroups[courseIndex];

    // Try each logical section for this course
    for (const sectionSlots of logicalSections) {
      // ── CONFLICT CHECK ── prune branch immediately if any slot conflicts ──
      if (conflictsWithChosen(sectionSlots, chosenSlots)) {
        continue;                          // skip this section, try next
      }

      // No conflict → commit this section and recurse into next course
      backtrack(
        courseIndex + 1,
        [...chosenSlots, ...sectionSlots],
        [...currentSchedule, ...sectionSlots],
      );
    }
    // All sections tried for this course → backtrack automatically (loop ends)
  }

  backtrack(0, [], []);

  return results;  // Array of valid routine arrays
}
