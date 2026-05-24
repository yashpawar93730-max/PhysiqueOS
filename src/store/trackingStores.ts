// PhysiqueOS — Water & Supplement State Store
import { create } from 'zustand';

interface WaterState {
  dailyTotal: number;
  goal: number;
  history: { date: string; total_ml: number }[];
  
  setDailyTotal: (v: number) => void;
  addWater: (ml: number) => void;
  setGoal: (v: number) => void;
  setHistory: (h: { date: string; total_ml: number }[]) => void;
}

export const useWaterStore = create<WaterState>((set) => ({
  dailyTotal: 0,
  goal: 3000,
  history: [],
  
  setDailyTotal: (v) => set({ dailyTotal: v }),
  addWater: (ml) => set((s) => ({ dailyTotal: s.dailyTotal + ml })),
  setGoal: (v) => set({ goal: v }),
  setHistory: (h) => set({ history: h }),
}));

interface SupplementState {
  dailyLogs: Record<string, boolean>;
  setTaken: (id: string, taken: boolean) => void;
  setDailyLogs: (logs: Record<string, boolean>) => void;
}

export const useSupplementStore = create<SupplementState>((set) => ({
  dailyLogs: {},
  setTaken: (id, taken) => set((s) => ({
    dailyLogs: { ...s.dailyLogs, [id]: taken },
  })),
  setDailyLogs: (logs) => set({ dailyLogs: logs }),
}));

interface BodyState {
  latestMetrics: {
    weight?: number; waist?: number; chest?: number; arms?: number;
  };
  history: any[];
  setLatestMetrics: (m: any) => void;
  setHistory: (h: any[]) => void;
}

export const useBodyStore = create<BodyState>((set) => ({
  latestMetrics: {},
  history: [],
  setLatestMetrics: (m) => set({ latestMetrics: m }),
  setHistory: (h) => set({ history: h }),
}));
