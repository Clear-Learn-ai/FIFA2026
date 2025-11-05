'use client';

import { useState } from 'react';
import { X, ChevronRight } from 'lucide-react';

export default function InfoPanel() {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="absolute bottom-4 right-4 z-20 floating-card px-6 py-4 font-semibold text-fifa-primary hover:scale-105 transition-transform"
      >
        Quick Info <ChevronRight className="inline w-5 h-5 ml-2" />
      </button>
    );
  }

  return (
    <div className="absolute bottom-4 right-4 z-20 floating-card p-6 max-w-md animate-float">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-display font-bold text-fifa-primary">
          Welcome to Toronto! 🇨🇦⚽
        </h3>
        <button
          onClick={() => setIsOpen(false)}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-4 text-sm text-gray-700">
        <InfoItem
          icon="🎨"
          title="Colorful Neighborhoods"
          description="Explore cultural districts: Little Portugal, Greektown, Chinatown & more!"
        />
        <InfoItem
          icon="🚇"
          title="Smart Transit"
          description="Real-time TTC routes to avoid traffic during match days"
        />
        <InfoItem
          icon="🏟️"
          title="Match Venues"
          description="BMO Field hosts 6 FIFA 2026 World Cup matches"
        />
        <InfoItem
          icon="🍽️"
          title="Cultural Dining"
          description="100+ restaurants categorized by culture and cuisine"
        />
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          💡 Click anywhere on the map to explore
        </p>
      </div>
    </div>
  );
}

function InfoItem({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="flex gap-3">
      <span className="text-2xl">{icon}</span>
      <div>
        <h4 className="font-semibold text-gray-900">{title}</h4>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
}
