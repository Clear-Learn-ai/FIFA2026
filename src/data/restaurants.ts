export interface Restaurant {
  id: string;
  name: string;
  culture: string;
  cuisine: string[];
  coordinates: [number, number];
  address: string;
  priceRange: '$' | '$$' | '$$$' | '$$$$';
  rating: number;
  specialties: string[];
  viewingCapacity?: number; // For watching matches
  hasOutdoorSeating: boolean;
  nearBMOField: boolean;
}

export const RESTAURANTS: Restaurant[] = [
  // Portuguese Restaurants
  {
    id: 'caldense-bakery',
    name: 'Caldense Bakery',
    culture: 'Portuguese',
    cuisine: ['Portuguese', 'Bakery'],
    coordinates: [-79.4260, 43.6480],
    address: '1209 Dundas St W, Toronto',
    priceRange: '$',
    rating: 4.6,
    specialties: ['Pastel de Nata', 'Portuguese Tarts', 'Fresh Bread'],
    hasOutdoorSeating: false,
    nearBMOField: false,
  },
  {
    id: 'churrasqueira-bairrada',
    name: 'Churrasqueira Bairrada',
    culture: 'Portuguese',
    cuisine: ['Portuguese', 'Grilled Chicken'],
    coordinates: [-79.4275, 43.6485],
    address: '1177 Dundas St W, Toronto',
    priceRange: '$$',
    rating: 4.5,
    specialties: ['Grilled Chicken', 'Seafood Rice', 'Piri Piri'],
    hasOutdoorSeating: true,
    nearBMOField: false,
    viewingCapacity: 30,
  },

  // Greek Restaurants
  {
    id: 'mezes',
    name: 'Mezes',
    culture: 'Greek',
    cuisine: ['Greek', 'Mediterranean'],
    coordinates: [-79.3460, 43.6795],
    address: '456 Danforth Ave, Toronto',
    priceRange: '$$',
    rating: 4.4,
    specialties: ['Lamb Souvlaki', 'Mezze Platter', 'Baklava'],
    hasOutdoorSeating: true,
    nearBMOField: false,
    viewingCapacity: 50,
  },
  {
    id: 'pantheon',
    name: 'Pantheon Restaurant',
    culture: 'Greek',
    cuisine: ['Greek'],
    coordinates: [-79.3455, 43.6800],
    address: '407 Danforth Ave, Toronto',
    priceRange: '$$',
    rating: 4.3,
    specialties: ['Moussaka', 'Greek Salad', 'Spanakopita'],
    hasOutdoorSeating: true,
    nearBMOField: false,
  },

  // Chinese Restaurants
  {
    id: 'rol-san',
    name: 'Rol San',
    culture: 'Chinese',
    cuisine: ['Chinese', 'Dim Sum'],
    coordinates: [-79.3995, 43.6530],
    address: '323 Spadina Ave, Toronto',
    priceRange: '$$',
    rating: 4.2,
    specialties: ['Dim Sum', 'Har Gow', 'BBQ Pork Buns'],
    hasOutdoorSeating: false,
    nearBMOField: false,
  },
  {
    id: 'kings-noodle',
    name: "King's Noodle",
    culture: 'Chinese',
    cuisine: ['Chinese', 'Noodles'],
    coordinates: [-79.3990, 43.6535],
    address: '296 Spadina Ave, Toronto',
    priceRange: '$',
    rating: 4.0,
    specialties: ['Wonton Noodle Soup', 'BBQ Duck', 'Congee'],
    hasOutdoorSeating: false,
    nearBMOField: false,
  },

  // Italian Restaurants
  {
    id: 'bar-italia',
    name: 'Bar Italia',
    culture: 'Italian',
    cuisine: ['Italian', 'Cafe'],
    coordinates: [-79.4165, 43.6545],
    address: '582 College St, Toronto',
    priceRange: '$$',
    rating: 4.5,
    specialties: ['Espresso', 'Panini', 'Gelato'],
    hasOutdoorSeating: true,
    nearBMOField: false,
    viewingCapacity: 40,
  },
  {
    id: 'cafe-diplomatico',
    name: 'Cafe Diplomatico',
    culture: 'Italian',
    cuisine: ['Italian', 'Cafe'],
    coordinates: [-79.4170, 43.6550],
    address: '594 College St, Toronto',
    priceRange: '$$',
    rating: 4.4,
    specialties: ['Pasta', 'Pizza', 'Tiramisu'],
    hasOutdoorSeating: true,
    nearBMOField: false,
    viewingCapacity: 60,
  },

  // Indian Restaurants
  {
    id: 'udupi-palace',
    name: 'Udupi Palace',
    culture: 'Indian',
    cuisine: ['Indian', 'South Indian', 'Vegetarian'],
    coordinates: [-79.3095, 43.6690],
    address: '1460 Gerrard St E, Toronto',
    priceRange: '$',
    rating: 4.3,
    specialties: ['Dosa', 'Idli', 'Masala Chai'],
    hasOutdoorSeating: false,
    nearBMOField: false,
  },
  {
    id: 'lahore-tikka-house',
    name: 'Lahore Tikka House',
    culture: 'Indian',
    cuisine: ['Indian', 'Pakistani'],
    coordinates: [-79.3100, 43.6688],
    address: '1365 Gerrard St E, Toronto',
    priceRange: '$',
    rating: 4.4,
    specialties: ['Chicken Tikka', 'Biryani', 'Naan'],
    hasOutdoorSeating: false,
    nearBMOField: false,
  },

  // Korean Restaurants
  {
    id: 'daldongnae',
    name: 'Daldongnae Korean BBQ',
    culture: 'Korean',
    cuisine: ['Korean', 'BBQ'],
    coordinates: [-79.4135, 43.6615],
    address: '691 Bloor St W, Toronto',
    priceRange: '$$',
    rating: 4.5,
    specialties: ['Korean BBQ', 'Bulgogi', 'Kimchi'],
    hasOutdoorSeating: false,
    nearBMOField: false,
  },
  {
    id: 'korean-village',
    name: 'Korean Village Restaurant',
    culture: 'Korean',
    cuisine: ['Korean'],
    coordinates: [-79.4140, 43.6620],
    address: '628 Bloor St W, Toronto',
    priceRange: '$$',
    rating: 4.3,
    specialties: ['Bibimbap', 'Japchae', 'Korean Fried Chicken'],
    hasOutdoorSeating: false,
    nearBMOField: false,
    viewingCapacity: 35,
  },

  // Caribbean Restaurants
  {
    id: 'allwyns-bakery',
    name: "Allwyn's Bakery",
    culture: 'Caribbean',
    cuisine: ['Caribbean', 'Jamaican', 'Bakery'],
    coordinates: [-79.4825, 43.7065],
    address: '420 Eglinton Ave W, Toronto',
    priceRange: '$',
    rating: 4.6,
    specialties: ['Patties', 'Jerk Chicken', 'Roti'],
    hasOutdoorSeating: false,
    nearBMOField: false,
  },
  {
    id: 'raps-restaurant',
    name: 'Raps Restaurant',
    culture: 'Caribbean',
    cuisine: ['Caribbean', 'Jamaican'],
    coordinates: [-79.4830, 43.7070],
    address: '432 Eglinton Ave W, Toronto',
    priceRange: '$$',
    rating: 4.5,
    specialties: ['Jerk Chicken', 'Oxtail', 'Curry Goat'],
    hasOutdoorSeating: true,
    nearBMOField: false,
    viewingCapacity: 45,
  },

  // Near BMO Field (Exhibition Area)
  {
    id: 'steam-whistle',
    name: 'Steam Whistle Brewing',
    culture: 'Canadian',
    cuisine: ['Canadian', 'Pub'],
    coordinates: [-79.4165, 43.6395],
    address: '255 Bremner Blvd, Toronto',
    priceRange: '$$',
    rating: 4.3,
    specialties: ['Craft Beer', 'Pretzels', 'Pub Food'],
    hasOutdoorSeating: true,
    nearBMOField: true,
    viewingCapacity: 200,
  },
  {
    id: 'amsterdam-brewhouse',
    name: 'Amsterdam BrewHouse',
    culture: 'Canadian',
    cuisine: ['Canadian', 'Pub'],
    coordinates: [-79.4195, 43.6390],
    address: '245 Queens Quay W, Toronto',
    priceRange: '$$',
    rating: 4.2,
    specialties: ['Craft Beer', 'Burgers', 'Wings'],
    hasOutdoorSeating: true,
    nearBMOField: true,
    viewingCapacity: 300,
  },
];

// Helper functions
export const getRestaurantsByNeighborhood = (culture: string): Restaurant[] => {
  return RESTAURANTS.filter((r) => r.culture === culture);
};

export const getRestaurantsNearBMO = (): Restaurant[] => {
  return RESTAURANTS.filter((r) => r.nearBMOField);
};

export const getViewingVenues = (): Restaurant[] => {
  return RESTAURANTS.filter((r) => r.viewingCapacity && r.viewingCapacity > 0);
};
