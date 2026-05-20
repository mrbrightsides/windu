'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import type { Achievement, StreakData } from '@/lib/achievementsUtils';

interface AchievementsDisplayProps {
  achievements: Achievement[];
  streak: StreakData;
}

export function AchievementsDisplay({ achievements, streak }: AchievementsDisplayProps): JSX.Element {
  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const totalCount = achievements.length;
  const completionPercentage = Math.round((unlockedCount / totalCount) * 100);

  const unlockedAchievements = achievements.filter((a) => a.unlocked);
  const lockedAchievements = achievements.filter((a) => !a.unlocked);

  return (
    <Card className="border-green-200 shadow-lg">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg text-green-800 flex items-center gap-2">
          <span>🏆</span>
          Pencapaian & Streak
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Streak Display */}
        <div className="bg-gradient-to-r from-orange-100 to-yellow-100 p-4 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🔥</span>
              <div>
                <div className="text-2xl font-bold text-orange-700">{streak.currentStreak} Hari</div>
                <div className="text-xs text-orange-600">Streak Saat Ini</div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-yellow-700">{streak.longestStreak}</div>
              <div className="text-xs text-yellow-600">Terpanjang</div>
            </div>
          </div>
          <p className="text-xs text-orange-700">
            {streak.currentStreak > 0
              ? `Pertahankan! Anda telah mencapai target ${streak.currentStreak} hari berturut-turut! 🎯`
              : 'Mulai streak Anda dengan mencapai target harian! 💪'}
          </p>
        </div>

        {/* Overall Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-green-700 font-semibold">Progres Keseluruhan</span>
            <span className="text-green-600">
              {unlockedCount}/{totalCount} terbuka
            </span>
          </div>
          <Progress value={completionPercentage} className="h-3 bg-green-100" />
          <p className="text-xs text-center text-green-600">{completionPercentage}% Selesai</p>
        </div>

        {/* Unlocked Achievements */}
        {unlockedAchievements.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-green-800 flex items-center gap-2">
              <span>✅</span>
              Terbuka ({unlockedAchievements.length})
            </h4>
            <div className="space-y-2">
              {unlockedAchievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="flex items-start gap-3 p-3 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-300 rounded-lg hover:shadow-md transition-all"
                >
                  <span className="text-3xl">{achievement.emoji}</span>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-semibold text-green-800">{achievement.title}</div>
                        <div className="text-xs text-green-600">{achievement.description}</div>
                      </div>
                      <Badge className="bg-green-600 text-white text-xs">Terbuka</Badge>
                    </div>
                    {achievement.unlockedAt && (
                      <div className="text-xs text-gray-500 mt-1">
                        Dibuka: {new Date(achievement.unlockedAt).toLocaleDateString('id-ID')}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Locked Achievements */}
        {lockedAchievements.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <span>🔒</span>
              Terkunci ({lockedAchievements.length})
            </h4>
            <div className="space-y-2">
              {lockedAchievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="flex items-start gap-3 p-3 bg-gray-50 border border-gray-200 rounded-lg opacity-70 hover:opacity-100 transition-all"
                >
                  <span className="text-3xl grayscale">{achievement.emoji}</span>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-semibold text-gray-700">{achievement.title}</div>
                        <div className="text-xs text-gray-600">{achievement.description}</div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        Terkunci
                      </Badge>
                    </div>
                    {achievement.target && achievement.progress !== undefined && (
                      <div className="mt-2 space-y-1">
                        <Progress
                          value={(achievement.progress / achievement.target) * 100}
                          className="h-2 bg-gray-200"
                        />
                        <div className="text-xs text-gray-600">
                          Progres: {achievement.progress}/{achievement.target}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
