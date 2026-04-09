import { create } from 'zustand';

export type RoomStore = {
  view: 'full' | 'grid';
  isTranscriptOpen: boolean;
  setView: (view: 'full' | 'grid') => void;
  toggleTranscript: () => void;
};

export const useRoomStore = create<RoomStore>(set => ({
  view: 'full',
  isTranscriptOpen: false,
  setView: view => set({ view }),
  toggleTranscript: () =>
    set(state => ({ isTranscriptOpen: !state.isTranscriptOpen })),
}));
