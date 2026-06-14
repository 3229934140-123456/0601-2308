import { create } from 'zustand';
import { notices as initialNotices } from '@/data/notices';
import { Notice } from '@/types';

interface NoticeState {
  notices: Notice[];
  isFormOpen: boolean;
  selectedNotice: Notice | null;
  searchKeyword: string;

  setIsFormOpen: (open: boolean) => void;
  setSelectedNotice: (notice: Notice | null) => void;
  setSearchKeyword: (keyword: string) => void;
  getFilteredNotices: () => Notice[];
  addNotice: (notice: Notice) => void;
  markAsRead: (id: string) => void;
  getUnreadCount: () => number;
}

export const useNoticeStore = create<NoticeState>((set, get) => ({
  notices: initialNotices,
  isFormOpen: false,
  selectedNotice: null,
  searchKeyword: '',

  setIsFormOpen: (open) => set({ isFormOpen: open }),
  setSelectedNotice: (notice) => set({ selectedNotice: notice }),
  setSearchKeyword: (keyword) => set({ searchKeyword: keyword }),

  getFilteredNotices: () => {
    const { notices, searchKeyword } = get();
    if (!searchKeyword) return notices;
    return notices.filter(
      (n) => n.title.includes(searchKeyword) || n.content.includes(searchKeyword)
    );
  },

  addNotice: (notice) =>
    set((state) => ({ notices: [notice, ...state.notices] })),

  markAsRead: (id) =>
    set((state) => ({
      notices: state.notices.map((n) =>
        n.id === id ? { ...n, isRead: true, readCount: n.readCount + 1 } : n
      ),
    })),

  getUnreadCount: () => {
    const { notices } = get();
    return notices.filter((n) => !n.isRead).length;
  },
}));
