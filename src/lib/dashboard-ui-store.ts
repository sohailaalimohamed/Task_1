import { create } from "zustand";

type DashboardUiState = {
  compactRows: boolean;
  setCompactRows: (compactRows: boolean) => void;
};

export const useDashboardUiStore = create<DashboardUiState>((set) => ({
  compactRows: false,
  setCompactRows: (compactRows) => set({ compactRows }),
}));
