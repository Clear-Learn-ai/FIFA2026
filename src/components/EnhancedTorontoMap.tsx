'use client';

import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { TORONTO_NEIGHBORHOODS } from '@/data/neighborhoods';
import { RESTAURANTS } from '@/data/restaurants';
import { VENUES } from '@/data/matches';
import { HOTELS } from '@/data/hotels';
import { FAN_ZONES } from '@/data/fanZones';
import { useMapStore } from '@/store/useMapStore';
import {
  createNeighborhoodMarker,
  createRestaurantMarker,
  createVenueMarker,
  MAPBOX_STYLE,
} from '@/lib/mapStyles';
import { addTransitLayers, removeTransitLayers } from '@/lib/transitRoutes';
import { addTrafficHeatmap, removeTrafficHeatmap } from '@/components/TrafficHeatmap';

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || '';

export default function EnhancedTorontoMap() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const markers = useRef<mapboxgl.Marker[]>([]);
  const [mapLoaded, setMapLoaded] = useState(false);

  const {
    showRestaurants,
    showFanZones,
    showTransit,
    showTraffic,
    showHotels,
    activeNeighborhoods,
    setSelectedNeighborhood,
    setSelectedRestaurant,
  } = useMapStore();

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    mapboxgl.accessToken = MAPBOX_TOKEN;

    // Create map
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: MAPBOX_STYLE,
      center: [-79.3832, 43.6532],
      zoom: 11,
      pitch: 60,
      bearing: -17.6,
      antialias: true,
    });

    // Add controls
    map.current.addControl(
      new mapboxgl.NavigationControl({
        visualizePitch: true,
      }),
      'top-right'
    );

    map.current.addControl(new mapboxgl.FullscreenControl(), 'top-right');

    map.current.on('load', () => {
      setMapLoaded(true);
      addBuildingsLayer();
      addNeighborhoodMarkers();
      addVenueMarkers();
    });

    return () => {
      markers.current.forEach((marker) => marker.remove());
      map.current?.remove();
      map.current = null;
    };
  }, []);

  // Update restaurant markers when filter changes
  useEffect(() => {
    if (!mapLoaded || !map.current) return;

    // Remove existing restaurant markers
    markers.current
      .filter((m) => (m as any)._type === 'restaurant')
      .forEach((m) => m.remove());

    if (showRestaurants) {
      addRestaurantMarkers();
    }
  }, [showRestaurants, mapLoaded, activeNeighborhoods]);

  // Update transit routes when filter changes
  useEffect(() => {
    if (!mapLoaded || !map.current) return;

    if (showTransit) {
      addTransitLayers(map.current);
    } else {
      removeTransitLayers(map.current);
    }
  }, [showTransit, mapLoaded]);

  // Update hotel markers when filter changes
  useEffect(() => {
    if (!mapLoaded || !map.current) return;

    // Remove existing hotel markers
    markers.current
      .filter((m) => (m as any)._type === 'hotel')
      .forEach((m) => m.remove());

    if (showHotels) {
      addHotelMarkers();
    }
  }, [showHotels, mapLoaded]);

  const addBuildingsLayer = () => {
    if (!map.current) return;

    const layers = map.current.getStyle().layers;
    const labelLayerId = layers?.find(
      (layer) => layer.type === 'symbol' && layer.layout?.['text-field']
    )?.id;

    map.current.addLayer(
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
            0,
            '#00B2A9',
            50,
            '#FF6B6B',
            100,
            '#FFD93D',
            150,
            '#6BCB77',
            200,
            '#9D84B7',
          ],
          'fill-extrusion-height': ['get', 'height'],
          'fill-extrusion-base': ['get', 'min_height'],
          'fill-extrusion-opacity': 0.8,
        },
      },
      labelLayerId
    );
  };

  const addNeighborhoodMarkers = () => {
    if (!map.current) return;

    TORONTO_NEIGHBORHOODS.forEach((neighborhood) => {
      const el = createNeighborhoodMarker(
        neighborhood.name,
        neighborhood.color,
        neighborhood.culture
      );

      el.addEventListener('click', () => {
        setSelectedNeighborhood(neighborhood.id);
        map.current?.flyTo({
          center: neighborhood.coordinates,
          zoom: 14,
          pitch: 60,
          duration: 2000,
        });
      });

      const marker = new mapboxgl.Marker({ element: el })
        .setLngLat(neighborhood.coordinates)
        .setPopup(
          new mapboxgl.Popup({ offset: 25, className: 'neighborhood-popup' }).setHTML(`
            <div class="p-4 min-w-[250px]">
              <h3 class="text-xl font-display font-bold mb-2" style="color: ${neighborhood.color}">
                ${neighborhood.culture} ${neighborhood.name}
              </h3>
              <p class="text-sm text-gray-600 mb-3">${neighborhood.description}</p>
              <div class="space-y-2">
                <div>
                  <p class="text-xs font-semibold text-gray-700 mb-1">Highlights:</p>
                  <div class="flex flex-wrap gap-1">
                    ${neighborhood.highlights.map((h) => `<span class="text-xs bg-gray-100 px-2 py-1 rounded">${h}</span>`).join('')}
                  </div>
                </div>
                <div>
                  <p class="text-xs font-semibold text-gray-700 mb-1">Top Restaurants:</p>
                  ${neighborhood.restaurants.slice(0, 3).map((r) => `<p class="text-xs text-gray-600">• ${r}</p>`).join('')}
                </div>
              </div>
            </div>
          `)
        )
        .addTo(map.current!);

      (marker as any)._type = 'neighborhood';
      markers.current.push(marker);
    });
  };

  const addRestaurantMarkers = () => {
    if (!map.current) return;

    const filteredRestaurants =
      activeNeighborhoods.length > 0
        ? RESTAURANTS.filter((r) => {
            const neighborhood = TORONTO_NEIGHBORHOODS.find((n) => n.culture === r.culture);
            return neighborhood && activeNeighborhoods.includes(neighborhood.id);
          })
        : RESTAURANTS;

    filteredRestaurants.forEach((restaurant) => {
      const el = createRestaurantMarker(
        restaurant.name,
        restaurant.culture,
        !!restaurant.viewingCapacity
      );

      el.addEventListener('click', () => {
        setSelectedRestaurant(restaurant.id);
      });

      const marker = new mapboxgl.Marker({ element: el })
        .setLngLat(restaurant.coordinates)
        .setPopup(
          new mapboxgl.Popup({ offset: 25, className: 'restaurant-popup' }).setHTML(`
            <div class="p-4 min-w-[250px]">
              <h3 class="text-lg font-bold mb-1">${restaurant.name}</h3>
              <p class="text-sm text-gray-600 mb-2">${restaurant.cuisine.join(', ')}</p>
              <div class="flex items-center gap-2 mb-2">
                <span class="text-yellow-500">${'⭐'.repeat(Math.round(restaurant.rating))}</span>
                <span class="text-xs text-gray-500">${restaurant.rating}/5</span>
                <span class="text-xs text-gray-500">${restaurant.priceRange}</span>
              </div>
              ${restaurant.viewingCapacity ? `
                <div class="bg-green-50 border border-green-200 rounded p-2 mb-2">
                  <p class="text-xs text-green-700 font-semibold">📺 Watch Matches Here!</p>
                  <p class="text-xs text-green-600">Capacity: ${restaurant.viewingCapacity} people</p>
                </div>
              ` : ''}
              <div class="text-xs text-gray-600 mb-2">
                <p class="font-semibold mb-1">Specialties:</p>
                ${restaurant.specialties.map((s) => `<span class="inline-block bg-gray-100 px-2 py-0.5 rounded mr-1 mb-1">${s}</span>`).join('')}
              </div>
              ${restaurant.nearBMOField ? '<p class="text-xs text-fifa-accent font-semibold">🏟️ Near BMO Field!</p>' : ''}
            </div>
          `)
        )
        .addTo(map.current!);

      (marker as any)._type = 'restaurant';
      markers.current.push(marker);
    });
  };

  const addVenueMarkers = () => {
    if (!map.current) return;

    VENUES.forEach((venue) => {
      const el = createVenueMarker();

      const marker = new mapboxgl.Marker({ element: el })
        .setLngLat(venue.coordinates)
        .setPopup(
          new mapboxgl.Popup({ offset: 35, className: 'venue-popup' }).setHTML(`
            <div class="p-6 min-w-[300px]">
              <h3 class="text-2xl font-display font-black text-fifa-primary mb-2">
                ⚽ ${venue.name}
              </h3>
              <div class="space-y-3">
                <div>
                  <p class="text-sm font-semibold text-gray-700">Capacity</p>
                  <p class="text-lg font-bold text-fifa-accent">${venue.capacity.toLocaleString()} fans</p>
                </div>
                <div>
                  <p class="text-sm font-semibold text-gray-700">Address</p>
                  <p class="text-sm text-gray-600">${venue.address}</p>
                </div>
                <div>
                  <p class="text-sm font-semibold text-gray-700">Transit Options</p>
                  ${venue.transit.map((t) => `<p class="text-xs text-gray-600">🚇 ${t}</p>`).join('')}
                </div>
                <div>
                  <p class="text-sm font-semibold text-gray-700">Parking</p>
                  <p class="text-xs text-gray-600">💰 ${venue.parking.cost}</p>
                  <p class="text-xs text-gray-600">🅿️ ${venue.parking.capacity} spaces</p>
                </div>
              </div>
            </div>
          `)
        )
        .addTo(map.current!);

      (marker as any)._type = 'venue';
      markers.current.push(marker);
    });
  };

  const addHotelMarkers = () => {
    if (!map.current) return;

    HOTELS.forEach((hotel) => {
      const el = document.createElement('div');
      el.className = 'hotel-marker';
      const icon = hotel.type === 'hotel' ? '🏨' : hotel.type === 'airbnb' ? '🏠' : '🏨';
      el.innerHTML = `
        <div class="relative group cursor-pointer">
          <div
            class="w-10 h-10 rounded-full flex items-center justify-center shadow-lg transform transition-all duration-200 group-hover:scale-110"
            style="background: ${hotel.nearBMOField ? '#00B2A9' : '#9D84B7'}; border: 2px solid white;"
          >
            <span class="text-lg">${icon}</span>
          </div>
          ${hotel.nearBMOField ? '<div class="absolute -top-1 -right-1 w-4 h-4 bg-fifa-accent rounded-full border-2 border-white"></div>' : ''}
        </div>
      `;

      const marker = new mapboxgl.Marker({ element: el })
        .setLngLat(hotel.coordinates)
        .setPopup(
          new mapboxgl.Popup({ offset: 25, className: 'hotel-popup' }).setHTML(`
            <div class="p-4 min-w-[280px]">
              <h3 class="text-lg font-bold mb-1">${hotel.name}</h3>
              <p class="text-sm text-gray-600 mb-2 capitalize">${hotel.type} • ${hotel.priceRange}</p>
              <div class="flex items-center gap-2 mb-3">
                <span class="text-yellow-500">${'⭐'.repeat(Math.round(hotel.rating))}</span>
                <span class="text-xs text-gray-500">${hotel.rating}/5</span>
                <span class="text-xs text-gray-500 ml-auto">${hotel.distanceToVenue} km to BMO</span>
              </div>
              ${hotel.nearBMOField ? '<div class="bg-fifa-accent/10 border border-fifa-accent/20 rounded p-2 mb-2"><p class="text-xs text-fifa-accent font-semibold">🏟️ Walking distance to BMO Field!</p></div>' : ''}
              ${hotel.matchDayPricing ? `
                <div class="bg-gray-50 rounded p-2 mb-2">
                  <p class="text-xs font-semibold text-gray-700 mb-1">Match Day Pricing:</p>
                  <p class="text-xs text-gray-600">Regular: ${hotel.matchDayPricing.regular}</p>
                  <p class="text-xs text-fifa-accent font-semibold">Match Days: ${hotel.matchDayPricing.matchDay}</p>
                </div>
              ` : ''}
              <div class="text-xs text-gray-600">
                <p class="font-semibold mb-1">Amenities:</p>
                ${hotel.amenities.slice(0, 4).map((a) => `<span class="inline-block bg-gray-100 px-2 py-0.5 rounded mr-1 mb-1">${a}</span>`).join('')}
              </div>
            </div>
          `)
        )
        .addTo(map.current!);

      (marker as any)._type = 'hotel';
      markers.current.push(marker);
    });
  };

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainer} className="w-full h-full" />

      {mapLoaded && (
        <div className="absolute bottom-24 right-4 floating-card px-4 py-2 pointer-events-none z-10">
          <p className="text-sm font-semibold text-fifa-primary flex items-center gap-2">
            <span className="w-2 h-2 bg-toronto-green rounded-full animate-pulse"></span>
            Map Ready • {markers.current.length} markers
          </p>
        </div>
      )}

      <style jsx global>{`
        .mapboxgl-popup-content {
          padding: 0 !important;
          border-radius: 16px !important;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04) !important;
        }
        .mapboxgl-popup-close-button {
          font-size: 20px !important;
          padding: 8px !important;
          right: 8px !important;
          top: 8px !important;
        }
      `}</style>
    </div>
  );
}
