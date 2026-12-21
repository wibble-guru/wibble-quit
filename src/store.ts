import { create } from 'zustand';
import { step, start, type Action, type Run } from './engine';
type Store = { run: Run; act: (action: Action) => void; reset: () => void };
export const useGame = create<Store>((set, get) => ({
  run: start,
  act(action) {
    const previous = get().run;
    const run = step(previous, action);
    if (previous === run) return;
    set({ run });
  },
  reset: () => set({ run: start }),
}));
