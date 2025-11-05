'use client';

import { useState } from 'react';
import { Info, X } from 'lucide-react';

export default function Legend() {
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="absolute bottom-24 left-4 z-20 floating-card px-3 py-2 hover:scale-105 transition-transform flex items-center gap-2"
      >
        <Info className="w-4 h-4 text-fifa-primary" />
        <span className="text-sm font-semibold text-fifa-primary">Map Legend</span>
      </button>
    );
  }

  return (
    <div className="absolute bottom-24 left-4 z-20 floating-card p-4 w-72">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-gray-900">Map Legend</h3>
        <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3 text-xs">
        {/* Neighborhoods */}
        <div>
          <p className="font-semibold text-gray-700 mb-1">Cultural Neighborhoods</p>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-full bg-neighborhood-portugal flex items-center justify-center">
              🇵🇹
            </div>
            <span className="text-gray-600">Animated floating markers</span>
          </div>
        </div>

        {/* Restaurants */}
        <div>
          <p className="font-semibold text-gray-700 mb-1">Restaurants</p>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-toronto-red flex items-center justify-center text-xs">
                🍽️
              </div>
              <span className="text-gray-600">Restaurant</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-toronto-green flex items-center justify-center text-xs relative">
                📺
                <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-green-500 rounded-full"></div>
              </div>
              <span className="text-gray-600">Watch matches here!</span>
            </div>
          </div>
        </div>

        {/* Hotels */}
        <div>
          <p className="font-semibold text-gray-700 mb-1">Accommodation</p>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-toronto-purple flex items-center justify-center text-xs">
                🏨
              </div>
              <span className="text-gray-600">Hotel</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-toronto-purple flex items-center justify-center text-xs">
                🏠
              </div>
              <span className="text-gray-600">Airbnb</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-toronto-blue flex items-center justify-center text-xs relative">
                🏨
                <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-fifa-accent rounded-full"></div>
              </div>
              <span className="text-gray-600">Near BMO Field</span>
            </div>
          </div>
        </div>

        {/* Venue */}
        <div>
          <p className="font-semibold text-gray-700 mb-1">FIFA Venue</p>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-fifa-accent to-fifa-primary flex items-center justify-center text-xl">
              ⚽
            </div>
            <span className="text-gray-600">BMO Field (animated)</span>
          </div>
        </div>

        {/* Transit */}
        <div>
          <p className="font-semibold text-gray-700 mb-1">TTC Transit</p>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-12 h-1 bg-yellow-400 rounded"></div>
              <span className="text-gray-600">Subway Line 1</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-12 h-1 bg-green-600 rounded"></div>
              <span className="text-gray-600">Subway Line 2</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-12 h-1 border-t-2 border-dashed border-red-500"></div>
              <span className="text-gray-600">Streetcars to BMO</span>
            </div>
          </div>
        </div>

        {/* Traffic */}
        <div>
          <p className="font-semibold text-gray-700 mb-1">Traffic Levels</p>
          <div className="flex gap-1">
            <div className="w-8 h-3 bg-green-500 rounded"></div>
            <div className="w-8 h-3 bg-yellow-400 rounded"></div>
            <div className="w-8 h-3 bg-orange-500 rounded"></div>
            <div className="w-8 h-3 bg-red-500 rounded"></div>
          </div>
          <p className="text-gray-600 mt-1">Green = Light → Red = Extreme</p>
        </div>
      </div>
    </div>
  );
}
