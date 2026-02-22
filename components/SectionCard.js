'use client';
// components/SectionCard.js
// Renders one day-slot for a logical section.
// isSelected   → highlighted green (checked)
// isConflicted → dimmed with warning label, but still clickable

const DAY_COLORS = {
  Saturday:  { bg: '#6366f1', text: '#a5b4fc' },
  Sunday:    { bg: '#f59e0b', text: '#fcd34d' },
  Monday:    { bg: '#10b981', text: '#6ee7b7' },
  Tuesday:   { bg: '#3b82f6', text: '#93c5fd' },
  Wednesday: { bg: '#ec4899', text: '#f9a8d4' },
  Thursday:  { bg: '#8b5cf6', text: '#c4b5fd' },
  Friday:    { bg: '#14b8a6', text: '#5eead4' },
};

export default function SectionCard({ slot, isSelected, isConflicted, onToggle }) {
  const dayStyle = DAY_COLORS[slot.day] || { bg: '#94a3b8', text: '#cbd5e1' };

  return (
    <div
      className={`section-card ${isSelected ? 'selected' : ''} ${isConflicted ? 'conflicted' : ''}`}
      onClick={onToggle}
      title={isConflicted ? '⚠ Time conflict with another selected section — you can still select, but may reduce valid routines' : ''}
    >
      {/* Checkbox */}
      <div className="section-check">
        <div className={`checkbox ${isSelected ? 'checked' : ''} ${isConflicted && !isSelected ? 'conflict-warn' : ''}`}>
          {isSelected && <span className="check-mark">✓</span>}
          {isConflicted && !isSelected && <span className="check-mark" style={{ color: '#f59e0b' }}>!</span>}
        </div>
      </div>

      {/* Section info */}
      <div className="section-info">
        <div className="section-top-row">
          <span className="section-badge">Sec {slot.section_name}</span>
          <span className="section-teacher">👤 {slot.teacher_name}</span>
        </div>
        <div className="section-schedule">
          <span
            className="day-pill"
            style={{
              background: dayStyle.bg + '22',
              color: dayStyle.text,
              borderColor: dayStyle.bg + '55',
            }}
          >
            {slot.day}
          </span>
          <span className="time-range">
            🕐 {slot.start_time.slice(0, 5)} – {slot.end_time.slice(0, 5)}
          </span>
          <span className="room-tag">🚪 {slot.room}</span>
        </div>
      </div>

      {/* Conflict warning pill — still clickable */}
      {isConflicted && !isSelected && (
        <div className="conflict-label">⚠ Conflict</div>
      )}
    </div>
  );
}
