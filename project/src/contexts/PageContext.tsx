import { create } from 'zustand';

type PageType = 'discover' | 'explore' | 'mymusic' | 'albums' | 'artists';

interface PageStore {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
}

export const usePageStore = create<PageStore>((set) => ({
  currentPage: 'discover',
  setCurrentPage: (page) => set({ currentPage: page }),
}));
