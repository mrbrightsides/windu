'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { formatToLiters, getProgressPercentage, getDehydrationStatus } from '@/lib/waterCalculator';
import type { DailyGoal } from '@/lib/waterCalculator';

interface ProgressDisplayProps {
  currentIntake: number;
  goal: DailyGoal;
}

export function ProgressDisplay({ currentIntake, goal }: ProgressDisplayProps): JSX.Element {
  const percentage = getProgressPercentage(currentIntake, goal.totalGoal);
  const status = getDehydrationStatus(currentIntake, goal.totalGoal);
  
  return (
    <Card className="border-green-200 shadow-lg bg-gradient-to-br from-white to-green-50">
      <CardContent className="pt-6 space-y-4">
        {/* Status Message */}
        <div className="text-center space-y-2">
          <div className="text-5xl">{status.emoji}</div>
          <p className={`text-lg font-semibold ${status.color}`}>
            {status.message}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-green-700">
            <span>Progres</span>
            <span className="font-semibold">{percentage}%</span>
          </div>
          <Progress 
            value={percentage} 
            className="h-4 bg-green-100"
          />
        </div>

        {/* Water Amount */}
        <div className="flex justify-between items-center py-4 border-t border-green-200">
          <div className="text-center flex-1">
            <div className="text-3xl font-bold text-green-800">
              {formatToLiters(currentIntake)}
            </div>
            <p className="text-sm text-green-600">Saat Ini</p>
          </div>
          <div className="text-2xl text-green-400">→</div>
          <div className="text-center flex-1">
            <div className="text-3xl font-bold text-emerald-800">
              {formatToLiters(goal.totalGoal)}
            </div>
            <p className="text-sm text-emerald-600">Target</p>
          </div>
        </div>

        {/* Goal Breakdown */}
        <div className="space-y-1 text-xs text-green-700 bg-green-50 p-3 rounded-lg">
          <div className="flex justify-between">
            <span>Target dasar (berat + aktivitas):</span>
            <span className="font-semibold">{formatToLiters(goal.baseGoal)}</span>
          </div>
          {goal.temperatureAdjusted !== 0 && (
            <div className="flex justify-between">
              <span>Penyesuaian suhu:</span>
              <span className="font-semibold">
                {goal.temperatureAdjusted > 0 ? '+' : ''}
                {formatToLiters(Math.abs(goal.temperatureAdjusted))}
              </span>
            </div>
          )}
          <div className="flex justify-between border-t border-green-200 pt-1 mt-1">
            <span>Total target harian:</span>
            <span className="font-bold">{formatToLiters(goal.totalGoal)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
