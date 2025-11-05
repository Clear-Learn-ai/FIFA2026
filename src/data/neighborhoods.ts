export interface Neighborhood {
  id: string;
  name: string;
  culture: string;
  coordinates: [number, number];
  color: string;
  description: string;
  highlights: string[];
  restaurants: string[];
  landmarks: string[];
}

export const TORONTO_NEIGHBORHOODS: Neighborhood[] = [
  {
    id: 'little-portugal',
    name: 'Little Portugal',
    culture: 'Portuguese',
    coordinates: [-79.4250, 43.6476],
    color: '#FF4646',
    description: 'Vibrant Portuguese community with amazing seafood and pastel de nata',
    highlights: ['Dundas West', 'College Street', 'Churrasqueira restaurants'],
    restaurants: ['Caldense Bakery', 'Novo 2', 'Piri Piri Grillhouse'],
    landmarks: ['Trinity Bellwoods Park', 'Portuguese Cultural Centre'],
  },
  {
    id: 'greektown',
    name: 'Greektown (The Danforth)',
    culture: 'Greek',
    coordinates: [-79.3450, 43.6800],
    color: '#0D5EAF',
    description: 'The heart of Greek culture in Toronto',
    highlights: ['Danforth Avenue', 'Greek restaurants', 'Outdoor patios'],
    restaurants: ['Mezes', 'Pantheon Restaurant', 'Astoria Shish Kebob House'],
    landmarks: ['Taste of the Danforth', 'Chester Subway Station'],
  },
  {
    id: 'chinatown',
    name: 'Chinatown',
    culture: 'Chinese',
    coordinates: [-79.3988, 43.6532],
    color: '#DE2910',
    description: 'Largest Chinatown in North America',
    highlights: ['Spadina Avenue', 'Dim Sum', 'Asian groceries'],
    restaurants: ['Rol San', 'King\'s Noodle', 'Swatow'],
    landmarks: ['Chinatown Centre', 'Dragon City Mall'],
  },
  {
    id: 'little-italy',
    name: 'Little Italy',
    culture: 'Italian',
    coordinates: [-79.4170, 43.6550],
    color: '#00843D',
    description: 'Traditional Italian neighborhood with amazing gelato and espresso',
    highlights: ['College Street', 'Cafes & Trattorias', 'Soccer culture'],
    restaurants: ['Bar Italia', 'Cafe Diplomatico', 'Pizzeria Defina'],
    landmarks: ['Cafe Diplomatico', 'Clinton\'s Tavern'],
  },
  {
    id: 'little-india',
    name: 'Little India (Gerrard India Bazaar)',
    culture: 'Indian',
    coordinates: [-79.3090, 43.6685],
    color: '#FF9933',
    description: 'South Asian culture, restaurants, and shopping',
    highlights: ['Gerrard Street East', 'Indian cuisine', 'Sari shops'],
    restaurants: ['Udupi Palace', 'Lahore Tikka House', 'Indian Roti House'],
    landmarks: ['Gerrard India Bazaar', 'Ashbridge\'s Bay'],
  },
  {
    id: 'koreatown',
    name: 'Koreatown',
    culture: 'Korean',
    coordinates: [-79.4130, 43.6620],
    color: '#003478',
    description: 'Korean BBQ, karaoke, and K-pop culture',
    highlights: ['Bloor Street West', 'Korean BBQ', 'Karaoke bars'],
    restaurants: ['Daldongnae', 'Korean Village Restaurant', 'Nuri Village'],
    landmarks: ['Christie Pits Park', 'Korea Town Plaza'],
  },
  {
    id: 'little-caribbean',
    name: 'Little Caribbean (Eglinton West)',
    culture: 'Caribbean',
    coordinates: [-79.4820, 43.7070],
    color: '#FCD116',
    description: 'Jamaican, Trinidadian, and Caribbean culture',
    highlights: ['Eglinton Avenue West', 'Jerk chicken', 'Roti shops'],
    restaurants: ['Allwyn\'s Bakery', 'Raps Restaurant', 'Leela\'s Roti & Doubles'],
    landmarks: ['Oakwood Village', 'Eglinton West Station'],
  },
  {
    id: 'corso-italia',
    name: 'Corso Italia',
    culture: 'Italian',
    coordinates: [-79.4500, 43.6890],
    color: '#009246',
    description: 'Another vibrant Italian community',
    highlights: ['St. Clair Avenue West', 'Espresso bars', 'Soccer culture'],
    restaurants: ['Café Brasiliano', 'California Sandwiches', 'Sud Forno'],
    landmarks: ['Earlscourt Park', 'Corso Italia BIA'],
  },
];
