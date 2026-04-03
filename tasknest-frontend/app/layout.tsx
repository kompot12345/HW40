import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/contexts/AuthContext';

export const metadata: Metadata = {
  title: 'TaskNest — Алтын Көк',
  description: 'Neo-Nomadic тапсырмалар жүйесі',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="kk">
      <body className="min-h-screen steppe-bg">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
