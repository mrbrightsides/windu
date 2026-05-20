// Achievement system for WINDU app

import type { WaterIntake } from './waterCalculator';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  emoji: string;
  unlocked: boolean;
  unlockedAt?: number;
  progress?: number;
  target?: number;
}

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastDrinkDate: string;
}

const STORAGE_KEYS = {
  ACHIEVEMENTS: 'windu_achievements',
  STREAK: 'windu_streak',
} as const;

// Achievement definitions
const ACHIEVEMENT_DEFINITIONS: Omit<Achievement, 'unlocked' | 'unlockedAt'>[] = [
  {
    id: 'first_drop',
    title: 'Tetes Pertama',
    description: 'Catat asupan air pertama Anda',
    emoji: '💧',
  },
  {
    id: 'daily_goal',
    title: 'Juara Harian',
    description: 'Capai target harian Anda',
    emoji: '🎯',
  },
  {
    id: 'week_warrior',
    title: 'Pejuang Mingguan',
    description: 'Capai target harian selama 7 hari berturut-turut',
    emoji: '⚔️',
    progress: 0,
    target: 7,
  },
  {
    id: 'hydration_hero',
    title: 'Pahlawan Hidrasi',
    description: 'Minum 3 liter dalam satu hari',
    emoji: '🦸',
  },
  {
    id: 'early_bird',
    title: 'Burung Pagi',
    description: 'Catat minum air sebelum jam 8 pagi',
    emoji: '🌅',
  },
  {
    id: 'night_owl',
    title: 'Burung Hantu Malam',
    description: 'Tetap terhidrasi setelah jam 10 malam',
    emoji: '🦉',
  },
  {
    id: 'consistency_king',
    title: 'Raja Konsistensi',
    description: 'Catat air setiap hari selama 30 hari',
    emoji: '👑',
    progress: 0,
    target: 30,
  },
  {
    id: 'hot_day_hero',
    title: 'Pahlawan Hari Panas',
    description: 'Tetap terhidrasi saat suhu di atas 35°C',
    emoji: '🔥',
  },
  {
    id: 'winter_warrior',
    title: 'Pejuang Musim Dingin',
    description: 'Tetap terhidrasi saat suhu di bawah 10°C',
    emoji: '❄️',
  },
  {
    id: 'millennium',
    title: 'Milenium',
    description: 'Catat 1000ml dalam sekali minum',
    emoji: '🏆',
  },
  {
    id: 'dedicated',
    title: 'Berdedikasi',
    description: 'Gunakan WINDU selama 100 hari',
    emoji: '💪',
    progress: 0,
    target: 100,
  },
  {
    id: 'perfectionist',
    title: 'Perfeksionis',
    description: 'Tepat 100% dari target Anda',
    emoji: '💯',
  },
];

/**
 * Initialize achievements
 */
export const initializeAchievements = (): Achievement[] => {
  const saved = getAchievements();
  if (saved.length > 0) return saved;

  const achievements: Achievement[] = ACHIEVEMENT_DEFINITIONS.map((def) => ({
    ...def,
    unlocked: false,
  }));

  saveAchievements(achievements);
  return achievements;
};

/**
 * Save achievements to localStorage
 */
export const saveAchievements = (achievements: Achievement[]): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(achievements));
  }
};

/**
 * Get achievements from localStorage
 */
export const getAchievements = (): Achievement[] => {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(STORAGE_KEYS.ACHIEVEMENTS);
    return data ? JSON.parse(data) : [];
  }
  return [];
};

/**
 * Unlock an achievement
 */
export const unlockAchievement = (achievementId: string): Achievement | null => {
  const achievements = getAchievements();
  const achievement = achievements.find((a) => a.id === achievementId);

  if (achievement && !achievement.unlocked) {
    achievement.unlocked = true;
    achievement.unlockedAt = Date.now();
    saveAchievements(achievements);
    return achievement;
  }

  return null;
};

/**
 * Update achievement progress
 */
export const updateAchievementProgress = (achievementId: string, progress: number): void => {
  const achievements = getAchievements();
  const achievement = achievements.find((a) => a.id === achievementId);

  if (achievement && achievement.target) {
    achievement.progress = progress;
    if (progress >= achievement.target && !achievement.unlocked) {
      achievement.unlocked = true;
      achievement.unlockedAt = Date.now();
    }
    saveAchievements(achievements);
  }
};

/**
 * Get streak data
 */
export const getStreakData = (): StreakData => {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(STORAGE_KEYS.STREAK);
    return data ? JSON.parse(data) : { currentStreak: 0, longestStreak: 0, lastDrinkDate: '' };
  }
  return { currentStreak: 0, longestStreak: 0, lastDrinkDate: '' };
};

/**
 * Save streak data
 */
export const saveStreakData = (streak: StreakData): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.STREAK, JSON.stringify(streak));
  }
};

/**
 * Update streak
 */
export const updateStreak = (todayTotal: number, dailyGoal: number): StreakData => {
  const streak = getStreakData();
  const today = new Date().toDateString();

  // Check if user met goal today
  const metGoal = todayTotal >= dailyGoal;

  if (metGoal) {
    if (streak.lastDrinkDate === today) {
      // Already updated today
      return streak;
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toDateString();

    if (streak.lastDrinkDate === yesterdayStr || streak.currentStreak === 0) {
      // Continue streak
      streak.currentStreak += 1;
      streak.longestStreak = Math.max(streak.longestStreak, streak.currentStreak);
    } else {
      // Streak broken, start new
      streak.currentStreak = 1;
    }

    streak.lastDrinkDate = today;
    saveStreakData(streak);
  }

  return streak;
};

/**
 * Check and unlock achievements based on current state
 */
export const checkAchievements = (
  intakes: WaterIntake[],
  todayTotal: number,
  dailyGoal: number,
  currentTemp: number
): Achievement[] => {
  const newlyUnlocked: Achievement[] = [];

  // First Drop
  if (intakes.length >= 1) {
    const unlocked = unlockAchievement('first_drop');
    if (unlocked) newlyUnlocked.push(unlocked);
  }

  // Daily Goal
  if (todayTotal >= dailyGoal) {
    const unlocked = unlockAchievement('daily_goal');
    if (unlocked) newlyUnlocked.push(unlocked);
  }

  // Hydration Hero (3L in a day)
  if (todayTotal >= 3000) {
    const unlocked = unlockAchievement('hydration_hero');
    if (unlocked) newlyUnlocked.push(unlocked);
  }

  // Early Bird
  const todayIntakes = intakes.filter((intake) => {
    const date = new Date(intake.timestamp);
    return date.toDateString() === new Date().toDateString();
  });

  const hasEarlyIntake = todayIntakes.some((intake) => {
    const hour = new Date(intake.timestamp).getHours();
    return hour < 8;
  });
  if (hasEarlyIntake) {
    const unlocked = unlockAchievement('early_bird');
    if (unlocked) newlyUnlocked.push(unlocked);
  }

  // Night Owl
  const hasLateIntake = todayIntakes.some((intake) => {
    const hour = new Date(intake.timestamp).getHours();
    return hour >= 22;
  });
  if (hasLateIntake) {
    const unlocked = unlockAchievement('night_owl');
    if (unlocked) newlyUnlocked.push(unlocked);
  }

  // Hot Day Hero
  if (currentTemp > 35 && todayTotal >= dailyGoal) {
    const unlocked = unlockAchievement('hot_day_hero');
    if (unlocked) newlyUnlocked.push(unlocked);
  }

  // Winter Warrior
  if (currentTemp < 10 && todayTotal >= dailyGoal) {
    const unlocked = unlockAchievement('winter_warrior');
    if (unlocked) newlyUnlocked.push(unlocked);
  }

  // Millennium (1000ml in single intake)
  const hasMillennium = intakes.some((intake) => intake.amount >= 1000);
  if (hasMillennium) {
    const unlocked = unlockAchievement('millennium');
    if (unlocked) newlyUnlocked.push(unlocked);
  }

  // Perfectionist (exactly 100%)
  const percentage = Math.round((todayTotal / dailyGoal) * 100);
  if (percentage === 100) {
    const unlocked = unlockAchievement('perfectionist');
    if (unlocked) newlyUnlocked.push(unlocked);
  }

  // Update streak-based achievements
  const streak = getStreakData();
  updateAchievementProgress('week_warrior', streak.currentStreak);
  updateAchievementProgress('consistency_king', streak.currentStreak);

  // Dedicated (count unique days)
  const uniqueDays = new Set(
    intakes.map((intake) => new Date(intake.timestamp).toDateString())
  ).size;
  updateAchievementProgress('dedicated', uniqueDays);

  return newlyUnlocked;
};
