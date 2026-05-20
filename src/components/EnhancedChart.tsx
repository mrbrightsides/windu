'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend } from 'recharts';
import { formatToLiters } from '@/lib/waterCalculator';

interface EnhancedChartProps {
  weeklyData: Array<{ date: string; total: number }>;
  todayTotal: number;
  dailyGoal: number;
}

export function EnhancedChart({ weeklyData, todayTotal, dailyGoal }: EnhancedChartProps): JSX.Element {
  // Calculate statistics
  const average = weeklyData.length > 0
    ? weeklyData.reduce((sum, day) => sum + day.total, 0) / weeklyData.length
    : 0;

  const bestDay = weeklyData.reduce((max, day) => 
    day.total > max.total ? day : max
  , { date: '-', total: 0 });

  const worstDay = weeklyData.reduce((min, day) => 
    day.total > 0 && day.total < min.total ? day : min
  , { date: '-', total: Infinity });

  // Calculate goal achievement days
  const goalAchievedDays = weeklyData.filter((day) => day.total >= dailyGoal).length;
  const goalPercentage = weeklyData.length > 0 
    ? Math.round((goalAchievedDays / weeklyData.length) * 100) 
    : 0;

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: {
    active?: boolean;
    payload?: Array<{ value: number; payload: { date: string; total: number } }>;
  }): JSX.Element | null => {
    if (active && payload && payload.length > 0) {
      const data = payload[0].payload;
      const percentage = dailyGoal > 0 ? Math.round((data.total / dailyGoal) * 100) : 0;
      
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border-2 border-green-400">
          <p className="text-sm font-bold text-green-900">{data.date}</p>
          <p className="text-lg font-bold text-green-700 mt-1">
            {formatToLiters(data.total)}
          </p>
          <p className="text-xs text-green-600 mt-1">
            {percentage}% dari target ({formatToLiters(dailyGoal)})
          </p>
          {data.total >= dailyGoal && (
            <p className="text-xs text-green-700 mt-1 font-semibold">
              ✅ Target tercapai!
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  // Get color based on achievement
  const getBarColor = (value: number): string => {
    const percentage = (value / dailyGoal) * 100;
    if (percentage >= 100) return '#10b981'; // Green - achieved
    if (percentage >= 70) return '#fbbf24'; // Yellow - close
    if (percentage >= 40) return '#fb923c'; // Orange - halfway
    return '#f87171'; // Red - far from goal
  };

  return (
    <Card className="border-green-200 shadow-lg">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg text-green-800 flex items-center gap-2">
          <span>📊</span>
          Statistik Mingguan Enhanced
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Achievement Badge */}
        <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-300">
          <div>
            <p className="text-sm font-medium text-green-900">Pencapaian Target Mingguan</p>
            <p className="text-xs text-green-600 mt-1">
              {goalAchievedDays} dari {weeklyData.length} hari tercapai
            </p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-green-700">{goalPercentage}%</p>
            <p className="text-xs text-green-600">success rate</p>
          </div>
        </div>

        {/* Enhanced Chart */}
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart 
              data={weeklyData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#d1fae5" />
              <XAxis 
                dataKey="date" 
                tick={{ fill: '#166534', fontSize: 11, fontWeight: 600 }}
                stroke="#86efac"
              />
              <YAxis 
                tick={{ fill: '#166534', fontSize: 11 }}
                stroke="#86efac"
                tickFormatter={(value: number) => `${(value / 1000).toFixed(1)}L`}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(16, 185, 129, 0.1)' }} />
              <Legend 
                wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}
                formatter={(value: string) => {
                  if (value === 'total') return 'Konsumsi Harian';
                  return value;
                }}
              />
              <Bar 
                dataKey="total" 
                radius={[8, 8, 0, 0]}
                animationDuration={800}
                name="total"
              >
                {weeklyData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getBarColor(entry.total)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Color Legend */}
        <div className="flex justify-center gap-4 text-xs flex-wrap">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-green-500"></div>
            <span className="text-gray-700">≥100% target</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-yellow-500"></div>
            <span className="text-gray-700">70-99%</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-orange-500"></div>
            <span className="text-gray-700">40-69%</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-red-400"></div>
            <span className="text-gray-700">&lt;40%</span>
          </div>
        </div>

        {/* Enhanced Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-3 border-t border-green-200">
          <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
            <p className="text-xs text-blue-600 mb-1">📅 Hari Ini</p>
            <p className="text-lg font-bold text-blue-800">
              {formatToLiters(todayTotal)}
            </p>
            <p className="text-xs text-blue-600 mt-1">
              {dailyGoal > 0 ? Math.round((todayTotal / dailyGoal) * 100) : 0}% target
            </p>
          </div>
          
          <div className="text-center p-3 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg border border-emerald-200">
            <p className="text-xs text-emerald-600 mb-1">📊 Rata-rata</p>
            <p className="text-lg font-bold text-emerald-800">
              {formatToLiters(average)}
            </p>
            <p className="text-xs text-emerald-600 mt-1">per hari (7 hari)</p>
          </div>
          
          <div className="text-center p-3 bg-gradient-to-br from-green-50 to-lime-50 rounded-lg border border-green-300">
            <p className="text-xs text-green-600 mb-1">🏆 Terbaik</p>
            <p className="text-lg font-bold text-green-800">
              {formatToLiters(bestDay.total)}
            </p>
            <p className="text-xs text-green-600 mt-1">{bestDay.date}</p>
          </div>
          
          <div className="text-center p-3 bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg border border-orange-200">
            <p className="text-xs text-orange-600 mb-1">⚠️ Terendah</p>
            <p className="text-lg font-bold text-orange-800">
              {worstDay.total === Infinity ? '-' : formatToLiters(worstDay.total)}
            </p>
            <p className="text-xs text-orange-600 mt-1">
              {worstDay.date === '-' ? '-' : worstDay.date}
            </p>
          </div>
        </div>

        {/* Insights */}
        <div className="space-y-2">
          {goalPercentage >= 80 && (
            <div className="p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-300">
              <p className="text-sm font-semibold text-green-900">🎉 Luar Biasa!</p>
              <p className="text-xs text-green-700 mt-1">
                Anda mencapai target di {goalAchievedDays} hari minggu ini! Pertahankan konsistensi ini!
              </p>
            </div>
          )}
          
          {goalPercentage < 50 && goalPercentage > 0 && (
            <div className="p-3 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg border border-yellow-300">
              <p className="text-sm font-semibold text-yellow-900">💪 Ayo Semangat!</p>
              <p className="text-xs text-yellow-700 mt-1">
                Target minggu ini masih bisa lebih baik. Aktifkan reminder untuk membantu Anda tetap terhidrasi!
              </p>
            </div>
          )}

          {average < (dailyGoal * 0.7) && average > 0 && (
            <div className="p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-300">
              <p className="text-sm font-semibold text-blue-900">💡 Tips</p>
              <p className="text-xs text-blue-700 mt-1">
                Rata-rata mingguan Anda masih di bawah 70% target. Coba mulai hari dengan 2 gelas air dan set reminder custom!
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
