// Data export utilities for WINDU app

import type { UserProfile, WaterIntake } from './waterCalculator';
import type { Achievement, StreakData } from './achievementsUtils';

export interface ExportData {
  exportDate: string;
  profile: UserProfile;
  waterIntakes: WaterIntake[];
  achievements: Achievement[];
  streak: StreakData;
}

/**
 * Export data as JSON
 */
export const exportToJSON = (data: ExportData): void => {
  const jsonString = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `windu-export-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Export data as CSV
 */
export const exportToCSV = (waterIntakes: WaterIntake[]): void => {
  const headers = ['Tanggal', 'Waktu', 'Jumlah (ml)', 'Suhu (°C)'];
  const rows = waterIntakes.map((intake) => {
    const date = new Date(intake.timestamp);
    return [
      date.toLocaleDateString(),
      date.toLocaleTimeString(),
      intake.amount.toString(),
      intake.temperature.toString(),
    ];
  });

  const csvContent = [
    headers.join(','),
    ...rows.map((row) => row.join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `windu-water-intake-${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Generate shareable text for social media
 */
export const generateShareText = (
  todayTotal: number,
  dailyGoal: number,
  streak: StreakData,
  achievements: Achievement[]
): string => {
  const percentage = Math.round((todayTotal / dailyGoal) * 100);
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return `💧 Statistik WINDU Saya 💧\n\n` +
    `✅ Hari Ini: ${(todayTotal / 1000).toFixed(1)}L (${percentage}% dari target)\n` +
    `🔥 Streak Saat Ini: ${streak.currentStreak} hari\n` +
    `🏆 Pencapaian: ${unlockedCount}/${achievements.length}\n\n` +
    `Tetap terhidrasi dengan WINDU! 🌱\n` +
    `#WINDU #TetapTerhidrasi #HidupSehat`;
};

/**
 * Share via Web Share API
 */
export const shareProgress = async (
  todayTotal: number,
  dailyGoal: number,
  streak: StreakData,
  achievements: Achievement[]
): Promise<void> => {
  const text = generateShareText(todayTotal, dailyGoal, streak, achievements);

  if (navigator.share) {
    try {
      await navigator.share({
        title: 'Statistik Hidrasi WINDU Saya',
        text,
      });
    } catch (error) {
      if ((error as Error).name !== 'AbortError') {
        console.error('Error sharing:', error);
        throw error;
      }
    }
  } else {
    // Fallback: Copy to clipboard
    await navigator.clipboard.writeText(text);
    throw new Error('Berbagi tidak didukung. Teks disalin ke clipboard!');
  }
};
