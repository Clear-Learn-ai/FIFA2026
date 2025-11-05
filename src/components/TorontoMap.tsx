'use client';

import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

// You'll need to get a Mapbox token from https://mapbox.com
const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || 'YOUR_MAPBOX_TOKEN';

export default function TorontoMap() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    // Initialize Mapbox
    mapboxgl.accessToken = MAPBOX_TOKEN;

    // Create map centered on Toronto
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12', // We'll customize this later
      center: [-79.3832, 43.6532], // Toronto coordinates
      zoom: 11,
      pitch: 60, // 3D tilt
      bearing: -17.6, // Slight rotation
      antialias: true,
    });

    // Add navigation controls
    map.current.addControl(
      new mapboxgl.NavigationControl({
        visualizePitch: true,
      }),
      'top-right'
    );

    // Add 3D buildings when map loads
    map.current.on('load', () => {
      setMapLoaded(true);

      // Add 3D building layer
      const layers = map.current!.getStyle().layers;
      const labelLayerId = layers?.find(
        (layer) => layer.type === 'symbol' && layer.layout?.['text-field']
      )?.id;

      map.current!.addLayer(
        {
          id: '3d-buildings',
          source: 'composite',
          'source-layer': 'building',
          filter: ['==', 'extrude', 'true'],
          type: 'fill-extrusion',
          minzoom: 15,
          paint: {
            'fill-extrusion-color': [
              'interpolate',
              ['linear'],
              ['get', 'height'],
              0, '#00B2A9',
              50, '#FF6B6B',
              100, '#FFD93D',
              150, '#6BCB77',
              200, '#9D84B7',
            ],
            'fill-extrusion-height': ['get', 'height'],
            'fill-extrusion-base': ['get', 'min_height'],
            'fill-extrusion-opacity': 0.8,
          },
        },
        labelLayerId
      );

      // Add BMO Field marker (main stadium)
      const bmoFieldMarker = document.createElement('div');
      bmoFieldMarker.className = 'w-12 h-12 bg-fifa-accent rounded-full pulse-marker flex items-center justify-center text-2xl shadow-2xl';
      bmoFieldMarker.innerHTML = '⚽';

      new mapboxgl.Marker(bmoFieldMarker)
        .setLngLat([-79.4186, 43.6332]) // BMO Field coordinates
        .setPopup(
          new mapboxgl.Popup({ offset: 25 })
            .setHTML(
              '<div class="p-4"><h3 class="font-bold text-lg text-fifa-primary mb-2">BMO Field</h3><p class="text-sm text-gray-600">Main FIFA 2026 Venue</p><p class="text-xs text-gray-500 mt-2">Capacity: 45,500</p></div>'
            )
        )
        .addTo(map.current!);
    });

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainer} className="w-full h-full" />

      {/* Map loaded indicator */}
      {mapLoaded && (
        <div className="absolute bottom-24 right-4 floating-card px-4 py-2 pointer-events-none">
          <p className="text-sm font-semibold text-fifa-primary flex items-center gap-2">
            <span className="w-2 h-2 bg-toronto-green rounded-full animate-pulse"></span>
            Map Ready
          </p>
        </div>
      )}
    </div>
  );
}
