'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import api from '@/lib/api';
import { Board } from '@/types';
import BoardCard from '@/components/BoardCard';
import Navbar from '@/components/Navbar';

export default function DashboardPage() {
  const { user } = useAuth();
  const [boards, setBoards] = useState<Board[]>([]);
  const [newBoardTitle, setNewBoardTitle] = useState('');
  const [error, setError] = useState('');

  const fetchBoards = async () => {
    const { data } = await api.get('/boards');
    setBoards(data);
  };

  useEffect(() => {
    fetchBoards();
  }, []);

  const createBoard = async () => {
    if (!newBoardTitle.trim()) return;
    try {
      await api.post('/boards', { title: newBoardTitle });
      setNewBoardTitle('');
      fetchBoards();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Жасау қатесі');
    }
  };

  const deleteBoard = async (id: string) => {
    try {
      await api.delete(`/boards/${id}`);
      fetchBoards();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Жою қатесі');
    }
  };

  const isAdmin = user?.role === 'ADMIN';

  return (
    <div className="min-h-screen steppe-bg">
      <Navbar />
      <div className="container mx-auto px-6 py-8">
        {/* Hero section with mountains */}
        <div className="mb-8 fade-in-up relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1A237E]/5 to-[#00AFCA]/5 p-6">
          {/* Mountain SVG background */}
          <svg className="absolute right-0 bottom-0 w-64 h-32 opacity-[0.08]" viewBox="0 0 400 160" preserveAspectRatio="xMaxYMax meet">
            <polygon points="0,160 80,60 130,110 200,30 270,90 340,20 400,80 400,160" fill="#1A237E"/>
            <polygon points="50,160 120,80 170,120 240,50 310,100 400,40 400,160" fill="#00AFCA" opacity="0.5"/>
            <circle cx="350" cy="30" r="18" fill="#FFD700" opacity="0.4"/>
          </svg>
          <p className="text-sm text-[#546E7A] mb-1 font-light">Амансыз ба? 🌅</p>
          <h1
            className="text-3xl font-bold text-[#1A237E] mb-1"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Қайырлы күн, {user?.name}!
          </h1>
          <p className="text-[#546E7A]">Сіздің жұмыс тақталарыңыз</p>
          <div className="ornament-divider mt-4 rounded-full" />
        </div>

        {error && (
          <div className="bg-red-50/80 backdrop-blur border border-red-200 text-red-700 px-4 py-3 rounded-2xl mb-6 text-sm">
            {error}
          </div>
        )}

        {/* Admin create board */}
        {isAdmin && (
          <div className="mb-8 glass-card p-5 fade-in-up-delay">
            <h2 className="text-sm font-semibold text-[#1A237E] mb-3">🛠️ Жұмыс панелі</h2>
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Жаңа тақтаның атауы..."
                value={newBoardTitle}
                onChange={(e) => setNewBoardTitle(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && createBoard()}
                className="input-steppe flex-grow text-sm"
              />
              <button
                onClick={createBoard}
                className="btn-gold shrink-0 text-sm"
              >
                ➕ Тақта жасау
              </button>
            </div>
          </div>
        )}

        {/* Boards grid */}
        {boards.length === 0 ? (
          <div className="text-center py-16 fade-in-up">
            <svg width="80" height="80" viewBox="0 0 80 80" className="mx-auto mb-4 float opacity-30">
              <circle cx="40" cy="40" r="35" fill="none" stroke="#FFD700" strokeWidth="1.5"/>
              <circle cx="40" cy="40" r="20" fill="none" stroke="#00AFCA" strokeWidth="1.5"/>
              <circle cx="40" cy="40" r="8" fill="#FFD700" opacity="0.3"/>
            </svg>
            <h2 className="text-xl font-semibold text-[#1A237E]/60 column-header">
              Тақталар әлі жоқ
            </h2>
            <p className="text-sm text-[#546E7A] mt-2">
              {isAdmin ? 'Жаңа тақта жасаңыз' : 'Әкімші тақта жасағанша күтіңіз'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {boards.map((board) => (
              <BoardCard
                key={board.id}
                board={board}
                isAdmin={isAdmin}
                onDelete={deleteBoard}
              />
            ))}
          </div>
        )}

        {/* Footer ornament */}
        <div className="mt-12">
          <div className="ornament-divider rounded-full" />
          <p className="text-center text-xs text-[#546E7A]/40 mt-4 font-light">
            TaskNest • Қазақстанда жасалған 🇰🇿
          </p>
        </div>
      </div>
    </div>
  );
}
