'use client';
// app/page.js — Course & Section Selection Page
import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import CourseCard from '@/components/CourseCard';
import SchedulePreview from '@/components/SchedulePreview';
import NavTabs from '@/components/NavTabs';

// ── Conflict detection helper ────────────────────────────────────────────────
function timesOverlap(aStart, aEnd, bStart, bEnd) {
  const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  return toMin(aStart) < toMin(bEnd) && toMin(bStart) < toMin(aEnd);
}

export default function HomePage() {
  const router = useRouter();
  const [courses, setCourses]       = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);
  const [generating, setGenerating] = useState(false);

  // selections: { [courseId]: Set<sectionName> }  — multiple per course allowed
  const [selections, setSelections] = useState({});

  // ── Fetch courses on mount ─────────────────────────────────────────────────
  useEffect(() => {
    async function fetchCourses() {
      try {
        const res = await fetch('/api/courses');
        if (!res.ok) throw new Error('Failed to fetch courses');
        const data = await res.json();
        setCourses(data.courses || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchCourses();
  }, []);

  // ── Toggle a section (multiple allowed per course) ─────────────────────────
  function handleSectionToggle(courseId, sectionName) {
    setSelections((prev) => {
      const existing = new Set(prev[courseId] || []);
      if (existing.has(sectionName)) existing.delete(sectionName);
      else existing.add(sectionName);
      return { ...prev, [courseId]: existing };
    });
  }

  // ── Build flat list of ALL selected slots (across all courses) ─────────────
  const selectedSlots = useMemo(() => {
    const slots = [];
    for (const course of courses) {
      const selSet = selections[course.course_id];
      if (!selSet || selSet.size === 0) continue;
      for (const slot of course.sections) {
        if (selSet.has(slot.section_name)) slots.push(slot);
      }
    }
    return slots;
  }, [courses, selections]);

  // ── Compute conflicted keys: "courseId_sectionName" ───────────────────────
  // A section conflicts if it's NOT selected AND it overlaps with a selected
  // slot from a DIFFERENT course (within-course conflicts are fine — scheduler handles them)
  const conflictedKeys = useMemo(() => {
    const keys = new Set();
    for (const course of courses) {
      const selSet = selections[course.course_id] || new Set();
      // selected slots from OTHER courses
      const otherSelectedSlots = selectedSlots.filter(
        (s) => s.course_id !== course.course_id
      );
      if (otherSelectedSlots.length === 0) continue;
      // group unselected sections of this course
      const sectionMap = new Map();
      for (const slot of course.sections) {
        if (selSet.has(slot.section_name)) continue;
        if (!sectionMap.has(slot.section_name)) sectionMap.set(slot.section_name, []);
        sectionMap.get(slot.section_name).push(slot);
      }
      for (const [secName, slots] of sectionMap.entries()) {
        outer: for (const unselSlot of slots) {
          for (const otherSlot of otherSelectedSlots) {
            if (unselSlot.day === otherSlot.day &&
                timesOverlap(unselSlot.start_time, unselSlot.end_time,
                             otherSlot.start_time, otherSlot.end_time)) {
              keys.add(`${course.course_id}_${secName}`);
              break outer;
            }
          }
        }
      }
    }
    return keys;
  }, [courses, selections, selectedSlots]);

  // ── Stats ─────────────────────────────────────────────────────────────────
  const totalSelected = Object.values(selections).reduce((s, set) => s + set.size, 0);
  const coursesWithSelection = Object.values(selections).filter((s) => s.size > 0).length;

  // ── Generate routines ──────────────────────────────────────────────────────
  async function handleGenerate() {
    const payload = {};
    for (const [courseId, set] of Object.entries(selections)) {
      if (set.size > 0) payload[courseId] = Array.from(set);
    }
    if (Object.keys(payload).length === 0) {
      alert('Please select at least one section before generating.');
      return;
    }
    setGenerating(true);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ selections: payload }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      sessionStorage.setItem('routines', JSON.stringify(data.routines));
      router.push('/routines');
    } catch (err) {
      alert('Error: ' + err.message);
    } finally {
      setGenerating(false);
    }
  }

  function handleClear() { setSelections({}); }

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <main className="page">
      {/* Hero */}
      <header className="hero">
        <div className="hero-content">
          <div className="hero-icon">🎓</div>
          <h1 className="hero-title">Smart Course Routine Generator</h1>
          <p className="hero-subtitle">
            Select one or more sections per course. We'll generate every
            conflict-free combination automatically.
          </p>
        </div>
        <div className="hero-wave" />
      </header>

      {/* Nav Tabs */}
      <NavTabs active="sections" />

      {/* Toolbar */}
      <div className="toolbar">
        <div className="toolbar-info">
          {totalSelected > 0 ? (
            <span>
              <strong>{totalSelected}</strong> section{totalSelected !== 1 ? 's' : ''} across{' '}
              <strong>{coursesWithSelection}</strong> course{coursesWithSelection !== 1 ? 's' : ''}
              {conflictedKeys.size > 0 && (
                <span className="conflict-badge">
                  ⚠ {conflictedKeys.size} may conflict
                </span>
              )}
            </span>
          ) : (
            <span className="toolbar-hint">Select sections below to begin</span>
          )}
        </div>
        <div className="toolbar-actions">
          {totalSelected > 0 && (
            <button className="btn-clear" onClick={handleClear}>✕ Clear All</button>
          )}
          <button
            className={`btn-generate ${generating ? 'loading' : ''}`}
            onClick={handleGenerate}
            disabled={generating || totalSelected === 0}
          >
            {generating ? <><span className="spinner" /> Generating…</> : <>✨ Generate Routines</>}
          </button>
        </div>
      </div>

      {/* Schedule Preview — shown when sections are selected */}
      {totalSelected > 0 && (
        <SchedulePreview
          courses={courses}
          selections={selections}
          conflictedKeys={conflictedKeys}
        />
      )}

      {/* Course list */}
      <section className="courses-section">
        {loading && (
          <div className="state-card"><div className="loader" /><p>Loading courses…</p></div>
        )}
        {error && (
          <div className="state-card error">
            <p>⚠️ {error}</p>
            <p className="hint">Check your database connection in <code>.env.local</code></p>
          </div>
        )}
        {!loading && !error && courses.length === 0 && (
          <div className="state-card">
            <p>No courses found. Import <code>schema.sql</code> then <code>real_data.sql</code>.</p>
          </div>
        )}
        {!loading && !error && courses.map((course) => (
          <CourseCard
            key={course.course_id}
            course={course}
            selectedSections={selections[course.course_id] || new Set()}
            conflictedKeys={conflictedKeys}
            onSectionToggle={handleSectionToggle}
          />
        ))}
      </section>
    </main>
  );
}
