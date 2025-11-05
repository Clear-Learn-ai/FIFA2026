import { create } from 'zustand';

interface MapStore {
  // Active filters
  activeNeighborhoods: string[];
  showRestaurants: boolean;
  showTransit: boolean;
  showTraffic: boolean;
  showHotels: boolean;
  showFanZones: boolean;
  selectedCuisines: string[];

  // UI state
  selectedNeighborhood: string | null;
  selectedRestaurant: string | null;
  selectedMatch: string | null;
  sidebarOpen: boolean;

  // Actions
  toggleNeighborhood: (id: string) => void;
  setShowRestaurants: (show: boolean) => void;
  setShowTransit: (show: boolean) => void;
  setShowTraffic: (show: boolean) => void;
  setShowHotels: (show: boolean) => void;
  setShowFanZones: (show: boolean) => void;
  toggleCuisine: (cuisine: string) => void;
  setSelectedNeighborhood: (id: string | null) => void;
  setSelectedRestaurant: (id: string | null) => void;
  setSelectedMatch: (id: string | null) => void;
  setSidebarOpen: (open: boolean) => void;
  resetFilters: () => void;
}

export const useMapStore = create<MapStore>((set) => ({
  // Initial state
  activeNeighborhoods: [],
  showRestaurants: true,
  showTransit: false,
  showTraffic: false,
  showHotels: false,
  showFanZones: false,
  selectedCuisines: [],
  selectedNeighborhood: null,
  selectedRestaurant: null,
  selectedMatch: null,
  sidebarOpen: true,

  // Actions
  toggleNeighborhood: (id) =>
    set((state) => ({
      activeNeighborhoods: state.activeNeighborhoods.includes(id)
        ? state.activeNeighborhoods.filter((n) => n !== id)
        : [...state.activeNeighborhoods, id],
    })),

  setShowRestaurants: (show) => set({ showRestaurants: show }),
  setShowTransit: (show) => set({ showTransit: show }),
  setShowTraffic: (show) => set({ showTraffic: show }),
  setShowHotels: (show) => set({ showHotels: show }),
  setShowFanZones: (show) => set({ showFanZones: show }),

  toggleCuisine: (cuisine) =>
    set((state) => ({
      selectedCuisines: state.selectedCuisines.includes(cuisine)
        ? state.selectedCuisines.filter((c) => c !== cuisine)
        : [...state.selectedCuisines, cuisine],
    })),

  setSelectedNeighborhood: (id) => set({ selectedNeighborhood: id }),
  setSelectedRestaurant: (id) => set({ selectedRestaurant: id }),
  setSelectedMatch: (id) => set({ selectedMatch: id }),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  resetFilters: () =>
    set({
      activeNeighborhoods: [],
      showRestaurants: true,
      showTransit: false,
      showTraffic: false,
      showHotels: false,
      showFanZones: false,
      selectedCuisines: [],
    }),
}));
