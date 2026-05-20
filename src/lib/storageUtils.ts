// Local storage utilities for WINDU app

import type { UserProfile, WaterIntake } from './waterCalculator';

const STORAGE_KEYS = {
  USER_PROFILE: 'windu_user_profile',
  WATER_INTAKE: 'windu_water_intake',
  LAST_REMINDER: 'windu_last_reminder',
  CITY: 'windu_city',
  USER_NAME: 'windu_user_name',
  FIRST_SETUP: 'windu_first_setup',
} as const;

/**
 * Save user profile to localStorage
 */
export const saveUserProfile = (profile: UserProfile): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
  }
};

/**
 * Get user profile from localStorage
 */
export const getUserProfile = (): UserProfile | null => {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
    return data ? JSON.parse(data) : null;
  }
  return null;
};

/**
 * Save water intake log
 */
export const saveWaterIntake = (intake: WaterIntake): void => {
  if (typeof window !== 'undefined') {
    const intakes = getWaterIntakes();
    intakes.push(intake);
    localStorage.setItem(STORAGE_KEYS.WATER_INTAKE, JSON.stringify(intakes));
  }
};

/**
 * Get all water intake logs
 */
export const getWaterIntakes = (): WaterIntake[] => {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(STORAGE_KEYS.WATER_INTAKE);
    return data ? JSON.parse(data) : [];
  }
  return [];
};

/**
 * Get today's water intake logs
 */
export const getTodayWaterIntakes = (): WaterIntake[] => {
  const intakes = getWaterIntakes();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayTimestamp = today.getTime();
  
  return intakes.filter((intake: WaterIntake) => intake.timestamp >= todayTimestamp);
};

/**
 * Get total water intake for today
 */
export const getTodayTotalIntake = (): number => {
  const todayIntakes = getTodayWaterIntakes();
  return todayIntakes.reduce((total: number, intake: WaterIntake) => total + intake.amount, 0);
};

/**
 * Get water intake by date range (last 7 days)
 */
export const getWeeklyIntakes = (): { date: string; total: number }[] => {
  const intakes = getWaterIntakes();
  const today = new Date();
  const weekData: { date: string; total: number }[] = [];
  
  // Generate last 7 days
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    date.setHours(0, 0, 0, 0);
    
    const nextDay = new Date(date);
    nextDay.setDate(nextDay.getDate() + 1);
    
    const dayIntakes = intakes.filter((intake: WaterIntake) => 
      intake.timestamp >= date.getTime() && intake.timestamp < nextDay.getTime()
    );
    
    const total = dayIntakes.reduce((sum: number, intake: WaterIntake) => sum + intake.amount, 0);
    
    weekData.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      total,
    });
  }
  
  return weekData;
};

/**
 * Clear all water intake logs
 */
export const clearWaterIntakes = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEYS.WATER_INTAKE);
  }
};

/**
 * Save last reminder timestamp
 */
export const saveLastReminder = (timestamp: number): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.LAST_REMINDER, timestamp.toString());
  }
};

/**
 * Get last reminder timestamp
 */
export const getLastReminder = (): number | null => {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(STORAGE_KEYS.LAST_REMINDER);
    return data ? parseInt(data) : null;
  }
  return null;
};

/**
 * Save user's city preference
 */
export const saveCity = (city: string): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.CITY, city);
  }
};

/**
 * Get user's city preference
 */
export const getCity = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(STORAGE_KEYS.CITY);
  }
  return null;
};

/**
 * Save first setup timestamp
 */
export const saveFirstSetup = (): void => {
  if (typeof window !== 'undefined') {
    const existing = localStorage.getItem(STORAGE_KEYS.FIRST_SETUP);
    if (!existing) {
      localStorage.setItem(STORAGE_KEYS.FIRST_SETUP, Date.now().toString());
    }
  }
};

/**
 * Get first setup timestamp
 */
export const getFirstSetup = (): number | null => {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(STORAGE_KEYS.FIRST_SETUP);
    return data ? parseInt(data) : null;
  }
  return null;
};

/**
 * Get days since first setup
 */
export const getDaysSinceFirstSetup = (): number => {
  const firstSetup = getFirstSetup();
  if (!firstSetup) return 0;
  const now = Date.now();
  const diffMs = now - firstSetup;
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
};

/**
 * Save user's name
 */
export const saveUserName = (name: string): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.USER_NAME, name);
  }
};

/**
 * Get user's name
 */
export const getUserName = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(STORAGE_KEYS.USER_NAME);
  }
  return null;
};
