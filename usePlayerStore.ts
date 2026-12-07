import { create } from "zustand";

export interface Track {
  id: string;
  title: string;
  artist: string;
  album?: string;
  audioUrl: string;
  coverUrl?: string;
}

interface PlayerState {
  queue: Track[];
  currentIndex: number;
  isPlaying: boolean;
  volume: number;
  shuffle: boolean;
  repeat: "off" | "all" | "one";
  setQueue: (tracks: Track[], startIndex?: number) => void;
  togglePlay: () => void;
  setIsPlaying: (playing: boolean) => void;
  next: () => void;
  prev: () => void;
  setVolume: (vol: number) => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  queue: [],
  currentIndex: 0,
  isPlaying: false,
  volume: 1,
  shuffle: false,
  repeat: "off",

  setQueue: (tracks, startIndex = 0) =>
    set({ queue: tracks, currentIndex: startIndex, isPlaying: true }),

  togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),
  setIsPlaying: (playing) => set({ isPlaying: playing }),

  next: () => {
    const { queue, currentIndex, shuffle, repeat } = get();
    if (queue.length === 0) return;
    if (shuffle) {
      set({ currentIndex: Math.floor(Math.random() * queue.length), isPlaying: true });
      return;
    }
    if (currentIndex + 1 < queue.length) {
      set({ currentIndex: currentIndex + 1, isPlaying: true });
    } else if (repeat === "all") {
      set({ currentIndex: 0, isPlaying: true });
    } else {
      set({ isPlaying: false });
    }
  },

  prev: () => {
    const { queue, currentIndex } = get();
    if (queue.length === 0) return;
    set({ currentIndex: currentIndex > 0 ? currentIndex - 1 : queue.length - 1, isPlaying: true });
  },

  setVolume: (volume) => set({ volume }),
  toggleShuffle: () => set((s) => ({ shuffle: !s.shuffle })),
  cycleRepeat: () =>
    set((s) => ({
      repeat: s.repeat === "off" ? "all" : s.repeat === "all" ? "one" : "off",
    })),
}));

export const selectCurrentTrack = (state: PlayerState) =>
  state.queue[state.currentIndex] ?? null;

