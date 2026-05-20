// Admin authentication and utilities for WINDU

const ADMIN_CREDENTIALS = {
  username: 'windu_admin',
  password: 'HydroAdmin2024!',
} as const;

const ADMIN_SESSION_KEY = 'windu_admin_session';

export interface AdminSession {
  username: string;
  loginTime: number;
  expiresAt: number;
}

/**
 * Verify admin credentials
 */
export const verifyAdminCredentials = (username: string, password: string): boolean => {
  return username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password;
};

/**
 * Create admin session
 */
export const createAdminSession = (): void => {
  if (typeof window !== 'undefined') {
    const session: AdminSession = {
      username: ADMIN_CREDENTIALS.username,
      loginTime: Date.now(),
      expiresAt: Date.now() + (24 * 60 * 60 * 1000), // 24 hours
    };
    localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
  }
};

/**
 * Get admin session
 */
export const getAdminSession = (): AdminSession | null => {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(ADMIN_SESSION_KEY);
    if (data) {
      const session: AdminSession = JSON.parse(data);
      // Check if session is still valid
      if (session.expiresAt > Date.now()) {
        return session;
      } else {
        // Session expired, remove it
        localStorage.removeItem(ADMIN_SESSION_KEY);
      }
    }
  }
  return null;
};

/**
 * Check if admin is logged in
 */
export const isAdminLoggedIn = (): boolean => {
  const session = getAdminSession();
  return session !== null;
};

/**
 * Logout admin
 */
export const logoutAdmin = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(ADMIN_SESSION_KEY);
  }
};

/**
 * Get aggregated user statistics
 * Note: This is a simplified version for MVP. In production, this should come from a backend database.
 */
export interface UserStats {
  totalUsers: number;
  totalWaterConsumed: number;
  averageDailyIntake: number;
  activeUsersToday: number;
  totalAchievementsUnlocked: number;
  averageStreak: number;
  topCities: { city: string; count: number }[];
}

/**
 * Get admin dashboard statistics
 * For MVP, this returns mock data. In production, this should aggregate real user data from backend.
 */
export const getAdminStats = (): UserStats => {
  // For MVP demo purposes, return mock aggregated data
  // In production, this would query a backend database
  return {
    totalUsers: 156,
    totalWaterConsumed: 234500, // in ml
    averageDailyIntake: 1850, // in ml
    activeUsersToday: 89,
    totalAchievementsUnlocked: 487,
    averageStreak: 12,
    topCities: [
      { city: 'Jakarta', count: 45 },
      { city: 'Surabaya', count: 32 },
      { city: 'Bandung', count: 28 },
      { city: 'Medan', count: 21 },
      { city: 'Semarang', count: 18 },
    ],
  };
};

/**
 * Get detailed user data
 * For MVP, this returns the current device's data
 */
export const getCurrentUserData = () => {
  if (typeof window === 'undefined') return null;
  
  const profile = localStorage.getItem('windu_user_profile');
  const intakes = localStorage.getItem('windu_water_intake');
  const achievements = localStorage.getItem('windu_achievements');
  const streak = localStorage.getItem('windu_streak');
  
  return {
    profile: profile ? JSON.parse(profile) : null,
    intakes: intakes ? JSON.parse(intakes) : [],
    achievements: achievements ? JSON.parse(achievements) : [],
    streak: streak ? JSON.parse(streak) : { current: 0, longest: 0 },
  };
};
