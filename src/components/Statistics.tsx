'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { formatToLiters } from '@/lib/waterCalculator';

interface StatisticsProps {
  weeklyData: Array<{ date: string; total: number }>;
  todayTotal: number;
}

export function Statistics({ weeklyData, todayTotal }: StatisticsProps): JSX.Element {
  // Calculate average
  const average = weeklyData.length > 0
    ? weeklyData.reduce((sum, day) => sum + day.total, 0) / weeklyData.length
    : 0;

  // Find best day
  const bestDay = weeklyData.reduce((max, day) => 
    day.total > max.total ? day : max
  , { date: '-', total: 0 });

  return (
    <Card className="border-green-200 shadow-lg">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg text-green-800 flex items-center gap-2">
          <span>📊</span>
          Statistik Mingguan
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Chart */}
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#86efac" />
              <XAxis 
                dataKey="date" 
                tick={{ fill: '#166534', fontSize: 10 }}
                stroke="#86efac"
              />
              <YAxis 
                tick={{ fill: '#166534', fontSize: 10 }}
                stroke="#86efac"
              />
              <Tooltip 
                formatter={(value: number) => formatToLiters(value)}
                contentStyle={{ 
                  backgroundColor: '#f0fdf4', 
                  border: '1px solid #86efac',
                  borderRadius: '8px'
                }}
              />
              <Bar 
                dataKey="total" 
                fill="url(#colorGradient)" 
                radius={[8, 8, 0, 0]}
              />
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#059669" stopOpacity={0.8} />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 pt-3 border-t border-green-200">
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <p className="text-xs text-green-600 mb-1">Hari Ini</p>
            <p className="text-lg font-bold text-green-800">
              {formatToLiters(todayTotal)}
            </p>
          </div>
          <div className="text-center p-3 bg-emerald-50 rounded-lg">
            <p className="text-xs text-emerald-600 mb-1">Rata-rata 7 Hari</p>
            <p className="text-lg font-bold text-emerald-800">
              {formatToLiters(average)}
            </p>
          </div>
          <div className="text-center p-3 bg-teal-50 rounded-lg">
            <p className="text-xs text-teal-600 mb-1">Hari Terbaik</p>
            <p className="text-lg font-bold text-teal-800">
              {formatToLiters(bestDay.total)}
            </p>
            <p className="text-xs text-teal-600">{bestDay.date}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
