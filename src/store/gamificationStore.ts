import { create } from 'zustand';

export type Badge = {
  id: string;
  name: string;
  description: string;
  emoji: string;
  unlocked: boolean;
};

type GamificationState = {
  points: number;
  level: number;
  streakDays: number;
  badges: Badge[];
  award: (points: number) => void;
  incrementStreak: () => void;
};

export const useGamificationStore = create<GamificationState>((set) => ({
  points: 1240,
  level: 4,
  streakDays: 17,
  badges: [
    { id: 'first_save', name: 'First save', description: 'Save your first cent', emoji: '🥇', unlocked: true },
    { id: 'week_streak', name: 'Week warrior', description: 'Save 7 days in a row', emoji: '🔥', unlocked: true },
    { id: 'round_up_100', name: 'Round-up 100', description: '100 round-ups', emoji: '🎯', unlocked: true },
    { id: 'payday_hero', name: 'Payday hero', description: 'Auto-save 3 salaries', emoji: '💼', unlocked: false },
    { id: 'baby_steps', name: 'Baby steps', description: 'Start a baby savings rule', emoji: '👶', unlocked: false },
    { id: 'level_10', name: 'Level 10', description: 'Reach level 10', emoji: '🏆', unlocked: false },
  ],
  award: (points) =>
    set((s) => {
      const next = s.points + points;
      return { points: next, level: 1 + Math.floor(next / 500) };
    }),
  incrementStreak: () => set((s) => ({ streakDays: s.streakDays + 1 })),
}));
