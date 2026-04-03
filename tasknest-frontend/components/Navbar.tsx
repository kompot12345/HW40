'use client';

import { useAuth } from '@/hooks/useAuth';
import Link from 'next/link';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#1A237E]/95 text-white shadow-lg">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <Link href="/dashboard" className="flex items-center gap-3 group">
          {/* Yurt / Shanyrak icon */}
          <svg width="28" height="28" viewBox="0 0 32 32" className="shrink-0">
            <circle cx="16" cy="16" r="12" fill="none" stroke="#FFD700" strokeWidth="1.5"/>
            <circle cx="16" cy="16" r="5" fill="#FFD700" opacity="0.3"/>
            <line x1="16" y1="4" x2="16" y2="28" stroke="#00AFCA" strokeWidth="0.8" opacity="0.5"/>
            <line x1="4" y1="16" x2="28" y2="16" stroke="#00AFCA" strokeWidth="0.8" opacity="0.5"/>
          </svg>
          <span
            className="text-xl font-bold tracking-wide group-hover:text-[#FFD700] transition-colors"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            TaskNest
          </span>
          <span className="hidden sm:inline text-xs text-[#00AFCA]/70 border-l border-[#00AFCA]/30 pl-3 ml-1">
            Алтын Көк
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full">
            <span className="text-sm">👤</span>
            <span className="text-sm font-medium">{user?.name}</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-[#FFD700]/20 text-[#FFD700] font-medium">
              {user?.role === 'ADMIN' ? 'Әкімші' : 'Қолданушы'}
            </span>
          </div>
          <button
            onClick={() => logout()}
            className="px-4 py-1.5 rounded-full text-sm font-medium bg-white/10 hover:bg-red-500/80 transition-all border border-white/20 hover:border-red-500"
          >
            Шығу
          </button>
        </div>
      </div>
      {/* Bottom ornamental stripe */}
      <div className="ornament-divider" />
    </nav>
  );
}
