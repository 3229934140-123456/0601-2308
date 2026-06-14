import { create } from 'zustand';
import { matters as initialMatters } from '@/data/matters';
import { Matter, MatterType, MatterStatus } from '@/types';

interface MatterState {
  matters: Matter[];
  selectedType: MatterType | '全部';
  selectedStatus: MatterStatus | '全部';
  searchKeyword: string;
  selectedMatter: Matter | null;
  isFormOpen: boolean;

  setSelectedType: (type: MatterType | '全部') => void;
  setSelectedStatus: (status: MatterStatus | '全部') => void;
  setSearchKeyword: (keyword: string) => void;
  setSelectedMatter: (matter: Matter | null) => void;
  setIsFormOpen: (open: boolean) => void;
  getFilteredMatters: () => Matter[];
  addMatter: (matter: Matter) => void;
  updateMatter: (id: string, updates: Partial<Matter>) => void;
}

export const useMatterStore = create<MatterState>((set, get) => ({
  matters: initialMatters,
  selectedType: '全部',
  selectedStatus: '全部',
  searchKeyword: '',
  selectedMatter: null,
  isFormOpen: false,

  setSelectedType: (type) => set({ selectedType: type }),
  setSelectedStatus: (status) => set({ selectedStatus: status }),
  setSearchKeyword: (keyword) => set({ searchKeyword: keyword }),
  setSelectedMatter: (matter) => set({ selectedMatter: matter }),
  setIsFormOpen: (open) => set({ isFormOpen: open }),

  getFilteredMatters: () => {
    const { matters, selectedType, selectedStatus, searchKeyword } = get();
    return matters.filter((m) => {
      const matchType = selectedType === '全部' || m.type === selectedType;
      const matchStatus = selectedStatus === '全部' || m.status === selectedStatus;
      const matchKeyword =
        !searchKeyword ||
        m.title.includes(searchKeyword) ||
        m.farmerName.includes(searchKeyword);
      return matchType && matchStatus && matchKeyword;
    });
  },

  addMatter: (matter) =>
    set((state) => ({ matters: [matter, ...state.matters] })),

  updateMatter: (id, updates) =>
    set((state) => ({
      matters: state.matters.map((m) =>
        m.id === id ? { ...m, ...updates } : m
      ),
    })),
}));
