'use client';
// components/RoutineTable.js
// Displays one routine as a REAL timetable:
// Day pairs: SAT+TUE, SUN+WED | Rows = time slots | Cells = classes

const DAY_COLOR = {
  Saturday:  { main: '#6366f1', light: 'rgba(99,102,241,0.12)'  },
  Sunday:    { main: '#f59e0b', light: 'rgba(245,158,11,0.12)'  },
  Monday:    { main: '#10b981', light: 'rgba(16,185,129,0.12)'  },
  Tuesday:   { main: '#3b82f6', light: 'rgba(59,130,246,0.12)'  },
  Wednesday: { main: '#ec4899', light: 'rgba(236,72,153,0.12)'  },
  Thursday:  { main: '#8b5cf6', light: 'rgba(139,92,246,0.12)'  },
  Friday:    { main: '#14b8a6', light: 'rgba(20,184,166,0.12)'  },
};

// Day pair groups: [ [primary, paired] ]
const DAY_PAIRS = [
  ['Saturday',  'Tuesday'],
  ['Sunday',    'Wednesday'],
  ['Monday',    'Thursday'],
  ['Friday',    null],
];

// Collect unique time slots sorted
function getTimeSlots(slotsForDays) {
  const times = new Map();
  for (const slot of slotsForDays) {
    const key = `${slot.start}|${slot.end}`;
    if (!times.has(key)) times.set(key, { start: slot.start, end: slot.end });
  }
  return [...times.values()].sort((a, b) => a.start.localeCompare(b.start));
}

export default function RoutineTable({ routine, index }) {
  // Group by day
  const byDay = new Map();
  for (const slot of routine) {
    if (!byDay.has(slot.day)) byDay.set(slot.day, []);
    byDay.get(slot.day).push(slot);
  }

  // Unique days present in this routine
  const activeDays = new Set(byDay.keys());

  // Which pairs are active
  const activePairs = DAY_PAIRS.filter(
    ([a, b]) => activeDays.has(a) || (b && activeDays.has(b))
  );

  const totalClasses = routine.length;
  const totalDays = activeDays.size;

  // Latest end time across all slots — shown as finish indicator
  const latestEnd = routine.reduce(
    (max, s) => (s.end > max ? s.end : max),
    '00:00'
  );
  const finishesByTarget = latestEnd <= '13:51';

  return (
    <div className="routine-card">
      {/* Header */}
      <div className="routine-header">
        <div className="routine-badge">Option {index + 1}</div>
        {index === 0 && <span className="routine-best">⭐ Best Pick</span>}
        <div className="routine-stats">
          {totalClasses} class{totalClasses !== 1 ? 'es' : ''} • {totalDays} day{totalDays !== 1 ? 's' : ''}
          {' '}•{' '}
          <span style={{ color: finishesByTarget ? 'var(--success)' : 'var(--warning)' }}>
            Ends {latestEnd}
            {finishesByTarget ? ' ✓' : ''}
          </span>
        </div>
      </div>

      {/* One timetable per day pair */}
      <div className="routine-pairs">
        {activePairs.map(([dayA, dayB]) => {
          const slotsA = byDay.get(dayA) || [];
          const slotsB = dayB ? (byDay.get(dayB) || []) : [];
          const allSlots = [...slotsA, ...slotsB];
          const timeSlots = getTimeSlots(allSlots);
          const showB = dayB && (slotsA.length > 0 || slotsB.length > 0);

          return (
            <div key={dayA} className="pair-table">
              {/* Day pair header — empty first cell for time column */}
              <div className={`pair-header ${!showB ? 'single' : ''}`}>
                <div /> {/* time col spacer */}
                <div className="pair-day-head" style={{ color: DAY_COLOR[dayA]?.main, borderBottomColor: DAY_COLOR[dayA]?.main }}>
                  {dayA}
                </div>
                {showB && dayB && (
                  <div className="pair-day-head" style={{ color: DAY_COLOR[dayB]?.main, borderBottomColor: DAY_COLOR[dayB]?.main }}>
                    {dayB}
                  </div>
                )}
              </div>

              {/* Time rows */}
              <div className="pair-rows">
                {timeSlots.map((ts) => {
                  const classA = slotsA.find((s) => s.start === ts.start);
                  const classB = slotsB.find((s) => s.start === ts.start);

                  return (
                    <div key={ts.start} className={`pair-row ${!showB ? 'single' : ''}`}>
                      {/* Time label */}
                      <div className="pair-time">
                        <span>{ts.start.slice(0, 5)}</span>
                        <span className="pair-time-sep">–</span>
                        <span>{ts.end.slice(0, 5)}</span>
                      </div>

                      {/* Day A cell */}
                      <div className="pair-cell-wrap">
                        {classA ? (
                          <ClassCell slot={classA} day={dayA} />
                        ) : (
                          <div className="pair-cell-empty" />
                        )}
                      </div>

                      {/* Day B cell */}
                      {showB && dayB && (
                        <div className="pair-cell-wrap">
                          {classB ? (
                            <ClassCell slot={classB} day={dayB} />
                          ) : (
                            <div className="pair-cell-empty" />
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ClassCell({ slot, day }) {
  const color = DAY_COLOR[day] || { main: '#6366f1', light: 'rgba(99,102,241,0.12)' };
  return (
    <div
      className="class-cell"
      style={{ borderLeftColor: color.main, background: color.light }}
    >
      <div className="cc-top">
        <span className="cc-course">{slot.course}</span>
        <span className="cc-badge" style={{ color: color.main, background: color.main + '22' }}>
          Sec {slot.section}
        </span>
      </div>
      <div className="cc-bottom">
        <span className="cc-info">👤 {slot.teacher}</span>
        <span className="cc-info">🚪 {slot.room}</span>
      </div>
    </div>
  );
}
