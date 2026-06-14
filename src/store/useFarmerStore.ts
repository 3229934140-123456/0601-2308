import { create } from 'zustand';
import { farmers as initialFarmers } from '@/data/farmers';
import { Farmer } from '@/types';

interface FarmerState {
  farmers: Farmer[];
  selectedFarmer: Farmer | null;
  searchKeyword: string;
  selectedVillage: string;
  setSearchKeyword: (keyword: string) => void;
  setSelectedVillage: (villageId: string) => void;
  setSelectedFarmer: (farmer: Farmer | null) => void;
  getFilteredFarmers: () => Farmer[];
  addFarmer: (farmer: Farmer) => void;
  updateFarmer: (id: string, farmer: Partial<Farmer>) => void;
  deleteFarmer: (id: string) => void;
}

export const useFarmerStore = create<FarmerState>((set, get) => ({
  farmers: initialFarmers,
  selectedFarmer: null,
  searchKeyword: '',
  selectedVillage: '',

  setSearchKeyword: (keyword) => set({ searchKeyword: keyword }),
  setSelectedVillage: (villageId) => set({ selectedVillage: villageId }),
  setSelectedFarmer: (farmer) => set({ selectedFarmer: farmer }),

  getFilteredFarmers: () => {
    const { farmers, searchKeyword, selectedVillage } = get();
    return farmers.filter((f) => {
      const matchKeyword = !searchKeyword || f.name.includes(searchKeyword);
      const matchVillage = !selectedVillage || f.villageId === selectedVillage;
      return matchKeyword && matchVillage;
    });
  },

  addFarmer: (farmer) =>
    set((state) => ({ farmers: [...state.farmers, farmer] })),

  updateFarmer: (id, updates) =>
    set((state) => ({
      farmers: state.farmers.map((f) =>
        f.id === id ? { ...f, ...updates } : f
      ),
    })),

  deleteFarmer: (id) =>
    set((state) => ({
      farmers: state.farmers.filter((f) => f.id !== id),
    })),
}));
