// Mapbox custom style configuration for FIFA 2026 Toronto

export const MAPBOX_STYLE = 'mapbox://styles/mapbox/dark-v11'; // Dark theme for colorful overlays

// Neighborhood colors matching our theme
export const NEIGHBORHOOD_COLORS: Record<string, string> = {
  Portuguese: '#FF4646',
  Greek: '#0D5EAF',
  Chinese: '#DE2910',
  Italian: '#00843D',
  Indian: '#FF9933',
  Korean: '#003478',
  Caribbean: '#FCD116',
  Canadian: '#00B2A9',
};

// Map layer configurations
export const MAP_LAYERS = {
  NEIGHBORHOODS: 'neighborhoods-layer',
  RESTAURANTS: 'restaurants-layer',
  TRANSIT: 'transit-layer',
  TRAFFIC: 'traffic-layer',
  VENUES: 'venues-layer',
  HOTELS: 'hotels-layer',
};

// GeoJSON source IDs
export const MAP_SOURCES = {
  NEIGHBORHOODS: 'neighborhoods-source',
  RESTAURANTS: 'restaurants-source',
  TRANSIT: 'transit-source',
  TRAFFIC: 'traffic-source',
  VENUES: 'venues-source',
  HOTELS: 'hotels-source',
};

// Custom marker HTML templates
export const createNeighborhoodMarker = (name: string, color: string, culture: string) => {
  const el = document.createElement('div');
  el.className = 'neighborhood-marker';
  el.innerHTML = `
    <div class="relative group cursor-pointer">
      <div
        class="w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transform transition-all duration-300 group-hover:scale-125 group-hover:rotate-12"
        style="background: linear-gradient(135deg, ${color} 0%, ${color}CC 100%); animation: float 3s ease-in-out infinite;"
      >
        <span class="text-2xl">${getCultureEmoji(culture)}</span>
      </div>
      <div class="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-white px-3 py-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        <p class="text-xs font-bold" style="color: ${color}">${name}</p>
      </div>
      <div class="absolute inset-0 rounded-full animate-ping opacity-30" style="background: ${color}"></div>
    </div>
  `;
  return el;
};

export const createRestaurantMarker = (name: string, culture: string, hasViewing: boolean) => {
  const el = document.createElement('div');
  el.className = 'restaurant-marker';
  el.innerHTML = `
    <div class="relative group cursor-pointer">
      <div
        class="w-10 h-10 rounded-full flex items-center justify-center shadow-lg transform transition-all duration-200 group-hover:scale-110"
        style="background: ${NEIGHBORHOOD_COLORS[culture]}; border: 2px solid white;"
      >
        <span class="text-lg">${hasViewing ? '📺' : '🍽️'}</span>
      </div>
      ${hasViewing ? '<div class="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>' : ''}
    </div>
  `;
  return el;
};

export const createVenueMarker = () => {
  const el = document.createElement('div');
  el.className = 'venue-marker';
  el.innerHTML = `
    <div class="relative">
      <div class="w-20 h-20 rounded-full flex items-center justify-center shadow-2xl animate-bounce"
           style="background: linear-gradient(135deg, #E4002B 0%, #B4975A 100%);">
        <span class="text-4xl">⚽</span>
      </div>
      <div class="absolute inset-0 rounded-full animate-ping" style="background: #E4002B; opacity: 0.3;"></div>
      <div class="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-fifa-primary text-white px-3 py-1 rounded-full shadow-lg whitespace-nowrap">
        <p class="text-xs font-bold">BMO FIELD</p>
      </div>
    </div>
  `;
  return el;
};

// Helper function to get emoji for culture
function getCultureEmoji(culture: string): string {
  const emojiMap: Record<string, string> = {
    Portuguese: '🇵🇹',
    Greek: '🇬🇷',
    Chinese: '🇨🇳',
    Italian: '🇮🇹',
    Indian: '🇮🇳',
    Korean: '🇰🇷',
    Caribbean: '🇯🇲',
    Canadian: '🇨🇦',
  };
  return emojiMap[culture] || '📍';
}

// Animation keyframes (to be added to globals.css)
export const ANIMATION_STYLES = `
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }

  .neighborhood-marker {
    z-index: 10;
  }

  .restaurant-marker {
    z-index: 5;
  }

  .venue-marker {
    z-index: 20;
  }
`;
