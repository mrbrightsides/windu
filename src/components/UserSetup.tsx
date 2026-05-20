'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { UserProfile, ActivityLevel } from '@/lib/waterCalculator';

interface UserSetupProps {
  onComplete: (profile: UserProfile, city: string, name: string) => void;
  initialProfile?: UserProfile;
  initialCity?: string;
  initialName?: string;
}

export function UserSetup({ onComplete, initialProfile, initialCity, initialName }: UserSetupProps): JSX.Element {
  const [name, setName] = useState<string>(initialName || '');
  const [age, setAge] = useState<string>(initialProfile?.age.toString() || '');
  const [weight, setWeight] = useState<string>(initialProfile?.weight.toString() || '');
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>(initialProfile?.activityLevel || 'moderate');
  const [city, setCity] = useState<string>(initialCity || '');

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    
    if (!name.trim()) {
      alert('Mohon masukkan nama Anda');
      return;
    }
    
    const ageNum = parseInt(age);
    const weightNum = parseFloat(weight);
    
    if (isNaN(ageNum) || isNaN(weightNum) || ageNum < 1 || weightNum < 1) {
      alert('Mohon masukkan usia dan berat badan yang valid');
      return;
    }
    
    if (!city.trim()) {
      alert('Mohon masukkan nama kota Anda');
      return;
    }
    
    const profile: UserProfile = {
      age: ageNum,
      weight: weightNum,
      activityLevel,
    };
    
    onComplete(profile, city.trim(), name.trim());
  };

  return (
    <div className="min-h-screen flex items-start justify-center p-4 pt-8 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 overflow-y-auto">
      <Card className="w-full max-w-md shadow-xl border-green-200 max-h-[90vh] flex flex-col">
        <CardHeader className="text-center space-y-2 flex-shrink-0">
          <div className="text-6xl mb-2">💧</div>
          <CardTitle className="text-3xl font-bold text-green-800">Welcome to WINDU-CS</CardTitle>
          <CardDescription className="text-base text-green-700">
            Water Intake Notification & Daily Utility - Calculation System
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-y-auto flex-1">
          <form onSubmit={handleSubmit} className="space-y-4 pb-12">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-green-800">Nama Anda</Label>
              <Input
                id="name"
                type="text"
                placeholder="e.g., Budi, Sarah"
                value={name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                className="border-green-300 focus:border-green-500"
                required
              />
              <p className="text-xs text-green-600">Nama untuk personalisasi pengalaman Anda</p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="city" className="text-green-800">Kota Anda</Label>
              <Input
                id="city"
                type="text"
                placeholder="e.g., Jakarta, Singapore"
                value={city}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCity(e.target.value)}
                className="border-green-300 focus:border-green-500"
                required
              />
              <p className="text-xs text-green-600">Kami akan gunakan ini untuk mendapatkan data suhu</p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="age" className="text-green-800">Usia (tahun)</Label>
              <Input
                id="age"
                type="number"
                placeholder="e.g., 25"
                value={age}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAge(e.target.value)}
                className="border-green-300 focus:border-green-500"
                min="1"
                max="120"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="weight" className="text-green-800">Berat Badan (kg)</Label>
              <Input
                id="weight"
                type="number"
                placeholder="e.g., 70"
                value={weight}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setWeight(e.target.value)}
                className="border-green-300 focus:border-green-500"
                min="1"
                step="0.1"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="activity" className="text-green-800">Tingkat Aktivitas</Label>
              <Select value={activityLevel} onValueChange={(value: string) => setActivityLevel(value as ActivityLevel)}>
                <SelectTrigger className="border-green-300 focus:border-green-500">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sedentary">Tidak Aktif (Kerja kantor, tidak olahraga)</SelectItem>
                  <SelectItem value="light">Ringan (Olahraga 1-2 hari/minggu)</SelectItem>
                  <SelectItem value="moderate">Sedang (Olahraga 3-5 hari/minggu)</SelectItem>
                  <SelectItem value="active">Aktif (Olahraga 6-7 hari/minggu)</SelectItem>
                  <SelectItem value="very_active">Sangat Aktif (Level atlet)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-6 text-lg"
            >
              Mulai Tracking 💧
            </Button>
          </form>

          {/* Admin Login Link */}
          <div className="mt-6 pt-4 pb-24 border-t border-green-200 text-center">
            <Button
              onClick={() => window.location.href = '/admin'}
              variant="ghost"
              size="sm"
              className="text-xs text-gray-500 hover:text-emerald-700 hover:bg-emerald-50"
            >
              🔐 Admin Login
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
