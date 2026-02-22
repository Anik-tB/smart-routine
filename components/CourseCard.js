'use client';
// components/CourseCard.js
import { useState, useMemo } from 'react';
import SectionCard from './SectionCard';

export default function CourseCard({
  course,
  selectedSections,  // Set<sectionName>
  conflictedKeys,    // Set<"courseId_sectionName">
  onSectionToggle,
}) {
  const [collapsed, setCollapsed] = useState(false);

  // Group flat section-day rows by section_name
  const logicalSections = useMemo(() => {
    const map = new Map();
    for (const slot of course.sections) {
      const key = slot.section_name;
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(slot);
    }
    return Array.from(map.entries());
  }, [course.sections]);

  const selCount = selectedSections.size;

  return (
    <div className={`course-card ${selCount > 0 ? 'has-selection' : ''}`}>
      {/* Course header */}
      <button
        className="course-header"
        onClick={() => setCollapsed((c) => !c)}
        aria-expanded={!collapsed}
      >
        <div className="course-title">
          <span className="course-icon">📚</span>
          <span>{course.course_name}</span>
          {selCount > 0 && (
            <span className="selected-badge">
              {selCount} selected ✓
            </span>
          )}
        </div>
        <div className="course-meta">
          <span className="section-count">
            {logicalSections.length} section{logicalSections.length !== 1 ? 's' : ''}
          </span>
          <span className="collapse-arrow">{collapsed ? '▶' : '▼'}</span>
        </div>
      </button>

      {/* Sections list */}
      {!collapsed && (
        <div className="sections-list">
          {logicalSections.map(([sectionName, slots]) => {
            const isSelected   = selectedSections.has(sectionName);
            const isConflicted = !isSelected && conflictedKeys.has(`${course.course_id}_${sectionName}`);
            return (
              <div key={sectionName} className="logical-section">
                {slots.map((slot) => (
                  <SectionCard
                    key={slot.section_id}
                    slot={slot}
                    isSelected={isSelected}
                    isConflicted={isConflicted}
                    onToggle={() => onSectionToggle(course.course_id, sectionName)}
                  />
                ))}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
