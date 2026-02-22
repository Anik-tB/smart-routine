'use client';
// components/TeacherCourseCard.js
// Shows one course's unique teachers as selectable chips/cards
import { useState, useMemo } from 'react';

export default function TeacherCourseCard({ course, selectedTeachers, onTeacherToggle }) {
  const [collapsed, setCollapsed] = useState(false);

  // Get unique teachers for this course
  const teachers = useMemo(() => {
    const map = new Map();
    for (const slot of course.sections) {
      if (!map.has(slot.teacher_id)) {
        map.set(slot.teacher_id, slot.teacher_name);
      }
    }
    return Array.from(map.entries()); // [[teacher_id, teacher_name], ...]
  }, [course.sections]);

  const selCount = selectedTeachers.size;

  return (
    <div className={`course-card ${selCount > 0 ? 'has-selection' : ''}`}>
      <button
        className="course-header"
        onClick={() => setCollapsed((c) => !c)}
        aria-expanded={!collapsed}
      >
        <div className="course-title">
          <span className="course-icon">📚</span>
          <span>{course.course_name}</span>
          {selCount > 0 && (
            <span className="selected-badge">{selCount} teacher{selCount !== 1 ? 's' : ''} ✓</span>
          )}
        </div>
        <div className="course-meta">
          <span className="section-count">{teachers.length} teacher{teachers.length !== 1 ? 's' : ''}</span>
          <span className="collapse-arrow">{collapsed ? '▶' : '▼'}</span>
        </div>
      </button>

      {!collapsed && (
        <div className="sections-list">
          <div className="teacher-grid">
            {teachers.map(([tid, tname]) => {
              const isSelected = selectedTeachers.has(tid);
              return (
                <button
                  key={tid}
                  className={`teacher-chip ${isSelected ? 'selected' : ''}`}
                  onClick={() => onTeacherToggle(course.course_id, tid)}
                >
                  <span className="tc-check">{isSelected ? '✓' : '+'}</span>
                  <span className="tc-name">👤 {tname}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
