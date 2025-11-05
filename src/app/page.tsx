'use client';

import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import Header from '@/components/Header';
import LoadingMap from '@/components/LoadingMap';
import InfoPanel from '@/components/InfoPanel';

// Dynamically import Map component (Mapbox doesn't work with SSR)
const TorontoMap = dynamic(() => import('@/components/TorontoMap'), {
  ssr: false,
  loading: () => <LoadingMap />,
});

export default function Home() {
  return (
    <main className="relative w-full h-screen overflow-hidden">
      {/* Header */}
      <Header />

      {/* Main Map */}
      <Suspense fallback={<LoadingMap />}>
        <TorontoMap />
      </Suspense>

      {/* Info Panel */}
      <InfoPanel />

      {/* Footer Credits */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
        <p className="text-white/70 text-xs font-medium drop-shadow-lg">
          Built for FIFA World Cup 2026 🇨🇦⚽ | Toronto, Canada
        </p>
      </div>
    </main>
  );
}
