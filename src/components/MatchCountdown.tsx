'use client';

import { useState, useEffect } from 'react';
import { Calendar, Clock } from 'lucide-react';
import { TORONTO_MATCHES } from '@/data/matches';
import { formatDistanceToNow } from 'date-fns';

export default function MatchCountdown() {
  const [nextMatch, setNextMatch] = useState<any>(null);
  const [countdown, setCountdown] = useState('');

  useEffect(() => {
    // Find next upcoming match
    const now = new Date();
    const upcoming = TORONTO_MATCHES.filter((match) => new Date(match.date) > now).sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    if (upcoming.length > 0) {
      setNextMatch(upcoming[0]);
    }
  }, []);

  useEffect(() => {
    if (!nextMatch) return;

    const updateCountdown = () => {
      const matchDateTime = new Date(`${nextMatch.date}T${nextMatch.time}`);
      const now = new Date();
      const diff = matchDateTime.getTime() - now.getTime();

      if (diff <= 0) {
        setCountdown('Match is live!');
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setCountdown(`${days}d ${hours}h ${minutes}m ${seconds}s`);
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [nextMatch]);

  if (!nextMatch) {
    return null;
  }

  return (
    <div className="absolute top-24 right-4 z-20 floating-card p-4 min-w-[280px] animate-float">
      <div className="text-center">
        <h3 className="text-sm font-semibold text-gray-500 mb-2 flex items-center justify-center gap-2">
          <Calendar className="w-4 h-4" />
          Next Match
        </h3>
        <div className="text-3xl font-display font-black text-fifa-primary mb-2 tabular-nums">
          {countdown}
        </div>
        <div className="bg-gradient-to-r from-fifa-secondary to-fifa-primary text-white rounded-lg p-3 mb-2">
          <p className="text-xs opacity-80 mb-1">{new Date(nextMatch.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
          <p className="text-sm font-bold flex items-center justify-center gap-2">
            <Clock className="w-4 h-4" />
            {nextMatch.time}
          </p>
        </div>
        <div className="text-xs text-gray-600">
          <p className="font-semibold">📍 {nextMatch.venue}</p>
          <p className="mt-1">
            🚦 Traffic: <span className="font-semibold capitalize text-fifa-accent">{nextMatch.trafficLevel}</span>
          </p>
          <p className="mt-1">
            ⏰ Arrive by: <span className="font-semibold">{nextMatch.recommendedArrivalTime}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
