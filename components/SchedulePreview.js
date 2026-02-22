'use client';
// components/SchedulePreview.js
// Shows a compact day-wise view of selected sections + conflicting sections side by side

const DAYS = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const SHORT = {
  Saturday: 'SAT', Sunday: 'SUN', Monday: 'MON',
  Tuesday: 'TUE', Wednesday: 'WED', Thursday: 'THU', Friday: 'FRI',
};
const DAY_COLOR = {
  Saturday: '#6366f1', Sunday: '#f59e0b', Monday: '#10b981',
  Tuesday: '#3b82f6', Wednesday: '#ec4899', Thursday: '#8b5cf6', Friday: '#14b8a6',
};

// Abbreviate course name to 2-4 chars
function abbr(name) {
  const skip = new Set(['and', 'of', 'in', 'the', 'for', 'to']);
  return name.split(' ')
    .filter((w) => !skip.has(w.toLowerCase()))
    .map((w) => w[0].toUpperCase())
    .join('');
}

export default function SchedulePreview({ courses, selections, conflictedKeys }) {
  // Build: day → sorted list of { slot, courseName, courseAbbr, isSelected, isConflicted }
  const byDay = {};

  for (const course of courses) {
    const selSet = selections[course.course_id] || new Set();
    const courseAbbr = abbr(course.course_name);

    for (const slot of course.sections) {
      const isSelected   = selSet.has(slot.section_name);
      const isConflicted = !isSelected && conflictedKeys.has(`${course.course_id}_${slot.section_name}`);
      if (!isSelected && !isConflicted) continue;

      if (!byDay[slot.day]) byDay[slot.day] = [];
      byDay[slot.day].push({ ...slot, courseName: course.course_name, courseAbbr, isSelected, isConflicted });
    }
  }

  const activeDays = DAYS.filter((d) => byDay[d]?.length > 0);
  if (activeDays.length === 0) return null;

  return (
    <div className="schedule-preview">
      <div className="sp-header">
        <span className="sp-title">📅 Schedule Preview</span>
        <span className="sp-legend">
          <span className="sp-dot sp-dot-green" /> Selected &nbsp;
          <span className="sp-dot sp-dot-amber" /> ⚠ Conflict
        </span>
      </div>

      <div className="sp-grid">
        {activeDays.map((day) => {
          const color = DAY_COLOR[day];
          // sort by start_time
          const slots = [...byDay[day]].sort((a, b) =>
            a.start_time.localeCompare(b.start_time)
          );
          // group by time overlap for side-by-side display
          return (
            <div key={day} className="sp-row">
              <div className="sp-day-label" style={{ color, borderColor: color + '66' }}>
                {SHORT[day]}
              </div>
              <div className="sp-slots">
                {slots.map((s, i) => (
                  <div
                    key={i}
                    className={`sp-slot ${s.isSelected ? 'sp-selected' : 'sp-conflict'}`}
                    title={`${s.courseName} – Sec ${s.section_name}\n${s.start_time.slice(0,5)} – ${s.end_time.slice(0,5)}\n${s.teacher_name}`}
                  >
                    <span className="sp-slot-label">
                      {s.isConflicted && <span className="sp-warn-icon">⚠</span>}
                      <strong>{s.courseAbbr}</strong>-{s.section_name}
                    </span>
                    <span className="sp-slot-time">
                      {s.start_time.slice(0, 5)}–{s.end_time.slice(0, 5)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <p className="sp-hint">
        Hover on any block to see full course &amp; teacher info.
      </p>
    </div>
  );
}
