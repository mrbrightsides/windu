'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import type { UserProfile, ActivityLevel } from '@/lib/waterCalculator';
import { calculateBaseWaterGoal } from '@/lib/waterCalculator';
import { 
  requestNotificationPermission, 
  areNotificationsSupported, 
  isNotificationGranted 
} from '@/lib/notificationUtils';
import { 
  getNightModeEnabled,
  setNightModeEnabled,
  getNightModeSettings,
  formatHour,
  isNightMode
} from '@/lib/nightModeUtils';

interface SettingsPanelProps {
  profile: UserProfile;
  city: string;
  onSwitchUser: () => void;
  onReset: () => void;
  onEnableNotifications: () => void;
}

const activityLabelMap: Record<string, string> = {
  sedentary: 'Tidak Aktif',
  light: 'Aktivitas Ringan',
  moderate: 'Aktivitas Sedang',
  active: 'Aktif',
  very_active: 'Sangat Aktif',
};

export function SettingsPanel({ profile, city, onSwitchUser, onReset, onEnableNotifications }: SettingsPanelProps): JSX.Element {
  const [nightModeEnabled, setNightModeEnabledState] = useState<boolean>(false);
  const [isCurrentlyNightMode, setIsCurrentlyNightMode] = useState<boolean>(false);

  useEffect(() => {
    setNightModeEnabledState(getNightModeEnabled());
    setIsCurrentlyNightMode(isNightMode());
  }, []);

  const handleEnableNotifications = async (): Promise<void> => {
    const permission = await requestNotificationPermission();
    if (permission === 'granted') {
      onEnableNotifications();
    } else {
      alert('Izin notifikasi ditolak. Silakan aktifkan di pengaturan browser Anda.');
    }
  };

  const handleNightModeToggle = (checked: boolean): void => {
    setNightModeEnabled(checked);
    setNightModeEnabledState(checked);
    setIsCurrentlyNightMode(isNightMode());
  };

  const nightModeSettings = getNightModeSettings();

  return (
    <Card className="border-green-200 shadow-lg">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg text-green-800 flex items-center gap-2">
          <span>⚙️</span>
          Pengaturan & Profil
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Profile Info */}
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-green-700">Lokasi:</span>
            <span className="font-semibold text-green-800">📍 {city}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-green-700">Usia:</span>
            <span className="font-semibold text-green-800">{profile.age} tahun</span>
          </div>
          <div className="flex justify-between">
            <span className="text-green-700">Berat Badan:</span>
            <span className="font-semibold text-green-800">{profile.weight} kg</span>
          </div>
          <div className="flex justify-between">
            <span className="text-green-700">Aktivitas:</span>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              {activityLabelMap[profile.activityLevel] || profile.activityLevel}
            </Badge>
          </div>
        </div>

        {/* Water Goal Calculation Breakdown */}
        <div className="pt-3 border-t border-green-200 space-y-2">
          <div className="text-sm text-green-700 font-semibold mb-2">
            📊 Perhitungan Target Air Harian
          </div>
          <div className="bg-green-50 border border-green-200 p-3 rounded-lg space-y-2 text-xs">
            {/* Formula explanation based on age */}
            <div className="text-green-800 font-medium">
              {profile.age >= 60 && (
                <div>📌 Formula: <span className="text-green-900 font-semibold">25 mL/kg</span> (Usia 60+ tahun)</div>
              )}
              {profile.age < 18 && (
                <div>📌 Formula: <span className="text-green-900 font-semibold">35 mL/kg</span> (Usia &lt;18 tahun)</div>
              )}
              {profile.age >= 18 && profile.age < 60 && (
                <div>📌 Formula: <span className="text-green-900 font-semibold">30-35 mL/kg</span> (rata-rata 32 mL/kg)</div>
              )}
            </div>
            
            {/* Calculation breakdown */}
            <div className="space-y-1 text-gray-700">
              {(() => {
                let baseMultiplier = 32;
                if (profile.age >= 60) baseMultiplier = 25;
                else if (profile.age < 18) baseMultiplier = 35;
                
                const baseAmount = profile.weight * baseMultiplier;
                
                const activityAdjustments: Record<ActivityLevel, number> = {
                  sedentary: 0,
                  light: 250,
                  moderate: 500,
                  active: 750,
                  very_active: 1000,
                };
                
                const activityBonus = activityAdjustments[profile.activityLevel];
                const totalBase = baseAmount + activityBonus;
                
                return (
                  <>
                    <div className="flex justify-between">
                      <span>• Kebutuhan dasar:</span>
                      <span className="font-semibold">{profile.weight} kg × {baseMultiplier} mL = {baseAmount} mL</span>
                    </div>
                    {activityBonus > 0 && (
                      <div className="flex justify-between">
                        <span>• Bonus aktivitas:</span>
                        <span className="font-semibold">+ {activityBonus} mL</span>
                      </div>
                    )}
                    <div className="flex justify-between pt-1 border-t border-green-300">
                      <span className="font-semibold text-green-800">Total target dasar:</span>
                      <span className="font-bold text-green-900">{totalBase} mL ({(totalBase/1000).toFixed(2)} L)</span>
                    </div>
                    <div className="text-[10px] text-gray-600 mt-2 italic">
                      💡 Target akan disesuaikan otomatis berdasarkan suhu cuaca harian
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        </div>

        {/* Night Mode */}
        <div className="pt-3 border-t border-green-200 space-y-3">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="night-mode" className="text-sm text-green-700 font-semibold">
                🌙 Mode Malam (Jam Senyap)
              </Label>
              <p className="text-xs text-gray-600">
                {formatHour(nightModeSettings.startHour)} - {formatHour(nightModeSettings.endHour)}
              </p>
            </div>
            <Switch
              id="night-mode"
              checked={nightModeEnabled}
              onCheckedChange={handleNightModeToggle}
            />
          </div>
          {nightModeEnabled && isCurrentlyNightMode && (
            <div className="bg-indigo-50 border border-indigo-200 p-2 rounded text-xs text-indigo-700">
              🌛 Mode malam sedang aktif. Pengingat dijeda.
            </div>
          )}
          {nightModeEnabled && !isCurrentlyNightMode && (
            <div className="bg-blue-50 border border-blue-200 p-2 rounded text-xs text-blue-700">
              ☀️ Mode malam akan aktif pada pukul {formatHour(nightModeSettings.startHour)}
            </div>
          )}
        </div>

        {/* Notifications */}
        {areNotificationsSupported() && (
          <div className="pt-3 border-t border-green-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-green-700">Notifikasi:</span>
              <Badge 
                variant={isNotificationGranted() ? 'default' : 'secondary'}
                className={isNotificationGranted() ? 'bg-green-600' : 'bg-gray-400'}
              >
                {isNotificationGranted() ? '✓ Aktif' : '✗ Nonaktif'}
              </Badge>
            </div>
            {!isNotificationGranted() && (
              <Button 
                onClick={handleEnableNotifications}
                variant="outline"
                size="sm"
                className="w-full border-green-300 text-green-700 hover:bg-green-50"
              >
                Aktifkan Notifikasi
              </Button>
            )}
          </div>
        )}

        {/* Switch User & Reset Buttons */}
        <div className="pt-3 border-t border-green-200 space-y-2">
          <Button
            onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
              e.preventDefault();
              onSwitchUser();
            }}
            variant="outline"
            size="sm"
            className="w-full border-blue-300 text-blue-700 hover:bg-blue-50"
          >
            👥 Ganti User / Input Data Baru
          </Button>
          <Button
            onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
              e.preventDefault();
              onReset();
            }}
            variant="outline"
            size="sm"
            className="w-full border-red-300 text-red-700 hover:bg-red-50"
          >
            🗑️ Reset Profil & Data
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
