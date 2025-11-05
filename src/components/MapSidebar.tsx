'use client';

import { useState } from 'react';
import { X, ChevronDown, ChevronUp, Filter, MapPin, Utensils, Calendar, Hotel } from 'lucide-react';
import { useMapStore } from '@/store/useMapStore';
import { TORONTO_NEIGHBORHOODS } from '@/data/neighborhoods';
import { TORONTO_MATCHES } from '@/data/matches';
import { getViewingVenues, getRestaurantsNearBMO } from '@/data/restaurants';
import { getHotelsNearVenue } from '@/data/hotels';
import { format } from 'date-fns';

export default function MapSidebar() {
  const {
    sidebarOpen,
    setSidebarOpen,
    activeNeighborhoods,
    toggleNeighborhood,
    showRestaurants,
    setShowRestaurants,
    showTransit,
    setShowTransit,
    showHotels,
    setShowHotels,
    showFanZones,
    setShowFanZones,
    showTraffic,
    setShowTraffic,
    selectedNeighborhood,
  } = useMapStore();

  const [expandedSections, setExpandedSections] = useState({
    neighborhoods: true,
    filters: true,
    matches: false,
    viewing: false,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  if (!sidebarOpen) {
    return (
      <button
        onClick={() => setSidebarOpen(true)}
        className="absolute left-4 top-24 z-20 floating-card px-4 py-3 hover:scale-105 transition-transform"
      >
        <Filter className="w-5 h-5 text-fifa-primary" />
      </button>
    );
  }

  return (
    <div className="absolute left-4 top-24 bottom-4 z-20 w-96 floating-card overflow-hidden flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-fifa-primary to-fifa-accent">
        <h2 className="text-lg font-display font-bold text-white flex items-center gap-2">
          <MapPin className="w-5 h-5" />
          Explore Toronto
        </h2>
        <button
          onClick={() => setSidebarOpen(false)}
          className="text-white hover:bg-white/20 rounded-lg p-1 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {/* Neighborhoods Section */}
        <Section
          title="Cultural Neighborhoods"
          icon="🗺️"
          expanded={expandedSections.neighborhoods}
          onToggle={() => toggleSection('neighborhoods')}
        >
          <div className="space-y-2">
            {TORONTO_NEIGHBORHOODS.map((neighborhood) => (
              <button
                key={neighborhood.id}
                onClick={() => toggleNeighborhood(neighborhood.id)}
                className={`
                  w-full text-left p-3 rounded-lg transition-all transform hover:scale-102
                  ${
                    activeNeighborhoods.includes(neighborhood.id)
                      ? 'bg-gradient-to-r shadow-lg scale-102'
                      : 'bg-gray-50 hover:bg-gray-100'
                  }
                `}
                style={
                  activeNeighborhoods.includes(neighborhood.id)
                    ? {
                        backgroundImage: `linear-gradient(135deg, ${neighborhood.color}20 0%, ${neighborhood.color}40 100%)`,
                        borderLeft: `4px solid ${neighborhood.color}`,
                      }
                    : {}
                }
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{getCultureEmoji(neighborhood.culture)}</span>
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-gray-900">{neighborhood.name}</p>
                    <p className="text-xs text-gray-600">{neighborhood.culture}</p>
                  </div>
                  {activeNeighborhoods.includes(neighborhood.id) && (
                    <span className="text-xs bg-white px-2 py-1 rounded-full font-semibold" style={{ color: neighborhood.color }}>
                      Active
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </Section>

        {/* Filters Section */}
        <Section
          title="Map Layers"
          icon="🎨"
          expanded={expandedSections.filters}
          onToggle={() => toggleSection('filters')}
        >
          <div className="space-y-2">
            <FilterToggle
              label="Restaurants & Dining"
              icon={<Utensils className="w-4 h-4" />}
              active={showRestaurants}
              onToggle={() => setShowRestaurants(!showRestaurants)}
              color="#FF6B6B"
            />
            <FilterToggle
              label="TTC Transit Routes"
              icon="🚇"
              active={showTransit}
              onToggle={() => setShowTransit(!showTransit)}
              color="#00B2A9"
            />
            <FilterToggle
              label="Hotels & Accommodation"
              icon={<Hotel className="w-4 h-4" />}
              active={showHotels}
              onToggle={() => setShowHotels(!showHotels)}
              color="#9D84B7"
            />
            <FilterToggle
              label="Traffic Heatmap (Match Days)"
              icon="🚦"
              active={showTraffic}
              onToggle={() => setShowTraffic(!showTraffic)}
              color="#FF6B6B"
            />
            <FilterToggle
              label="Fan Zones & Viewing Areas"
              icon="🎉"
              active={showFanZones}
              onToggle={() => setShowFanZones(!showFanZones)}
              color="#FFD93D"
            />
          </div>
        </Section>

        {/* Upcoming Matches */}
        <Section
          title="FIFA 2026 Matches"
          icon="⚽"
          expanded={expandedSections.matches}
          onToggle={() => toggleSection('matches')}
        >
          <div className="space-y-3">
            {TORONTO_MATCHES.slice(0, 3).map((match) => (
              <div key={match.id} className="bg-gradient-to-r from-fifa-secondary to-fifa-primary p-3 rounded-lg text-white">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-xs opacity-80">{format(new Date(match.date), 'MMM dd, yyyy')}</p>
                    <p className="text-sm font-bold">{match.time}</p>
                  </div>
                  <span className="text-xs bg-fifa-accent px-2 py-1 rounded-full uppercase font-semibold">
                    {match.stage}
                  </span>
                </div>
                <p className="text-xs opacity-90 mb-1">📍 {match.venue}</p>
                <p className="text-xs opacity-90">
                  🚦 Traffic: <span className="font-semibold capitalize">{match.trafficLevel}</span>
                </p>
                <p className="text-xs opacity-90">
                  ⏰ Arrive by: <span className="font-semibold">{match.recommendedArrivalTime}</span>
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* Viewing Venues */}
        <Section
          title="Watch Matches"
          icon="📺"
          expanded={expandedSections.viewing}
          onToggle={() => toggleSection('viewing')}
        >
          <div className="space-y-2">
            <p className="text-xs text-gray-600 mb-3">
              Best spots to watch FIFA 2026 matches in Toronto
            </p>
            {getViewingVenues().slice(0, 5).map((venue) => (
              <div key={venue.id} className="bg-green-50 border border-green-200 p-3 rounded-lg">
                <p className="font-semibold text-sm text-gray-900">{venue.name}</p>
                <p className="text-xs text-gray-600 mb-1">{venue.culture} • {venue.priceRange}</p>
                <p className="text-xs text-green-700 font-semibold">
                  📺 Capacity: {venue.viewingCapacity} people
                </p>
                {venue.nearBMOField && (
                  <p className="text-xs text-fifa-accent font-semibold mt-1">🏟️ Near BMO Field</p>
                )}
              </div>
            ))}
          </div>
        </Section>

        {/* Near BMO Field */}
        <div className="p-4 bg-fifa-accent/10 border-t border-fifa-accent/20">
          <h3 className="text-sm font-bold text-fifa-accent mb-2">🏟️ Near BMO Field</h3>
          <div className="space-y-2">
            {getRestaurantsNearBMO().slice(0, 3).map((restaurant) => (
              <div key={restaurant.id} className="text-xs">
                <p className="font-semibold text-gray-900">{restaurant.name}</p>
                <p className="text-gray-600">{restaurant.cuisine.join(', ')}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-gray-200 bg-gray-50">
        <p className="text-xs text-gray-500 text-center">
          {activeNeighborhoods.length} neighborhoods selected
        </p>
      </div>
    </div>
  );
}

function Section({
  title,
  icon,
  expanded,
  onToggle,
  children,
}: {
  title: string;
  icon: string;
  expanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-gray-200">
      <button
        onClick={onToggle}
        className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <span className="font-semibold text-sm text-gray-900 flex items-center gap-2">
          <span>{icon}</span>
          {title}
        </span>
        {expanded ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
      </button>
      {expanded && <div className="px-4 pb-4">{children}</div>}
    </div>
  );
}

function FilterToggle({
  label,
  icon,
  active,
  onToggle,
  color,
}: {
  label: string;
  icon: React.ReactNode;
  active: boolean;
  onToggle: () => void;
  color: string;
}) {
  return (
    <button
      onClick={onToggle}
      className={`
        w-full p-3 rounded-lg flex items-center gap-3 transition-all
        ${active ? 'bg-white shadow-md scale-102' : 'bg-gray-50 hover:bg-gray-100'}
      `}
      style={active ? { borderLeft: `4px solid ${color}` } : {}}
    >
      <span style={{ color: active ? color : '#9CA3AF' }}>{icon}</span>
      <span className={`flex-1 text-left text-sm font-medium ${active ? 'text-gray-900' : 'text-gray-600'}`}>
        {label}
      </span>
      <div
        className={`w-10 h-5 rounded-full transition-colors ${active ? 'bg-fifa-primary' : 'bg-gray-300'}`}
      >
        <div
          className={`w-4 h-4 bg-white rounded-full shadow transform transition-transform ${
            active ? 'translate-x-5' : 'translate-x-0.5'
          } mt-0.5`}
        ></div>
      </div>
    </button>
  );
}

function getCultureEmoji(culture: string): string {
  const emojiMap: Record<string, string> = {
    Portuguese: '🇵🇹',
    Greek: '🇬🇷',
    Chinese: '🇨🇳',
    Italian: '🇮🇹',
    Indian: '🇮🇳',
    Korean: '🇰🇷',
    Caribbean: '🇯🇲',
  };
  return emojiMap[culture] || '📍';
}
