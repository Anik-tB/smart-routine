'use client';
// app/routines/page.js — Generated Timetable View
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import RoutineTable from '@/components/RoutineTable';

export default function RoutinesPage() {
  const router = useRouter();
  const [routines, setRoutines] = useState([]);
  const [loaded, setLoaded]     = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('routines');
      if (raw) setRoutines(JSON.parse(raw));
    } catch {
      setRoutines([]);
    }
    setLoaded(true);
  }, []);

  return (
    <main className="page">
      {/* ── Header ── */}
      <header className="routines-header">
        <button className="btn-back" onClick={() => router.push('/')}>
          ← Back to Selection
        </button>
        <div className="routines-title-block">
          <h1 className="routines-title">Generated Routines</h1>
          {loaded && (
            <span className="routines-count">
              {routines.length > 0
                ? `${routines.length} conflict-free schedule${routines.length !== 1 ? 's' : ''} found`
                : 'No valid routines found'}
            </span>
          )}
        </div>
      </header>

      {/* ── Results ── */}
      <section className="routines-section">
        {!loaded && (
          <div className="state-card">
            <div className="loader" />
            <p>Loading routines…</p>
          </div>
        )}

        {loaded && routines.length === 0 && (
          <div className="state-card error">
            <div className="empty-icon">😕</div>
            <h2>No Conflict-Free Routines</h2>
            <p>
              All selected section combinations have time conflicts. Try selecting
              different sections or fewer overlapping options.
            </p>
            <button className="btn-back-big" onClick={() => router.push('/')}>
              ← Go Back and Adjust
            </button>
          </div>
        )}

        {loaded && routines.length > 0 && (
          <>
            <div className="routines-note">
              💡 Each card below is a complete, conflict-free weekly schedule.
              Pick the one that suits you best!
            </div>
            <div className="routines-grid">
              {routines.map((routine, i) => (
                <RoutineTable key={i} routine={routine} index={i} />
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
