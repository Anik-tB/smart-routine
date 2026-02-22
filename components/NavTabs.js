'use client';
// components/NavTabs.js — Tab switcher between Section and Teacher mode
import { useRouter } from 'next/navigation';

export default function NavTabs({ active }) {
  const router = useRouter();
  return (
    <div className="nav-tabs">
      <button
        className={`nav-tab ${active === 'sections' ? 'nav-tab-active' : ''}`}
        onClick={() => router.push('/')}
      >
        📋 By Section
      </button>
      <button
        className={`nav-tab ${active === 'teachers' ? 'nav-tab-active' : ''}`}
        onClick={() => router.push('/teachers')}
      >
        👩‍🏫 By Teacher
      </button>
    </div>
  );
}
