'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Кіру қатесі');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center steppe-bg relative overflow-hidden">
      {/* Decorative Oyu ornament — top left */}
      <svg className="absolute top-8 left-8 w-24 h-24 opacity-[0.06]" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="50" fill="none" stroke="#FFD700" strokeWidth="1.5"/>
        <path d="M60,10 L60,110 M10,60 L110,60" stroke="#00AFCA" strokeWidth="1" opacity="0.5"/>
        <circle cx="60" cy="60" r="20" fill="none" stroke="#FFD700" strokeWidth="1.5"/>
      </svg>
      {/* Decorative Oyu ornament — bottom right */}
      <svg className="absolute bottom-8 right-8 w-24 h-24 opacity-[0.06]" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="50" fill="none" stroke="#FFD700" strokeWidth="1.5"/>
        <path d="M60,10 L60,110 M10,60 L110,60" stroke="#00AFCA" strokeWidth="1" opacity="0.5"/>
        <circle cx="60" cy="60" r="20" fill="none" stroke="#FFD700" strokeWidth="1.5"/>
      </svg>

      <div className="relative w-full max-w-md mx-4 fade-in-up">
        <div className="ornament-divider mb-8 rounded-full" />

        <form
          onSubmit={handleSubmit}
          className="glass-card p-10"
        >
          {/* Shanyrak Logo */}
          <div className="text-center mb-8">
            <svg width="64" height="64" viewBox="0 0 64 64" className="mx-auto mb-4">
              <circle cx="32" cy="32" r="28" fill="none" stroke="#00AFCA" strokeWidth="2" opacity="0.3"/>
              <circle cx="32" cy="32" r="18" fill="none" stroke="#FFD700" strokeWidth="2"/>
              <circle cx="32" cy="32" r="8" fill="#FFD700" opacity="0.2"/>
              <line x1="32" y1="4" x2="32" y2="60" stroke="#00AFCA" strokeWidth="1" opacity="0.3"/>
              <line x1="4" y1="32" x2="60" y2="32" stroke="#00AFCA" strokeWidth="1" opacity="0.3"/>
            </svg>
            <h1 className="text-3xl font-bold gradient-text-blue" style={{ fontFamily: 'Playfair Display, serif' }}>
              TaskNest
            </h1>
            <p className="text-sm text-[#546E7A] mt-2 font-light">Алтын Көк • Тапсырмалар жүйесі</p>
          </div>

          {error && (
            <div className="bg-red-50/80 backdrop-blur border border-red-200 text-red-700 px-4 py-3 rounded-2xl mb-5 text-sm">
              {error}
            </div>
          )}

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-[#1A237E] mb-2">Email</label>
              <input
                type="email"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-steppe"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#1A237E] mb-2">Құпия сөз</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-steppe"
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-blue w-full mt-8 py-3.5 text-base">
            Кіру →
          </button>

          <p className="mt-6 text-center text-sm text-[#546E7A]">
            Аккаунт жоқ па?{' '}
            <Link href="/register" className="text-[#00AFCA] font-semibold hover:text-[#1A237E] transition-colors">
              Тіркелу
            </Link>
          </p>
        </form>

        <div className="ornament-divider mt-8 rounded-full" />

        <p className="text-center text-xs text-[#546E7A]/40 mt-5 font-light">
          Қазақстанда жасалған 🇰🇿
        </p>
      </div>
    </div>
  );
}
