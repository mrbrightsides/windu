'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { getWeatherByCity, formatTemperature, type WeatherData, type WeatherApiError, isWeatherError, getWeatherIconUrl } from '@/lib/weatherApi';
import { calculateReminderInterval } from '@/lib/waterCalculator';

interface WeatherDisplayProps {
  city: string;
  onTemperatureUpdate: (temp: number) => void;
}

export function WeatherDisplay({ city, onTemperatureUpdate }: WeatherDisplayProps): JSX.Element {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeather = async (): Promise<void> => {
      try {
        setLoading(true);
        setError(null);
        const data = await getWeatherByCity(city);
        
        if (isWeatherError(data)) {
          setError(data.message);
        } else {
          setWeather(data);
          onTemperatureUpdate(data.main.temp);
        }
      } catch (err) {
        setError('Failed to fetch weather data');
        console.error('Weather fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
    
    // Refresh weather every 30 minutes
    const interval = setInterval(fetchWeather, 30 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, [city, onTemperatureUpdate]);

  if (loading) {
    return (
      <Card className="border-green-200 shadow-lg bg-gradient-to-br from-blue-50 to-cyan-50">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-8 w-32" />
            </div>
            <Skeleton className="h-16 w-16 rounded-full" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error || !weather) {
    return (
      <Card className="border-orange-200 shadow-lg bg-gradient-to-br from-orange-50 to-red-50">
        <CardContent className="pt-6">
          <div className="text-center text-orange-700">
            <p className="text-sm">⚠️ Tidak dapat mengambil data cuaca</p>
            <p className="text-xs mt-1">{error || 'Kesalahan tidak diketahui'}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const reminderInterval = calculateReminderInterval(weather.main.temp);

  return (
    <Card className="border-green-200 shadow-lg bg-gradient-to-br from-blue-50 to-cyan-50">
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm text-blue-700 font-medium">
              📍 {weather.name}, {weather.sys.country}
            </p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-blue-900">
                {formatTemperature(weather.main.temp)}
              </span>
              <span className="text-sm text-blue-600">
                Terasa seperti {formatTemperature(weather.main.feels_like)}
              </span>
            </div>
            <p className="text-sm text-blue-700 capitalize">
              {weather.weather[0].description}
            </p>
          </div>
          <div className="text-center">
            <img 
              src={getWeatherIconUrl(weather.weather[0].icon)} 
              alt={weather.weather[0].description}
              className="w-20 h-20"
            />
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-blue-200 grid grid-cols-2 gap-2 text-xs">
          <div className="text-center">
            <p className="text-blue-600">💨 Kelembaban</p>
            <p className="font-semibold text-blue-800">{weather.main.humidity}%</p>
          </div>
          <div className="text-center">
            <p className="text-blue-600">⏰ Pengingat</p>
            <p className="font-semibold text-blue-800">Setiap {reminderInterval} menit</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
