import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type State = {
  count: number;
  increment: () => void;
  decrement: () => void;
};

export const useCountStore = create(
  persist<State>(
    (set) => ({
      // state
      count: 0,
      // actions
      increment: () => set((state) => ({ count: state.count + 1 })),
      decrement: () => set((state) => ({ count: state.count - 1 })),
    }),
    { name: 'post-storage' } // name for the persisted store
  )
);
