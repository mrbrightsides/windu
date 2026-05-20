'use client'
import { useState, useEffect, useCallback } from 'react';
import { SplashScreen } from '@/components/SplashScreen';
import { UserSetup } from '@/components/UserSetup';
import { WeatherDisplay } from '@/components/WeatherDisplay';
import { ProgressDisplay } from '@/components/ProgressDisplay';
import { WaterLogger } from '@/components/WaterLogger';
import { Statistics } from '@/components/Statistics';
import { EnhancedChart } from '@/components/EnhancedChart';
import { EducationHub } from '@/components/EducationHub';
import { CustomReminderSchedule } from '@/components/CustomReminderSchedule';
import { BeverageTypeLogger } from '@/components/BeverageTypeLogger';
import Confetti from 'react-confetti';
import { SettingsPanel } from '@/components/SettingsPanel';
import { DehydrationInfographic } from '@/components/DehydrationInfographic';
import { AchievementsDisplay } from '@/components/AchievementsDisplay';
import { ExportPanel } from '@/components/ExportPanel';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { UserProfile, WaterIntake, DailyGoal } from '@/lib/waterCalculator';
import { calculateDailyGoal, calculateReminderInterval, formatToLiters } from '@/lib/waterCalculator';
import { 
  saveUserProfile, 
  getUserProfile, 
  saveWaterIntake, 
  getTodayTotalIntake,
  getWeeklyIntakes,
  clearWaterIntakes,
  saveCity,
  getCity,
  saveUserName,
  getUserName,
  saveLastReminder,
  getLastReminder,
  getWaterIntakes,
  saveFirstSetup,
  getDaysSinceFirstSetup
} from '@/lib/storageUtils';
import { 
  initializeAchievements, 
  getAchievements, 
  checkAchievements,
  updateStreak,
  getStreakData,
  type Achievement,
  type StreakData
} from '@/lib/achievementsUtils';
import { isNightMode } from '@/lib/nightModeUtils';
import type { ExportData } from '@/lib/exportUtils';
import { getProgressPercentage } from '@/lib/waterCalculator';
import { showWaterReminder, requestNotificationPermission } from '@/lib/notificationUtils';
import { toast } from 'sonner';
import { sdk } from "@farcaster/miniapp-sdk";
import { useAddMiniApp } from "@/hooks/useAddMiniApp";
import { useQuickAuth } from "@/hooks/useQuickAuth";
import { useIsInFarcaster } from "@/hooks/useIsInFarcaster";

export default function WinduApp(): JSX.Element {
    const { addMiniApp } = useAddMiniApp();
    const isInFarcaster = useIsInFarcaster()
    useQuickAuth(isInFarcaster)
    const [showSplash, setShowSplash] = useState<boolean>(true);
    useEffect(() => {
      const tryAddMiniApp = async () => {
        try {
          await addMiniApp()
        } catch (error) {
          console.error('Failed to add mini app:', error)
        }

      }

    

      tryAddMiniApp()
    }, [addMiniApp])
    useEffect(() => {
      const initializeFarcaster = async () => {
        try {
          await new Promise(resolve => setTimeout(resolve, 100))
          
          if (document.readyState !== 'complete') {
            await new Promise<void>(resolve => {
              if (document.readyState === 'complete') {
                resolve()
              } else {
                window.addEventListener('load', () => resolve(), { once: true })
              }

            })
          }

    

          await sdk.actions.ready()
          console.log('Farcaster SDK initialized successfully - app fully loaded')
        } catch (error) {
          console.error('Failed to initialize Farcaster SDK:', error)
          
          setTimeout(async () => {
            try {
              await sdk.actions.ready()
              console.log('Farcaster SDK initialized on retry')
            } catch (retryError) {
              console.error('Farcaster SDK retry failed:', retryError)
            }

          }, 1000)
        }

      }

    

      initializeFarcaster()
    }, [])
  const [isSetupComplete, setIsSetupComplete] = useState<boolean>(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [city, setCity] = useState<string>('');
  const [userName, setUserName] = useState<string>('');
  const [currentTemp, setCurrentTemp] = useState<number>(25);
  const [dailyGoal, setDailyGoal] = useState<DailyGoal>({
    baseGoal: 2000,
    temperatureAdjusted: 0,
    totalGoal: 2000,
  });
  const [todayTotal, setTodayTotal] = useState<number>(0);
  const [weeklyData, setWeeklyData] = useState<Array<{ date: string; total: number }>>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [streak, setStreak] = useState<StreakData>({ currentStreak: 0, longestStreak: 0, lastDrinkDate: '' });
  const [showConfetti, setShowConfetti] = useState<boolean>(false);
  const [windowSize, setWindowSize] = useState<{ width: number; height: number }>({ width: 0, height: 0 });

  // Handle window resize for confetti
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
      const handleResize = (): void => {
        setWindowSize({ width: window.innerWidth, height: window.innerHeight });
      };
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  // Load saved data on mount
  useEffect(() => {
    const savedProfile = getUserProfile();
    const savedCity = getCity();
    const savedName = getUserName();
    
    if (savedProfile && savedCity && savedName) {
      setProfile(savedProfile);
      setCity(savedCity);
      setUserName(savedName);
      setIsSetupComplete(true);
      updateTodayTotal();
      updateWeeklyData();
      
      // Initialize achievements
      const loadedAchievements = initializeAchievements();
      setAchievements(loadedAchievements);
      
      // Load streak
      const loadedStreak = getStreakData();
      setStreak(loadedStreak);
    }
  }, []);

  // Update daily goal when profile or temperature changes
  useEffect(() => {
    if (profile) {
      const goal = calculateDailyGoal(profile, currentTemp);
      setDailyGoal(goal);
    }
  }, [profile, currentTemp]);

  // Setup reminder interval
  useEffect(() => {
    if (!isSetupComplete || !profile) return;

    const checkReminder = (): void => {
      // Skip reminders during night mode
      if (isNightMode()) {
        return;
      }

      const now = Date.now();
      const lastReminder = getLastReminder();
      const interval = calculateReminderInterval(currentTemp) * 60 * 1000; // Convert to ms

      if (!lastReminder || (now - lastReminder) >= interval) {
        showWaterReminder(
          '💧 WINDU-CS Reminder',
          `Waktunya minum air! Suhu saat ini ${currentTemp}°C.`
        );
        saveLastReminder(now);
        toast.info('💧 Waktunya minum air!', {
          description: `Tetap terhidrasi! Suhu saat ini: ${currentTemp}°C`,
        });
      }
    };

    // Check immediately
    checkReminder();

    // Check every minute
    const intervalId = setInterval(checkReminder, 60 * 1000);

    return () => clearInterval(intervalId);
  }, [isSetupComplete, profile, currentTemp]);

  const updateTodayTotal = (): void => {
    setTodayTotal(getTodayTotalIntake());
  };

  const updateWeeklyData = (): void => {
    setWeeklyData(getWeeklyIntakes());
  };

  const handleSetupComplete = (newProfile: UserProfile, newCity: string, newName: string): void => {
    saveUserProfile(newProfile);
    saveCity(newCity);
    saveUserName(newName);
    saveFirstSetup();
    setProfile(newProfile);
    setCity(newCity);
    setUserName(newName);
    setIsSetupComplete(true);
    updateTodayTotal();
    updateWeeklyData();
    
    // Initialize achievements
    const newAchievements = initializeAchievements();
    setAchievements(newAchievements);
    
    // Initialize streak
    const newStreak = getStreakData();
    setStreak(newStreak);
    
    // Request notification permission
    requestNotificationPermission();
    
    toast.success(`Hai, ${newName}! 👋`, {
      description: 'Selamat datang di WINDU-CS! Yuk mulai minum air dan tetap terhidrasi! 💧',
    });
  };

  const handleLogWater = (amount: number, beverageType: string = 'Air Putih', hydrationFactor: number = 1.0): void => {
    const intake: WaterIntake = {
      id: Date.now().toString(),
      amount,
      timestamp: Date.now(),
      temperature: currentTemp,
    };
    
    saveWaterIntake(intake);
    const newTotal = getTodayTotalIntake();
    setTodayTotal(newTotal);
    updateWeeklyData();
    
    // Check for achievements
    const allIntakes = getWaterIntakes();
    const newlyUnlocked = checkAchievements(allIntakes, newTotal, dailyGoal.totalGoal, currentTemp);
    
    // Update streak
    const updatedStreak = updateStreak(newTotal, dailyGoal.totalGoal);
    setStreak(updatedStreak);
    
    // Refresh achievements
    const updatedAchievements = getAchievements();
    setAchievements(updatedAchievements);
    
    // Check if goal achieved for confetti
    if (newTotal >= dailyGoal.totalGoal && (newTotal - amount) < dailyGoal.totalGoal) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
      toast.success(`🎉 Target Harian Tercapai!`, {
        description: `Luar biasa! Kamu telah mencapai ${formatToLiters(dailyGoal.totalGoal)}!`,
      });
    } else {
      const message = beverageType === 'Air Putih' 
        ? `Tercatat ${amount}ml air! 💧`
        : `Tercatat ${amount}ml ${beverageType}! ${hydrationFactor < 1.0 ? `(~${Math.round(amount * hydrationFactor)}ml efek hidrasi)` : ''}`;
      
      toast.success(message, {
        description: `Pertahankan kerja bagusmu!`,
      });
    }
    
    // Show achievement unlocked toasts
    newlyUnlocked.forEach((achievement) => {
      setTimeout(() => {
        toast.success(`🏆 Pencapaian Terbuka!`, {
          description: `${achievement.emoji} ${achievement.title}`,
        });
      }, 500);
    });
  };

  const handleSwitchUser = (): void => {
    if (confirm('Ganti user? Data saat ini akan tersimpan dan Anda bisa input data untuk keluarga/teman.')) {
      setIsSetupComplete(false);
      setProfile(null);
      setCity('');
      setUserName('');
      
      toast.info('Silakan input data pengguna baru', {
        description: 'Data sebelumnya tetap tersimpan! 💾',
      });
    }
  };

  const handleReset = (): void => {
    if (confirm('Apakah Anda yakin ingin mereset semua data? Ini tidak dapat dibatalkan.')) {
      localStorage.clear();
      clearWaterIntakes();
      setIsSetupComplete(false);
      setProfile(null);
      setCity('');
      setUserName('');
      setTodayTotal(0);
      setWeeklyData([]);
      
      toast.info('Reset data selesai', {
        description: 'Mulai dari awal!',
      });
    }
  };

  const handleTemperatureUpdate = useCallback((temp: number): void => {
    setCurrentTemp(temp);
  }, []);

  const handleEnableNotifications = (): void => {
    toast.success('Notifikasi diaktifkan!', {
      description: 'Anda akan menerima pengingat minum air.',
    });
  };

  // Show splash screen on first load
  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  if (!isSetupComplete || !profile) {
    return <UserSetup onComplete={handleSetupComplete} initialProfile={profile || undefined} initialCity={city} initialName={userName} />;
  }

  // Generate personalized greeting based on time of day
  const getGreeting = (): string => {
    const hour = new Date().getHours();
    if (hour < 11) return 'Selamat pagi';
    if (hour < 15) return 'Selamat siang';
    if (hour < 19) return 'Selamat sore';
    return 'Selamat malam';
  };

  const getMotivationalMessage = (): string => {
    const percentage = getProgressPercentage(todayTotal, dailyGoal.totalGoal);
    if (percentage === 0) return 'Yuk mulai hari dengan segelas air! 💧';
    if (percentage < 30) return 'Tetap semangat, jangan lupa minum ya! 🌟';
    if (percentage < 70) return 'Hebat! Kamu sudah di jalur yang tepat! 🎯';
    if (percentage < 100) return 'Sedikit lagi mencapai target! Ayo! 💪';
    return 'Luar biasa! Target tercapai! 🎉';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 pb-8">
      {/* Confetti Celebration */}
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={300}
          gravity={0.3}
        />
      )}
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-6 px-4 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <span>💧</span>
            WINDU-CS
          </h1>
          <p className="text-green-100 text-sm mt-1">Water Intake Notification & Daily Utility - Calculation System</p>
          <div className="mt-3 pt-3 border-t border-green-400/30">
            <p className="text-lg font-semibold">{getGreeting()}, {userName}! 👋</p>
            <p className="text-green-100 text-sm mt-1">{getMotivationalMessage()}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-4">
        {/* Weather */}
        <WeatherDisplay city={city} onTemperatureUpdate={handleTemperatureUpdate} />

        {/* Progress */}
        <ProgressDisplay currentIntake={todayTotal} goal={dailyGoal} />

        {/* Water Logger */}
        <WaterLogger onLog={handleLogWater} />

        {/* Detailed Infographic */}
        <DehydrationInfographic 
          percentage={getProgressPercentage(todayTotal, dailyGoal.totalGoal)}
          currentIntake={todayTotal}
          goal={dailyGoal.totalGoal}
        />

        {/* Tabs for Statistics, Achievements, Export, and Settings */}
        <Tabs defaultValue="stats" className="w-full">
          {/* Mobile: Horizontal scrollable with icon only | Desktop: Full text */}
          <div className="relative -mx-4 px-4 md:mx-0 md:px-0">
            <TabsList className="flex md:grid w-full md:grid-cols-6 bg-green-100 overflow-x-auto md:overflow-x-visible gap-1 md:gap-0 p-1 scrollbar-hide">
              <TabsTrigger 
                value="stats" 
                className="data-[state=active]:bg-green-600 data-[state=active]:text-white flex-shrink-0 md:flex-shrink px-3 md:px-4"
              >
                <span className="text-xl md:text-base">📊</span>
                <span className="hidden md:inline ml-1 text-[10px] md:text-xs">Stats</span>
              </TabsTrigger>
              <TabsTrigger 
                value="beverage" 
                className="data-[state=active]:bg-blue-600 data-[state=active]:text-white flex-shrink-0 md:flex-shrink px-3 md:px-4"
              >
                <span className="text-xl md:text-base">🥤</span>
                <span className="hidden md:inline ml-1 text-[10px] md:text-xs">Jenis</span>
              </TabsTrigger>
              <TabsTrigger 
                value="education" 
                className="data-[state=active]:bg-purple-600 data-[state=active]:text-white flex-shrink-0 md:flex-shrink px-3 md:px-4"
              >
                <span className="text-xl md:text-base">🎓</span>
                <span className="hidden md:inline ml-1 text-[10px] md:text-xs">Edukasi</span>
              </TabsTrigger>
              <TabsTrigger 
                value="reminders" 
                className="data-[state=active]:bg-orange-600 data-[state=active]:text-white flex-shrink-0 md:flex-shrink px-3 md:px-4"
              >
                <span className="text-xl md:text-base">⏰</span>
                <span className="hidden md:inline ml-1 text-[10px] md:text-xs">Alarm</span>
              </TabsTrigger>
              <TabsTrigger 
                value="achievements" 
                className="data-[state=active]:bg-yellow-600 data-[state=active]:text-white flex-shrink-0 md:flex-shrink px-3 md:px-4"
              >
                <span className="text-xl md:text-base">🏆</span>
                <span className="hidden md:inline ml-1 text-[10px] md:text-xs">Badges</span>
              </TabsTrigger>
              <TabsTrigger 
                value="settings" 
                className="data-[state=active]:bg-gray-600 data-[state=active]:text-white flex-shrink-0 md:flex-shrink px-3 md:px-4"
              >
                <span className="text-xl md:text-base">⚙️</span>
                <span className="hidden md:inline ml-1 text-[10px] md:text-xs">Setelan</span>
              </TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="stats" className="mt-4 space-y-4">
            <EnhancedChart weeklyData={weeklyData} todayTotal={todayTotal} dailyGoal={dailyGoal.totalGoal} />
            <Statistics weeklyData={weeklyData} todayTotal={todayTotal} />
          </TabsContent>
          <TabsContent value="beverage" className="mt-4">
            <BeverageTypeLogger onLog={handleLogWater} />
          </TabsContent>
          <TabsContent value="education" className="mt-4">
            <EducationHub />
          </TabsContent>
          <TabsContent value="reminders" className="mt-4">
            <CustomReminderSchedule />
          </TabsContent>
          <TabsContent value="export" className="mt-4">
            <ExportPanel 
              exportData={{
                exportDate: new Date().toISOString(),
                profile: profile,
                waterIntakes: getWaterIntakes(),
                achievements: achievements,
                streak: streak,
              }}
              todayTotal={todayTotal}
              dailyGoal={dailyGoal.totalGoal}
              streak={streak}
              achievements={achievements}
              onShare={() => toast.success('Data berhasil diekspor!', { description: 'Data hidrasi Anda siap!' })}
            />
          </TabsContent>
          <TabsContent value="achievements" className="mt-4">
            <AchievementsDisplay achievements={achievements} streak={streak} />
          </TabsContent>
          <TabsContent value="settings" className="mt-4">
            <SettingsPanel 
              profile={profile} 
              city={city}
              onSwitchUser={handleSwitchUser}
              onReset={handleReset}
              onEnableNotifications={handleEnableNotifications}
            />
          </TabsContent>
        </Tabs>

        {/* Quick Actions */}
        <div className="flex gap-3 pt-4">
          <Button
            onClick={() => {
              updateTodayTotal();
              updateWeeklyData();
              toast.success('Data disegarkan!');
            }}
            variant="outline"
            className="flex-1 border-green-300 text-green-700 hover:bg-green-50"
          >
            🔄 Segarkan
          </Button>
          <Button
            onClick={() => handleLogWater(250)}
            variant="outline"
            className="flex-1 border-blue-300 text-blue-700 hover:bg-blue-50"
          >
            💧 Cepat 250ml
          </Button>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-green-600 text-xs py-4 space-y-2">
        <p>Tetap terhidrasi, tetap sehat! 🌱</p>
        <p>WINDU-CS - Water Intake Notification & Daily Utility - Calculation System</p>
      </div>
    </div>
  );
}
