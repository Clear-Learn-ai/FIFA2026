export interface TransitRoute {
  id: string;
  type: 'subway' | 'streetcar' | 'bus' | 'go-train';
  name: string;
  color: string;
  toBMOField: boolean;
  description: string;
}

export const TTC_ROUTES: TransitRoute[] = [
  // Subway Lines
  {
    id: 'line-1',
    type: 'subway',
    name: 'Line 1 (Yonge-University)',
    color: '#FFC72C',
    toBMOField: false,
    description: 'Connect at Union Station for 509/510 to Exhibition',
  },
  {
    id: 'line-2',
    type: 'subway',
    name: 'Line 2 (Bloor-Danforth)',
    color: '#00853F',
    toBMOField: false,
    description: 'Connect at Bathurst for 511 streetcar south',
  },
  {
    id: 'line-3',
    type: 'subway',
    name: 'Line 3 (Scarborough RT)',
    color: '#0066CC',
    toBMOField: false,
    description: 'Connect to Line 2 at Kennedy',
  },
  {
    id: 'line-4',
    type: 'subway',
    name: 'Line 4 (Sheppard)',
    color: '#8B2E8B',
    toBMOField: false,
    description: 'Connect to Line 1 at Sheppard-Yonge',
  },

  // Streetcars to BMO Field
  {
    id: 'route-504',
    type: 'streetcar',
    name: '504 King',
    color: '#ED1B2F',
    toBMOField: true,
    description: 'Direct route to Exhibition/BMO Field',
  },
  {
    id: 'route-509',
    type: 'streetcar',
    name: '509 Harbourfront',
    color: '#ED1B2F',
    toBMOField: true,
    description: 'From Union Station to Exhibition Loop',
  },
  {
    id: 'route-511',
    type: 'streetcar',
    name: '511 Bathurst',
    color: '#ED1B2F',
    toBMOField: true,
    description: 'From Bathurst Station to Exhibition',
  },

  // GO Transit
  {
    id: 'go-exhibition',
    type: 'go-train',
    name: 'Exhibition GO Station',
    color: '#00853F',
    toBMOField: true,
    description: 'Closest GO station - 5 min walk to BMO Field',
  },
];

export interface TrafficPrediction {
  matchId: string;
  zones: {
    area: string;
    coordinates: [number, number];
    congestionLevel: 'low' | 'medium' | 'high' | 'extreme';
    timeWindow: string;
    alternateRoutes: string[];
  }[];
}

export const TRAFFIC_PREDICTIONS: TrafficPrediction[] = [
  {
    matchId: 'match-1',
    zones: [
      {
        area: 'King Street West',
        coordinates: [-79.4050, 43.6430],
        congestionLevel: 'extreme',
        timeWindow: '12:00 - 16:00',
        alternateRoutes: ['Use Queen Street', 'Take TTC 504 Streetcar'],
      },
      {
        area: 'Lakeshore Boulevard',
        coordinates: [-79.4200, 43.6350],
        congestionLevel: 'extreme',
        timeWindow: '12:00 - 17:00',
        alternateRoutes: ['Use Gardiner Expressway', 'Take GO Transit'],
      },
      {
        area: 'Bathurst Street South',
        coordinates: [-79.4100, 43.6400],
        congestionLevel: 'high',
        timeWindow: '11:30 - 15:30',
        alternateRoutes: ['Use Spadina Avenue', 'Take 511 Streetcar'],
      },
    ],
  },
];
