'use client';
// app/teachers/page.js — Teacher-based Routine Generator
import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import TeacherCourseCard from '@/components/TeacherCourseCard';
import NavTabs from '@/components/NavTabs';

export default function TeachersPage() {
  const router = useRouter();
  const [courses, setCourses]       = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);
  const [generating, setGenerating] = useState(false);

  // selectedTeachers: { [courseId]: Set<teacher_id> }
  const [selectedTeachers, setSelectedTeachers] = useState({});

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

  // Toggle a teacher selection for a course
  function handleTeacherToggle(courseId, teacherId) {
    setSelectedTeachers((prev) => {
      const existing = new Set(prev[courseId] || []);
      if (existing.has(teacherId)) existing.delete(teacherId);
      else existing.add(teacherId);
      return { ...prev, [courseId]: existing };
    });
  }

  // Stats
  const totalTeacherSelections = Object.values(selectedTeachers).reduce(
    (s, set) => s + set.size, 0
  );
  const coursesWithSelection = Object.values(selectedTeachers).filter((s) => s.size > 0).length;

  // Resolve selected teachers → sections per course
  function buildSectionSelections() {
    const payload = {};
    for (const course of courses) {
      const tSet = selectedTeachers[course.course_id];
      if (!tSet || tSet.size === 0) continue;
      // Find all sections taught by selected teachers
      const sectionNames = new Set();
      for (const slot of course.sections) {
        if (tSet.has(slot.teacher_id)) sectionNames.add(slot.section_name);
      }
      if (sectionNames.size > 0) {
        payload[course.course_id] = Array.from(sectionNames);
      }
    }
    return payload;
  }

  async function handleGenerate() {
    const payload = buildSectionSelections();
    if (Object.keys(payload).length === 0) {
      alert('Please select at least one teacher before generating.');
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

  function handleClear() { setSelectedTeachers({}); }

  return (
    <main className="page">
      {/* Hero */}
      <header className="hero">
        <div className="hero-content">
          <div className="hero-icon">👩‍🏫</div>
          <h1 className="hero-title">Routine by Favourite Teachers</h1>
          <p className="hero-subtitle">
            Select your preferred teachers per course — we'll find all their
            sections and build conflict-free schedules automatically.
          </p>
        </div>
        <div className="hero-wave" />
      </header>

      {/* Nav Tabs */}
      <NavTabs active="teachers" />

      {/* Toolbar */}
      <div className="toolbar">
        <div className="toolbar-info">
          {totalTeacherSelections > 0 ? (
            <span>
              <strong>{totalTeacherSelections}</strong> teacher{totalTeacherSelections !== 1 ? 's' : ''} across{' '}
              <strong>{coursesWithSelection}</strong> course{coursesWithSelection !== 1 ? 's' : ''}
            </span>
          ) : (
            <span className="toolbar-hint">Select favourite teachers below to begin</span>
          )}
        </div>
        <div className="toolbar-actions">
          {totalTeacherSelections > 0 && (
            <button className="btn-clear" onClick={handleClear}>✕ Clear All</button>
          )}
          <button
            className={`btn-generate ${generating ? 'loading' : ''}`}
            onClick={handleGenerate}
            disabled={generating || totalTeacherSelections === 0}
          >
            {generating ? <><span className="spinner" /> Generating…</> : <>✨ Generate Routines</>}
          </button>
        </div>
      </div>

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
            <p>No courses found. Import <code>real_data.sql</code>.</p>
          </div>
        )}
        {!loading && !error && courses.map((course) => (
          <TeacherCourseCard
            key={course.course_id}
            course={course}
            selectedTeachers={selectedTeachers[course.course_id] || new Set()}
            onTeacherToggle={handleTeacherToggle}
          />
        ))}
      </section>
    </main>
  );
}
