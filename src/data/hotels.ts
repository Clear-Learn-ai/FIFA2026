export interface Hotel {
  id: string;
  name: string;
  type: 'hotel' | 'airbnb' | 'hostel';
  coordinates: [number, number];
  address: string;
  priceRange: '$' | '$$' | '$$$' | '$$$$';
  rating: number;
  nearBMOField: boolean;
  distanceToVenue: number; // in km
  amenities: string[];
  matchDayPricing?: {
    regular: string;
    matchDay: string;
  };
}

export const HOTELS: Hotel[] = [
  // Near BMO Field (Exhibition Area)
  {
    id: 'hotel-x',
    name: 'Hotel X Toronto',
    type: 'hotel',
    coordinates: [-79.4195, 43.6325],
    address: '111 Princes\' Blvd, Toronto',
    priceRange: '$$$',
    rating: 4.3,
    nearBMOField: true,
    distanceToVenue: 0.3,
    amenities: ['Pool', 'Gym', 'Restaurant', 'Free WiFi', 'Parking'],
    matchDayPricing: {
      regular: '$250-350 CAD/night',
      matchDay: '$450-600 CAD/night',
    },
  },
  {
    id: 'renaissance-harbourfront',
    name: 'Renaissance Toronto Downtown',
    type: 'hotel',
    coordinates: [-79.3852, 43.6437],
    address: '1 Blue Jays Way, Toronto',
    priceRange: '$$$$',
    rating: 4.5,
    nearBMOField: true,
    distanceToVenue: 3.2,
    amenities: ['Pool', 'Spa', 'Restaurant', 'Room Service', 'Concierge'],
    matchDayPricing: {
      regular: '$350-500 CAD/night',
      matchDay: '$600-850 CAD/night',
    },
  },

  // Downtown Toronto
  {
    id: 'fairmont-royal-york',
    name: 'Fairmont Royal York',
    type: 'hotel',
    coordinates: [-79.3805, 43.6457],
    address: '100 Front St W, Toronto',
    priceRange: '$$$$',
    rating: 4.6,
    nearBMOField: false,
    distanceToVenue: 3.8,
    amenities: ['Pool', 'Spa', 'Multiple Restaurants', 'Gym', 'Concierge'],
    matchDayPricing: {
      regular: '$400-600 CAD/night',
      matchDay: '$700-1000 CAD/night',
    },
  },
  {
    id: 'chelsea-hotel',
    name: 'Chelsea Hotel Toronto',
    type: 'hotel',
    coordinates: [-79.3868, 43.6651],
    address: '33 Gerrard St W, Toronto',
    priceRange: '$$',
    rating: 4.2,
    nearBMOField: false,
    distanceToVenue: 5.1,
    amenities: ['Indoor Pool', 'Family Suites', 'Restaurant', 'Free WiFi'],
    matchDayPricing: {
      regular: '$200-300 CAD/night',
      matchDay: '$350-500 CAD/night',
    },
  },
  {
    id: 'planetarium-hostel',
    name: 'Planet Traveler Hostel',
    type: 'hostel',
    coordinates: [-79.3975, 43.6601],
    address: '357 College St, Toronto',
    priceRange: '$',
    rating: 4.4,
    nearBMOField: false,
    distanceToVenue: 4.5,
    amenities: ['Shared Kitchen', 'Common Area', 'Free WiFi', 'Eco-Friendly'],
    matchDayPricing: {
      regular: '$35-60 CAD/night',
      matchDay: '$60-90 CAD/night',
    },
  },

  // Airbnb Options (Representative listings)
  {
    id: 'airbnb-downtown',
    name: 'Downtown Loft near Entertainment District',
    type: 'airbnb',
    coordinates: [-79.3905, 43.6450],
    address: 'King West, Toronto',
    priceRange: '$$',
    rating: 4.8,
    nearBMOField: true,
    distanceToVenue: 2.5,
    amenities: ['Full Kitchen', 'WiFi', 'Washer/Dryer', 'Smart TV'],
    matchDayPricing: {
      regular: '$150-200 CAD/night',
      matchDay: '$300-400 CAD/night',
    },
  },
  {
    id: 'airbnb-little-italy',
    name: 'Charming Little Italy Apartment',
    type: 'airbnb',
    coordinates: [-79.4175, 43.6555],
    address: 'College St, Toronto',
    priceRange: '$',
    rating: 4.7,
    nearBMOField: false,
    distanceToVenue: 4.8,
    amenities: ['Kitchen', 'WiFi', 'Balcony', 'Neighborhood Cafes'],
    matchDayPricing: {
      regular: '$100-150 CAD/night',
      matchDay: '$200-280 CAD/night',
    },
  },
  {
    id: 'airbnb-greektown',
    name: 'Greektown Studio with Patio',
    type: 'airbnb',
    coordinates: [-79.3465, 43.6798],
    address: 'Danforth Ave, Toronto',
    priceRange: '$',
    rating: 4.6,
    nearBMOField: false,
    distanceToVenue: 7.2,
    amenities: ['Kitchen', 'WiFi', 'Outdoor Space', 'Near Subway'],
    matchDayPricing: {
      regular: '$90-130 CAD/night',
      matchDay: '$180-250 CAD/night',
    },
  },

  // Mid-Range Hotels
  {
    id: 'holiday-inn-express',
    name: 'Holiday Inn Express Downtown',
    type: 'hotel',
    coordinates: [-79.3855, 43.6471],
    address: '111 Lombard St, Toronto',
    priceRange: '$$',
    rating: 4.1,
    nearBMOField: false,
    distanceToVenue: 4.0,
    amenities: ['Free Breakfast', 'Gym', 'WiFi', 'Business Center'],
    matchDayPricing: {
      regular: '$180-250 CAD/night',
      matchDay: '$320-450 CAD/night',
    },
  },
  {
    id: 'novotel-centre',
    name: 'Novotel Toronto Centre',
    type: 'hotel',
    coordinates: [-79.3899, 43.6557],
    address: '45 The Esplanade, Toronto',
    priceRange: '$$',
    rating: 4.0,
    nearBMOField: false,
    distanceToVenue: 4.3,
    amenities: ['Restaurant', 'Bar', 'Gym', 'WiFi'],
    matchDayPricing: {
      regular: '$170-230 CAD/night',
      matchDay: '$300-420 CAD/night',
    },
  },
];

// Helper functions
export const getHotelsNearVenue = (maxDistance: number = 3): Hotel[] => {
  return HOTELS.filter((h) => h.distanceToVenue <= maxDistance).sort(
    (a, b) => a.distanceToVenue - b.distanceToVenue
  );
};

export const getHotelsByType = (type: 'hotel' | 'airbnb' | 'hostel'): Hotel[] => {
  return HOTELS.filter((h) => h.type === type);
};

export const getHotelsByPrice = (priceRange: string): Hotel[] => {
  return HOTELS.filter((h) => h.priceRange === priceRange);
};

export const getBudgetOptions = (): Hotel[] => {
  return HOTELS.filter((h) => h.priceRange === '$' || h.priceRange === '$$');
};
