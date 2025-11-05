export interface FanZone {
  id: string;
  name: string;
  type: 'official' | 'public_viewing' | 'fan_zone' | 'watch_party';
  coordinates: [number, number];
  address: string;
  capacity: number;
  free: boolean;
  features: string[];
  description: string;
  matchDays: boolean;
  food: boolean;
  alcohol: boolean;
}

export const FAN_ZONES: FanZone[] = [
  {
    id: 'nathan-phillips-square',
    name: 'Nathan Phillips Square Fan Zone',
    type: 'official',
    coordinates: [-79.3832, 43.6529],
    address: '100 Queen St W, Toronto',
    capacity: 5000,
    free: true,
    features: ['Giant Screen', 'Live Entertainment', 'Food Vendors', 'Free Entry'],
    description: 'Official FIFA Fan Zone in the heart of downtown Toronto',
    matchDays: true,
    food: true,
    alcohol: true,
  },
  {
    id: 'harbourfront-centre',
    name: 'Harbourfront Centre Watch Party',
    type: 'public_viewing',
    coordinates: [-79.3821, 43.6387],
    address: '235 Queens Quay W, Toronto',
    capacity: 3000,
    free: true,
    features: ['Waterfront Views', 'Big Screen', 'Food Trucks', 'Family Friendly'],
    description: 'Waterfront viewing area with stunning lake views',
    matchDays: true,
    food: true,
    alcohol: false,
  },
  {
    id: 'yonge-dundas-square',
    name: 'Yonge-Dundas Square',
    type: 'public_viewing',
    coordinates: [-79.3805, 43.6561],
    address: '1 Dundas St E, Toronto',
    capacity: 4000,
    free: true,
    features: ['Massive LED Screen', 'Central Location', 'Shopping Nearby'],
    description: 'Times Square of Toronto with massive screens',
    matchDays: true,
    food: true,
    alcohol: false,
  },
  {
    id: 'trinity-bellwoods',
    name: 'Trinity Bellwoods Park Screenings',
    type: 'public_viewing',
    coordinates: [-79.4194, 43.6476],
    address: 'Trinity Bellwoods Park, Toronto',
    capacity: 2000,
    free: true,
    features: ['Outdoor Park Setting', 'Bring Your Blanket', 'Food Trucks'],
    description: 'Popular park with outdoor screenings',
    matchDays: true,
    food: true,
    alcohol: false,
  },
  {
    id: 'distillery-district',
    name: 'Distillery District Fan Festival',
    type: 'fan_zone',
    coordinates: [-79.3599, 43.6503],
    address: '55 Mill St, Toronto',
    capacity: 1500,
    free: false,
    features: ['Historic Setting', 'Craft Beer', 'Artisan Food', 'Live Music'],
    description: 'Unique fan experience in historic cobblestone district',
    matchDays: true,
    food: true,
    alcohol: true,
  },
  {
    id: 'rec-room',
    name: 'The Rec Room Watch Party',
    type: 'watch_party',
    coordinates: [-79.3910, 43.6421],
    address: '255 Bremner Blvd, Toronto',
    capacity: 800,
    free: false,
    features: ['Multiple Screens', 'Games', 'Full Bar', 'Restaurant'],
    description: 'Entertainment venue near BMO Field with games and food',
    matchDays: true,
    food: true,
    alcohol: true,
  },
];

export const getFanZonesByType = (type: FanZone['type']): FanZone[] => {
  return FAN_ZONES.filter((zone) => zone.type === type);
};

export const getFreeFanZones = (): FanZone[] => {
  return FAN_ZONES.filter((zone) => zone.free);
};

export const getLargeFanZones = (minCapacity: number = 3000): FanZone[] => {
  return FAN_ZONES.filter((zone) => zone.capacity >= minCapacity).sort(
    (a, b) => b.capacity - a.capacity
  );
};
