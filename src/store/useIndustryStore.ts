import { create } from 'zustand';
import { industries as initialIndustries } from '@/data/industries';
import { Industry, IndustryCategory } from '@/types';

interface IndustryState {
  industries: Industry[];
  selectedCategory: IndustryCategory | '全部';
  selectedVillage: string;
  searchKeyword: string;

  setSelectedCategory: (category: IndustryCategory | '全部') => void;
  setSelectedVillage: (villageId: string) => void;
  setSearchKeyword: (keyword: string) => void;
  getFilteredIndustries: () => Industry[];
  addIndustry: (industry: Industry) => void;
  updateIndustry: (id: string, updates: Partial<Industry>) => void;
  deleteIndustry: (id: string) => void;
  getIndustryStats: () => { name: string; value: number }[];
  getVillageStats: () => { name: string; planting: number; breeding: number }[];
}

export const useIndustryStore = create<IndustryState>((set, get) => ({
  industries: initialIndustries,
  selectedCategory: '全部',
  selectedVillage: '',
  searchKeyword: '',

  setSelectedCategory: (category) => set({ selectedCategory: category }),
  setSelectedVillage: (villageId) => set({ selectedVillage: villageId }),
  setSearchKeyword: (keyword) => set({ searchKeyword: keyword }),

  getFilteredIndustries: () => {
    const { industries, selectedCategory, selectedVillage, searchKeyword } = get();
    return industries.filter((i) => {
      const matchCategory = selectedCategory === '全部' || i.category === selectedCategory;
      const matchVillage = !selectedVillage || i.villageId === selectedVillage;
      const matchKeyword = !searchKeyword || i.name.includes(searchKeyword) || i.farmerName.includes(searchKeyword);
      return matchCategory && matchVillage && matchKeyword;
    });
  },

  addIndustry: (industry) =>
    set((state) => ({ industries: [industry, ...state.industries] })),

  updateIndustry: (id, updates) =>
    set((state) => ({
      industries: state.industries.map((i) =>
        i.id === id ? { ...i, ...updates } : i
      ),
    })),

  deleteIndustry: (id) =>
    set((state) => ({
      industries: state.industries.filter((i) => i.id !== id),
    })),

  getIndustryStats: () => {
    const { industries } = get();
    const stats: Record<string, number> = {};
    industries.forEach((i) => {
      if (!stats[i.name]) stats[i.name] = 0;
      stats[i.name] += i.scale;
    });
    return Object.entries(stats)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);
  },

  getVillageStats: () => {
    const { industries } = get();
    const villageMap: Record<string, { planting: number; breeding: number }> = {};
    const villageNames: Record<string, string> = {
      v1: '东河村',
      v2: '西平村',
      v3: '南山村',
      v4: '北岗村',
      v5: '中心村',
      v6: '永红村',
    };
    industries.forEach((i) => {
      if (!villageMap[i.villageId]) {
        villageMap[i.villageId] = { planting: 0, breeding: 0 };
      }
      if (i.category === '种植') {
        villageMap[i.villageId].planting += i.scale;
      } else {
        villageMap[i.villageId].breeding += i.scale;
      }
    });
    return Object.entries(villageMap).map(([id, data]) => ({
      name: villageNames[id] || id,
      planting: data.planting,
      breeding: data.breeding,
    }));
  },
}));
