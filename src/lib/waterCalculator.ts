// Water intake calculation utilities

export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';

export interface UserProfile {
  age: number;
  weight: number;
  activityLevel: ActivityLevel;
}

export interface WaterIntake {
  id: string;
  amount: number; // in ml
  timestamp: number;
  temperature: number;
}

export interface DailyGoal {
  baseGoal: number; // in ml
  temperatureAdjusted: number; // in ml
  totalGoal: number; // in ml
}

/**
 * Calculate base daily water goal based on weight, age, and activity level
 * Formula berdasarkan standar medis:
 * - Dewasa sehat (18-60 tahun): 30-35 mL/kg (rata-rata 32 mL/kg)
 * - Orang tua (60+ tahun): 25 mL/kg
 * - Remaja (< 18 tahun): 35 mL/kg (lebih aktif)
 * 
 * Contoh: Berat 60 kg
 * - Dewasa: 60 × 32 = 1920 mL (1.9 L)
 * - Range: 60 × 30 = 1800 mL hingga 60 × 35 = 2100 mL
 */
export const calculateBaseWaterGoal = (profile: UserProfile): number => {
  let baseMultiplier = 32; // Default untuk dewasa sehat (mL/kg)
  
  // Adjustment berdasarkan usia
  if (profile.age >= 60) {
    // Orang tua atau dengan kondisi medis: 25 mL/kg
    baseMultiplier = 25;
  } else if (profile.age < 18) {
    // Remaja lebih aktif: 35 mL/kg
    baseMultiplier = 35;
  }
  // Dewasa 18-60: tetap 32 mL/kg (middle dari 30-35 mL range)
  
  const baseAmount = profile.weight * baseMultiplier;
  
  // Activity level adjustments (in ml)
  // Menambah kebutuhan cairan berdasarkan tingkat aktivitas
  const activityAdjustments: Record<ActivityLevel, number> = {
    sedentary: 0,        // Tidak aktif
    light: 250,          // Ringan: +250ml
    moderate: 500,       // Sedang: +500ml
    active: 750,         // Aktif: +750ml
    very_active: 1000,   // Sangat aktif: +1000ml
  };
  
  return baseAmount + activityAdjustments[profile.activityLevel];
};

/**
 * Adjust water goal based on temperature
 * Higher temperature = more water needed
 */
export const adjustGoalForTemperature = (baseGoal: number, temperature: number): number => {
  if (temperature >= 30) {
    return baseGoal + 500; // +500ml for hot weather
  } else if (temperature >= 25) {
    return baseGoal + 250; // +250ml for warm weather
  } else if (temperature < 15) {
    return baseGoal - 250; // -250ml for cold weather (but minimum base goal)
  }
  return baseGoal;
};

/**
 * Calculate complete daily goal with all adjustments
 */
export const calculateDailyGoal = (profile: UserProfile, temperature: number): DailyGoal => {
  const baseGoal = calculateBaseWaterGoal(profile);
  const temperatureAdjusted = adjustGoalForTemperature(baseGoal, temperature);
  
  return {
    baseGoal,
    temperatureAdjusted: temperatureAdjusted - baseGoal,
    totalGoal: temperatureAdjusted,
  };
};

/**
 * Calculate next reminder time based on temperature
 * Hotter = more frequent reminders
 */
export const calculateReminderInterval = (temperature: number): number => {
  // Base interval: 2 hours (120 minutes)
  const baseInterval = 120;
  
  if (temperature >= 35) {
    return baseInterval - 60; // Every 1 hour in extreme heat
  } else if (temperature >= 30) {
    return baseInterval - 30; // Every 1.5 hours in hot weather
  } else if (temperature >= 25) {
    return baseInterval; // Every 2 hours in warm weather
  } else if (temperature >= 20) {
    return baseInterval + 30; // Every 2.5 hours in mild weather
  } else {
    return baseInterval + 60; // Every 3 hours in cold weather
  }
};

/**
 * Get dehydration level based on percentage of goal completed
 */
export type DehydrationLevel = 'severe' | 'moderate' | 'mild' | 'optimal' | 'over';

export interface DehydrationStatus {
  level: DehydrationLevel;
  color: string;
  message: string;
  emoji: string;
}

export const getDehydrationStatus = (currentIntake: number, goal: number): DehydrationStatus => {
  const percentage = (currentIntake / goal) * 100;
  
  if (percentage < 30) {
    return {
      level: 'severe',
      color: 'text-red-600',
      message: 'Sangat dehidrasi! Minum air sekarang!',
      emoji: '🚨',
    };
  } else if (percentage < 50) {
    return {
      level: 'moderate',
      color: 'text-orange-600',
      message: 'Cukup dehidrasi. Terus minum!',
      emoji: '⚠️',
    };
  } else if (percentage < 80) {
    return {
      level: 'mild',
      color: 'text-yellow-600',
      message: 'Bagus! Pertahankan!',
      emoji: '💪',
    };
  } else if (percentage <= 110) {
    return {
      level: 'optimal',
      color: 'text-green-600',
      message: 'Sempurna terhidrasi! Kerja bagus!',
      emoji: '✨',
    };
  } else {
    return {
      level: 'over',
      color: 'text-blue-600',
      message: 'Terhidrasi baik! Mungkin perlambat sedikit.',
      emoji: '💧',
    };
  }
};

/**
 * Format ml to liters
 */
export const formatToLiters = (ml: number): string => {
  return `${(ml / 1000).toFixed(2)}L`;
};

/**
 * Get progress percentage
 */
export const getProgressPercentage = (current: number, goal: number): number => {
  return Math.min(Math.round((current / goal) * 100), 100);
};
