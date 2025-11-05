'use client';

import mapboxgl from 'mapbox-gl';

interface TrafficZone {
  coordinates: number[][];
  intensity: number; // 0-1
  label: string;
}

// Generate traffic heatmap data for match days
export const getMatchDayTrafficZones = (matchId: string): TrafficZone[] => {
  return [
    // Exhibition area (around BMO Field)
    {
      coordinates: [
        [-79.4250, 43.6300],
        [-79.4150, 43.6300],
        [-79.4150, 43.6380],
        [-79.4250, 43.6380],
        [-79.4250, 43.6300],
      ],
      intensity: 0.95,
      label: 'Exhibition Area - Extreme Congestion',
    },
    // Lakeshore Boulevard
    {
      coordinates: [
        [-79.4350, 43.6320],
        [-79.4050, 43.6320],
        [-79.4050, 43.6360],
        [-79.4350, 43.6360],
        [-79.4350, 43.6320],
      ],
      intensity: 0.9,
      label: 'Lakeshore Blvd - Very Heavy Traffic',
    },
    // King Street West
    {
      coordinates: [
        [-79.4200, 43.6400],
        [-79.3900, 43.6400],
        [-79.3900, 43.6450],
        [-79.4200, 43.6450],
        [-79.4200, 43.6400],
      ],
      intensity: 0.85,
      label: 'King St West - Heavy Traffic',
    },
    // Bathurst Street
    {
      coordinates: [
        [-79.4080, 43.6300],
        [-79.4120, 43.6300],
        [-79.4120, 43.6500],
        [-79.4080, 43.6500],
        [-79.4080, 43.6300],
      ],
      intensity: 0.75,
      label: 'Bathurst St - Moderate-Heavy',
    },
    // Gardiner Expressway
    {
      coordinates: [
        [-79.4500, 43.6350],
        [-79.3800, 43.6350],
        [-79.3800, 43.6390],
        [-79.4500, 43.6390],
        [-79.4500, 43.6350],
      ],
      intensity: 0.8,
      label: 'Gardiner Expressway - Heavy',
    },
  ];
};

// Add heatmap layer to map
export const addTrafficHeatmap = (map: mapboxgl.Map, matchId: string) => {
  const zones = getMatchDayTrafficZones(matchId);

  // Create GeoJSON for heatmap
  const geojson = {
    type: 'FeatureCollection',
    features: zones.map((zone, index) => ({
      type: 'Feature',
      properties: {
        intensity: zone.intensity,
        label: zone.label,
      },
      geometry: {
        type: 'Polygon',
        coordinates: [zone.coordinates],
      },
    })),
  };

  // Add source
  if (!map.getSource('traffic-heatmap')) {
    map.addSource('traffic-heatmap', {
      type: 'geojson',
      data: geojson as any,
    });
  }

  // Add fill layer
  if (!map.getLayer('traffic-heatmap-fill')) {
    map.addLayer({
      id: 'traffic-heatmap-fill',
      type: 'fill',
      source: 'traffic-heatmap',
      paint: {
        'fill-color': [
          'interpolate',
          ['linear'],
          ['get', 'intensity'],
          0,
          '#00FF00',
          0.5,
          '#FFFF00',
          0.7,
          '#FFA500',
          0.85,
          '#FF6B6B',
          1,
          '#FF0000',
        ],
        'fill-opacity': 0.5,
      },
    });
  }

  // Add outline layer
  if (!map.getLayer('traffic-heatmap-outline')) {
    map.addLayer({
      id: 'traffic-heatmap-outline',
      type: 'line',
      source: 'traffic-heatmap',
      paint: {
        'line-color': '#FF0000',
        'line-width': 2,
        'line-dasharray': [2, 2],
      },
    });
  }
};

// Remove traffic heatmap
export const removeTrafficHeatmap = (map: mapboxgl.Map) => {
  if (map.getLayer('traffic-heatmap-fill')) map.removeLayer('traffic-heatmap-fill');
  if (map.getLayer('traffic-heatmap-outline')) map.removeLayer('traffic-heatmap-outline');
  if (map.getSource('traffic-heatmap')) map.removeSource('traffic-heatmap');
};
