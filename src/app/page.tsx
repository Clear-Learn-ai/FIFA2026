'use client';

import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import Header from '@/components/Header';
import LoadingMap from '@/components/LoadingMap';
import MapSidebar from '@/components/MapSidebar';
import MatchCountdown from '@/components/MatchCountdown';
import Legend from '@/components/Legend';

// Dynamically import Map component (Mapbox doesn't work with SSR)
const EnhancedTorontoMap = dynamic(() => import('@/components/EnhancedTorontoMap'), {
  ssr: false,
  loading: () => <LoadingMap />,
});

export default function Home() {
  return (
    <main className="relative w-full h-screen overflow-hidden">
      {/* Header */}
      <Header />

      {/* Sidebar */}
      <MapSidebar />

      {/* Match Countdown */}
      <MatchCountdown />

      {/* Legend */}
      <Legend />

      {/* Main Map */}
      <Suspense fallback={<LoadingMap />}>
        <EnhancedTorontoMap />
      </Suspense>

      {/* Footer Credits */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
        <p className="text-white/70 text-xs font-medium drop-shadow-lg">
          Built for FIFA World Cup 2026 🇨🇦⚽ | Toronto, Canada
        </p>
      </div>
    </main>
  );
}
