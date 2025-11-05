import mapboxgl from 'mapbox-gl';

// GeoJSON for TTC subway lines
export const getSubwayLineGeoJSON = (lineId: string) => {
  const routes: Record<string, any> = {
    'line-1': {
      type: 'Feature',
      properties: {
        name: 'Line 1 (Yonge-University)',
        color: '#FFC72C',
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          // Simplified Line 1 route
          [-79.3871, 43.6476], // Union Station
          [-79.3851, 43.6551], // King
          [-79.3836, 43.6627], // Bloor-Yonge
          [-79.3973, 43.6673], // St. George
          [-79.3886, 43.7001], // Eglinton
        ],
      },
    },
    'line-2': {
      type: 'Feature',
      properties: {
        name: 'Line 2 (Bloor-Danforth)',
        color: '#00853F',
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          // Simplified Line 2 route
          [-79.4654, 43.6648], // Kipling
          [-79.4114, 43.6648], // Bathurst
          [-79.3836, 43.6627], // Bloor-Yonge
          [-79.3022, 43.6852], // Kennedy
        ],
      },
    },
  };

  return routes[lineId] || null;
};

// Streetcar routes to BMO Field
export const getStreetcarRoutesGeoJSON = () => {
  return {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: {
          name: '504 King',
          color: '#ED1B2F',
          toBMOField: true,
        },
        geometry: {
          type: 'LineString',
          coordinates: [
            [-79.3871, 43.6476], // Union Station
            [-79.4050, 43.6430], // King West
            [-79.4186, 43.6332], // Exhibition/BMO Field
          ],
        },
      },
      {
        type: 'Feature',
        properties: {
          name: '509 Harbourfront',
          color: '#ED1B2F',
          toBMOField: true,
        },
        geometry: {
          type: 'LineString',
          coordinates: [
            [-79.3871, 43.6476], // Union Station
            [-79.4100, 43.6380], // Queens Quay
            [-79.4186, 43.6332], // Exhibition/BMO Field
          ],
        },
      },
      {
        type: 'Feature',
        properties: {
          name: '511 Bathurst',
          color: '#ED1B2F',
          toBMOField: true,
        },
        geometry: {
          type: 'LineString',
          coordinates: [
            [-79.4114, 43.6648], // Bathurst Station
            [-79.4100, 43.6500], // Bathurst & College
            [-79.4186, 43.6332], // Exhibition/BMO Field
          ],
        },
      },
    ],
  };
};

// Add transit layers to map
export const addTransitLayers = (map: mapboxgl.Map) => {
  // Add subway lines
  ['line-1', 'line-2'].forEach((lineId) => {
    const geoJSON = getSubwayLineGeoJSON(lineId);
    if (!geoJSON) return;

    // Add source
    map.addSource(`subway-${lineId}`, {
      type: 'geojson',
      data: geoJSON as any,
    });

    // Add line layer
    map.addLayer({
      id: `subway-${lineId}-line`,
      type: 'line',
      source: `subway-${lineId}`,
      layout: {
        'line-join': 'round',
        'line-cap': 'round',
      },
      paint: {
        'line-color': geoJSON.properties.color,
        'line-width': 6,
        'line-opacity': 0.8,
      },
    });

    // Add glow effect
    map.addLayer({
      id: `subway-${lineId}-glow`,
      type: 'line',
      source: `subway-${lineId}`,
      layout: {
        'line-join': 'round',
        'line-cap': 'round',
      },
      paint: {
        'line-color': geoJSON.properties.color,
        'line-width': 12,
        'line-opacity': 0.3,
        'line-blur': 4,
      },
    });
  });

  // Add streetcar routes
  const streetcarData = getStreetcarRoutesGeoJSON();

  map.addSource('streetcar-routes', {
    type: 'geojson',
    data: streetcarData as any,
  });

  map.addLayer({
    id: 'streetcar-routes-line',
    type: 'line',
    source: 'streetcar-routes',
    layout: {
      'line-join': 'round',
      'line-cap': 'round',
    },
    paint: {
      'line-color': ['get', 'color'],
      'line-width': 5,
      'line-opacity': 0.9,
      'line-dasharray': [2, 2],
    },
  });

  // Add animated line for emphasis
  map.addLayer({
    id: 'streetcar-routes-animated',
    type: 'line',
    source: 'streetcar-routes',
    layout: {
      'line-join': 'round',
      'line-cap': 'round',
    },
    paint: {
      'line-color': ['get', 'color'],
      'line-width': 8,
      'line-opacity': 0.4,
      'line-blur': 4,
    },
  });
};

// Remove transit layers
export const removeTransitLayers = (map: mapboxgl.Map) => {
  // Remove subway layers
  ['line-1', 'line-2'].forEach((lineId) => {
    if (map.getLayer(`subway-${lineId}-line`)) map.removeLayer(`subway-${lineId}-line`);
    if (map.getLayer(`subway-${lineId}-glow`)) map.removeLayer(`subway-${lineId}-glow`);
    if (map.getSource(`subway-${lineId}`)) map.removeSource(`subway-${lineId}`);
  });

  // Remove streetcar layers
  if (map.getLayer('streetcar-routes-line')) map.removeLayer('streetcar-routes-line');
  if (map.getLayer('streetcar-routes-animated')) map.removeLayer('streetcar-routes-animated');
  if (map.getSource('streetcar-routes')) map.removeSource('streetcar-routes');
};
