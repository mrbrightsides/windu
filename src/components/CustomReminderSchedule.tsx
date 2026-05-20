'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface ReminderTime {
  id: string;
  time: string;
  enabled: boolean;
}

const STORAGE_KEY = 'windu_custom_reminders';

export function CustomReminderSchedule(): JSX.Element {
  const [reminders, setReminders] = useState<ReminderTime[]>([]);
  const [newTime, setNewTime] = useState<string>('');
  const [useCustomSchedule, setUseCustomSchedule] = useState<boolean>(false);

  // Load saved reminders
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved) as { reminders: ReminderTime[]; enabled: boolean };
        setReminders(data.reminders);
        setUseCustomSchedule(data.enabled);
      } else {
        // Default schedule
        const defaultReminders: ReminderTime[] = [
          { id: '1', time: '07:00', enabled: true },
          { id: '2', time: '10:00', enabled: true },
          { id: '3', time: '12:00', enabled: true },
          { id: '4', time: '15:00', enabled: true },
          { id: '5', time: '18:00', enabled: true },
          { id: '6', time: '21:00', enabled: true },
        ];
        setReminders(defaultReminders);
        saveReminders(defaultReminders, false);
      }
    }
  }, []);

  const saveReminders = (newReminders: ReminderTime[], enabled: boolean): void => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        reminders: newReminders,
        enabled: enabled
      }));
    }
  };

  const addReminder = (): void => {
    if (!newTime) {
      toast.error('Mohon pilih waktu!');
      return;
    }

    // Check if time already exists
    if (reminders.some((r: ReminderTime) => r.time === newTime)) {
      toast.error('Waktu ini sudah ada!');
      return;
    }

    const newReminder: ReminderTime = {
      id: Date.now().toString(),
      time: newTime,
      enabled: true,
    };

    const updatedReminders = [...reminders, newReminder].sort((a, b) => 
      a.time.localeCompare(b.time)
    );

    setReminders(updatedReminders);
    saveReminders(updatedReminders, useCustomSchedule);
    setNewTime('');
    toast.success(`✅ Reminder ditambahkan untuk jam ${newTime}`);
  };

  const removeReminder = (id: string): void => {
    const updatedReminders = reminders.filter((r: ReminderTime) => r.id !== id);
    setReminders(updatedReminders);
    saveReminders(updatedReminders, useCustomSchedule);
    toast.success('Reminder dihapus!');
  };

  const toggleReminder = (id: string): void => {
    const updatedReminders = reminders.map((r: ReminderTime) =>
      r.id === id ? { ...r, enabled: !r.enabled } : r
    );
    setReminders(updatedReminders);
    saveReminders(updatedReminders, useCustomSchedule);
  };

  const toggleCustomSchedule = (): void => {
    const newState = !useCustomSchedule;
    setUseCustomSchedule(newState);
    saveReminders(reminders, newState);
    
    if (newState) {
      toast.success('✅ Jadwal custom diaktifkan!');
    } else {
      toast.info('Kembali ke pengingat otomatis berdasarkan suhu');
    }
  };

  return (
    <Card className="border-green-200 shadow-lg">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg text-green-800 flex items-center gap-2">
          <span>⏰</span>
          Jadwal Pengingat Custom
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Toggle Custom Schedule */}
        <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
          <div>
            <p className="text-sm font-medium text-green-900">Gunakan Jadwal Custom</p>
            <p className="text-xs text-green-600 mt-1">
              {useCustomSchedule 
                ? 'Pengingat sesuai jadwal yang Anda atur' 
                : 'Pengingat otomatis berdasarkan suhu'}
            </p>
          </div>
          <Button
            onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
              e.preventDefault();
              toggleCustomSchedule();
            }}
            variant={useCustomSchedule ? "default" : "outline"}
            size="sm"
            className={useCustomSchedule 
              ? "bg-green-600 hover:bg-green-700" 
              : "border-green-300 text-green-700"}
          >
            {useCustomSchedule ? 'Aktif' : 'Nonaktif'}
          </Button>
        </div>

        {/* Add New Reminder */}
        <div className="space-y-2">
          <Label htmlFor="new-time" className="text-sm text-green-800">
            Tambah Waktu Pengingat
          </Label>
          <div className="flex gap-2">
            <Input
              id="new-time"
              type="time"
              value={newTime}
              onChange={(e) => setNewTime(e.target.value)}
              className="flex-1 border-green-300"
            />
            <Button
              onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                e.preventDefault();
                addReminder();
              }}
              className="bg-green-600 hover:bg-green-700"
            >
              ➕ Tambah
            </Button>
          </div>
        </div>

        {/* Reminder List */}
        <div className="space-y-2">
          <Label className="text-sm text-green-800">Daftar Pengingat</Label>
          {reminders.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">
              Belum ada reminder. Tambahkan waktu reminder di atas!
            </p>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {reminders.map((reminder: ReminderTime) => (
                <div
                  key={reminder.id}
                  className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
                    reminder.enabled
                      ? 'bg-green-50 border-green-300'
                      : 'bg-gray-50 border-gray-300 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">⏰</span>
                    <div>
                      <p className="font-medium text-green-900">
                        {reminder.time}
                      </p>
                      <Badge
                        variant={reminder.enabled ? "default" : "secondary"}
                        className={`text-xs ${
                          reminder.enabled
                            ? 'bg-green-600'
                            : 'bg-gray-400'
                        }`}
                      >
                        {reminder.enabled ? 'Aktif' : 'Nonaktif'}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                        e.preventDefault();
                        toggleReminder(reminder.id);
                      }}
                      variant="outline"
                      size="sm"
                      className="border-green-300 text-green-700"
                    >
                      {reminder.enabled ? '👁️' : '🚫'}
                    </Button>
                    <Button
                      onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                        e.preventDefault();
                        removeReminder(reminder.id);
                      }}
                      variant="outline"
                      size="sm"
                      className="border-red-300 text-red-700 hover:bg-red-50"
                    >
                      🗑️
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-xs text-blue-800">
            💡 <span className="font-semibold">Tips:</span> Mode custom akan menggantikan pengingat otomatis berdasarkan suhu. 
            Atur waktu-waktu yang sesuai dengan rutinitas harian Anda untuk hasil terbaik!
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
