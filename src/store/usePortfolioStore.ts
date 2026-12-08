import { create } from 'zustand';
import { WorkItem } from '../data/portfolioData';

export type ActiveModalView =
  | null
  | { type: 'resume' }
  | { type: 'know-me'; tab?: 'timeline' | 'aws' | 'achievements' | 'opensource' }
  | { type: 'all-work' }
  | { type: 'project'; project: WorkItem };

export type WorkFilter = 'all' | 'projects' | 'certifications' | 'work-oss';

interface PortfolioState {
  modalView: ActiveModalView;
  activeSectionId: string;
  scrollProgress: number;
  pwFilter: WorkFilter;
  pwActiveIndex: number;
  setModalView: (view: ActiveModalView) => void;
  setActiveSectionId: (id: string) => void;
  setScrollProgress: (progress: number) => void;
  setPwFilter: (filter: WorkFilter) => void;
  setPwActiveIndex: (idx: number) => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  modalView: null,
  activeSectionId: 'hero',
  scrollProgress: 0,
  pwFilter: 'all',
  pwActiveIndex: 0,
  setModalView: (modalView) => set({ modalView }),
  setActiveSectionId: (activeSectionId) => set({ activeSectionId }),
  setScrollProgress: (scrollProgress) => set({ scrollProgress }),
  setPwFilter: (pwFilter) => set({ pwFilter }),
  setPwActiveIndex: (pwActiveIndex) => set({ pwActiveIndex }),
}));
