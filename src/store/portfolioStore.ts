import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';

export interface Portfolio {
  id: string;
  name: string;
  address: string;
  phone: string;
  school: string;
  gpa: number;
  skills: string;
  reason: string;
  major: string;
  university: string;
  images: string[];
}

interface PortfolioState {
  portfolios: Portfolio[];
  addPortfolio: (newPortfolio: Omit<Portfolio, 'id'>) => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  portfolios: [],
  addPortfolio: (newPortfolio) =>
    set((state) => {
      const id = uuidv4();
      const fullPortfolio = { ...newPortfolio, id };
      return { portfolios: [...state.portfolios, fullPortfolio] };
    }),
}));