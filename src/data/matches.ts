export interface Match {
  id: string;
  date: string;
  time: string;
  venue: string;
  team1: string;
  team2: string;
  stage: 'group' | 'round16' | 'quarterfinal' | 'semifinal' | 'final';
  expectedAttendance: number;
  trafficLevel: 'low' | 'medium' | 'high' | 'extreme';
  recommendedArrivalTime: string;
}

export const TORONTO_MATCHES: Match[] = [
  {
    id: 'match-1',
    date: '2026-06-12',
    time: '14:00',
    venue: 'BMO Field',
    team1: 'TBD',
    team2: 'TBD',
    stage: 'group',
    expectedAttendance: 45500,
    trafficLevel: 'high',
    recommendedArrivalTime: '11:00',
  },
  {
    id: 'match-2',
    date: '2026-06-16',
    time: '17:00',
    venue: 'BMO Field',
    team1: 'TBD',
    team2: 'TBD',
    stage: 'group',
    expectedAttendance: 45500,
    trafficLevel: 'high',
    recommendedArrivalTime: '14:00',
  },
  {
    id: 'match-3',
    date: '2026-06-19',
    time: '14:00',
    venue: 'BMO Field',
    team1: 'TBD',
    team2: 'TBD',
    stage: 'group',
    expectedAttendance: 45500,
    trafficLevel: 'extreme',
    recommendedArrivalTime: '11:00',
  },
  {
    id: 'match-4',
    date: '2026-06-23',
    time: '20:00',
    venue: 'BMO Field',
    team1: 'TBD',
    team2: 'TBD',
    stage: 'group',
    expectedAttendance: 45500,
    trafficLevel: 'extreme',
    recommendedArrivalTime: '17:00',
  },
  {
    id: 'match-5',
    date: '2026-06-27',
    time: '14:00',
    venue: 'BMO Field',
    team1: 'TBD',
    team2: 'TBD',
    stage: 'group',
    expectedAttendance: 45500,
    trafficLevel: 'high',
    recommendedArrivalTime: '11:00',
  },
  {
    id: 'match-6',
    date: '2026-06-30',
    time: '17:00',
    venue: 'BMO Field',
    team1: 'TBD',
    team2: 'TBD',
    stage: 'group',
    expectedAttendance: 45500,
    trafficLevel: 'extreme',
    recommendedArrivalTime: '14:00',
  },
];

export interface Venue {
  id: string;
  name: string;
  coordinates: [number, number];
  capacity: number;
  address: string;
  transit: string[];
  parking: {
    available: boolean;
    cost: string;
    capacity: number;
  };
}

export const VENUES: Venue[] = [
  {
    id: 'bmo-field',
    name: 'BMO Field',
    coordinates: [-79.4186, 43.6332],
    capacity: 45500,
    address: '170 Princes\' Blvd, Toronto, ON M6K 3C3',
    transit: ['504 King Streetcar', '509 Harbourfront Streetcar', 'Exhibition GO Station'],
    parking: {
      available: true,
      cost: '$20-40 CAD',
      capacity: 4000,
    },
  },
];
