// PhysiqueOS — App-level State Store
import { create } from 'zustand';

interface AppState {
  isOnboarded: boolean;
  isMissionMode: boolean;
  currentDate: string;
  streak: number;
  physiqueScore: number;
  recoveryScore: number;
  
  setOnboarded: (v: boolean) => void;
  toggleMissionMode: () => void;
  setStreak: (v: number) => void;
  setPhysiqueScore: (v: number) => void;
  setRecoveryScore: (v: number) => void;
  refreshDate: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  isOnboarded: false,
  isMissionMode: false,
  currentDate: new Date().toISOString().split('T')[0],
  streak: 0,
  physiqueScore: 0,
  recoveryScore: 0,
  
  setOnboarded: (v) => set({ isOnboarded: v }),
  toggleMissionMode: () => set((s) => ({ isMissionMode: !s.isMissionMode })),
  setStreak: (v) => set({ streak: v }),
  setPhysiqueScore: (v) => set({ physiqueScore: v }),
  setRecoveryScore: (v) => set({ recoveryScore: v }),
  refreshDate: () => set({ currentDate: new Date().toISOString().split('T')[0] }),
}));
