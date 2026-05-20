// Night mode utilities for WINDU app

const NIGHT_MODE_STORAGE_KEY = 'windu_night_mode_enabled';
const NIGHT_MODE_START_HOUR = 22; // 10 PM
const NIGHT_MODE_END_HOUR = 6; // 6 AM

export interface NightModeSettings {
  enabled: boolean;
  startHour: number;
  endHour: number;
}

/**
 * Check if current time is within night mode hours
 */
export const isNightMode = (): boolean => {
  const enabled = getNightModeEnabled();
  if (!enabled) return false;

  const now = new Date();
  const currentHour = now.getHours();

  // Night mode spans midnight (e.g., 22:00 - 06:00)
  if (NIGHT_MODE_START_HOUR > NIGHT_MODE_END_HOUR) {
    return currentHour >= NIGHT_MODE_START_HOUR || currentHour < NIGHT_MODE_END_HOUR;
  }

  // Normal case (e.g., 01:00 - 05:00)
  return currentHour >= NIGHT_MODE_START_HOUR && currentHour < NIGHT_MODE_END_HOUR;
};

/**
 * Get night mode enabled status
 */
export const getNightModeEnabled = (): boolean => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem(NIGHT_MODE_STORAGE_KEY);
    return saved === 'true';
  }
  return false;
};

/**
 * Set night mode enabled status
 */
export const setNightModeEnabled = (enabled: boolean): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(NIGHT_MODE_STORAGE_KEY, enabled.toString());
  }
};

/**
 * Get night mode settings
 */
export const getNightModeSettings = (): NightModeSettings => {
  return {
    enabled: getNightModeEnabled(),
    startHour: NIGHT_MODE_START_HOUR,
    endHour: NIGHT_MODE_END_HOUR,
  };
};

/**
 * Format hour for display
 */
export const formatHour = (hour: number): string => {
  const period = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
  return `${displayHour}:00 ${period}`;
};

/**
 * Get time until night mode starts or ends
 */
export const getTimeUntilNightModeChange = (): { hours: number; minutes: number; isStarting: boolean } => {
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();

  let targetHour: number;
  let isStarting: boolean;

  if (isNightMode()) {
    // Night mode is active, calculate time until it ends
    targetHour = NIGHT_MODE_END_HOUR;
    isStarting = false;
  } else {
    // Night mode is not active, calculate time until it starts
    targetHour = NIGHT_MODE_START_HOUR;
    isStarting = true;
  }

  let hourDiff = targetHour - currentHour;
  let minuteDiff = -currentMinute;

  if (hourDiff < 0) {
    hourDiff += 24;
  }

  if (minuteDiff < 0) {
    minuteDiff += 60;
    hourDiff -= 1;
  }

  if (hourDiff < 0) {
    hourDiff += 24;
  }

  return {
    hours: hourDiff,
    minutes: minuteDiff,
    isStarting,
  };
};
