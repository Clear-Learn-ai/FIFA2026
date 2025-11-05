'use client';

import { useState } from 'react';
import { Calendar, MapPin, Navigation, Globe } from 'lucide-react';

export default function Header() {
  const [activeTab, setActiveTab] = useState('explore');

  const tabs = [
    { id: 'explore', label: 'Explore', icon: Globe },
    { id: 'matches', label: 'Matches', icon: Calendar },
    { id: 'navigate', label: 'Navigate', icon: Navigation },
    { id: 'venues', label: 'Venues', icon: MapPin },
  ];

  return (
    <header className="absolute top-0 left-0 right-0 z-50 pointer-events-none">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Title */}
        <div className="flex items-center justify-between mb-4 pointer-events-auto">
          <div>
            <h1 className="text-4xl font-display font-black text-white drop-shadow-2xl glow-text">
              FIFA 2026
            </h1>
            <p className="text-toronto-yellow font-semibold drop-shadow-lg">
              Toronto City Guide
            </p>
          </div>

          {/* Quick Stats */}
          <div className="hidden md:flex gap-4">
            <StatBadge label="Matches" value="6" color="bg-fifa-accent" />
            <StatBadge label="Venues" value="2" color="bg-toronto-green" />
            <StatBadge label="Days" value="18" color="bg-toronto-orange" />
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="floating-card p-2 flex gap-2 pointer-events-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-2 px-6 py-3 rounded-xl font-semibold
                  transition-all duration-300
                  ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-fifa-primary to-fifa-accent text-white shadow-lg scale-105'
                      : 'text-gray-600 hover:bg-gray-100 hover:scale-105'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

function StatBadge({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className={`${color} text-white px-4 py-2 rounded-xl shadow-lg`}>
      <p className="text-xs font-medium opacity-90">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}
