'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { 
  isAdminLoggedIn, 
  logoutAdmin, 
  getAdminStats, 
  getCurrentUserData,
  type UserStats 
} from '@/lib/adminUtils';
import { useAdminSpacetime } from '@/components/AdminSpacetimeProvider';
import AdminStats from '@/components/AdminStats';
import { Droplets, LogOut, RefreshCw, Database, User } from 'lucide-react';

export default function AdminDashboardPage() {
  const router = useRouter();
  const { connected, connection, globalSummary, statusMessage } = useAdminSpacetime();
  const [stats, setStats] = useState<UserStats | null>(null);
  const [currentUserData, setCurrentUserData] = useState<ReturnType<typeof getCurrentUserData> | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if logged in
    if (!isAdminLoggedIn()) {
      toast.error('Silakan login terlebih dahulu');
      router.push('/admin');
      return;
    }

    // Load stats
    loadStats();
  }, [router]);

  const loadStats = () => {
    setIsLoading(true);
    
    // Request fresh stats from SpacetimeDB
    if (connected && connection) {
      connection.reducers.getAllUsersSummary();
      toast.info('Memuat data dari database...');
    }
    
    setTimeout(() => {
      // Use real SpacetimeDB data if available
      if (globalSummary) {
        const realStats: UserStats = {
          totalUsers: globalSummary.totalUsers,
          totalWaterConsumed: Number(globalSummary.totalWaterMl),
          averageDailyIntake: Math.round(globalSummary.avgDailyIntakeMl),
          activeUsersToday: 0, // Would need additional query
          totalAchievementsUnlocked: 0, // Would need additional query
          averageStreak: 0, // Would need additional query
          topCities: [], // Would need additional query
        };
        setStats(realStats);
      } else {
        // Fallback to mock data
        const adminStats = getAdminStats();
        setStats(adminStats);
      }
      
      const userData = getCurrentUserData();
      setCurrentUserData(userData);
      setIsLoading(false);
    }, 500);
  };

  const handleLogout = () => {
    logoutAdmin();
    toast.success('Logout berhasil');
    router.push('/admin');
  };

  const handleRefresh = () => {
    toast.info('Memuat ulang data...');
    loadStats();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin text-emerald-600 mx-auto mb-2" />
          <p className="text-sm text-gray-600">Memuat dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Droplets className="h-8 w-8 text-emerald-600" />
              <div>
                <h1 className="text-2xl font-bold text-emerald-900">WINDU-CS Admin</h1>
                <p className="text-sm text-gray-600">Dashboard Rekap Data Pengguna</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleRefresh}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Muat Ulang
              </Button>
              <Button 
                variant="destructive" 
                size="sm"
                onClick={handleLogout}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 max-w-md">
            <TabsTrigger value="overview">
              <Database className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="user-data">
              <User className="h-4 w-4 mr-2" />
              Data User Saat Ini
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Statistik Agregat Pengguna</CardTitle>
                <CardDescription>
                  Data keseluruhan dari semua pengguna WINDU-CS
                </CardDescription>
              </CardHeader>
              <CardContent>
                {stats && <AdminStats stats={stats} />}
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-900">📌 Catatan Penting</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-blue-800">
                <p>
                  • Data di atas adalah <strong>data demo agregat</strong> untuk keperluan MVP.
                </p>
                <p>
                  • Dalam implementasi production, data ini akan berasal dari <strong>backend database</strong> yang mengumpulkan data real-time dari semua pengguna.
                </p>
                <p>
                  • Saat ini app menggunakan <strong>localStorage</strong> untuk penyimpanan lokal per device.
                </p>
                <p>
                  • Untuk melihat data user aktual, lihat tab <strong>"Data User Saat Ini"</strong>.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="user-data" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Data User Device Ini</CardTitle>
                <CardDescription>
                  Data pengguna yang tersimpan di localStorage device ini
                </CardDescription>
              </CardHeader>
              <CardContent>
                {currentUserData ? (
                  <div className="space-y-6">
                    {/* Profile */}
                    {currentUserData.profile && (
                      <div>
                        <h3 className="font-semibold mb-3 text-emerald-900">Profil Pengguna</h3>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <p className="text-gray-600">Usia</p>
                            <p className="font-semibold">{currentUserData.profile.age} tahun</p>
                          </div>
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <p className="text-gray-600">Berat Badan</p>
                            <p className="font-semibold">{currentUserData.profile.weight} kg</p>
                          </div>
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <p className="text-gray-600">Aktivitas</p>
                            <p className="font-semibold capitalize">{currentUserData.profile.activityLevel}</p>
                          </div>
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <p className="text-gray-600">Target Harian</p>
                            <p className="font-semibold">{(currentUserData.profile.dailyGoal / 1000).toFixed(1)}L</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Intakes Summary */}
                    <div>
                      <h3 className="font-semibold mb-3 text-emerald-900">Ringkasan Konsumsi</h3>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="p-3 bg-blue-50 rounded-lg">
                          <p className="text-gray-600">Total Log</p>
                          <p className="font-semibold text-xl">{currentUserData.intakes.length}</p>
                        </div>
                        <div className="p-3 bg-blue-50 rounded-lg">
                          <p className="text-gray-600">Total Air</p>
                          <p className="font-semibold text-xl">
                            {(currentUserData.intakes.reduce((sum: number, i: { amount: number }) => sum + i.amount, 0) / 1000).toFixed(1)}L
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Streak */}
                    {currentUserData.streak && (
                      <div>
                        <h3 className="font-semibold mb-3 text-emerald-900">Streak</h3>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div className="p-3 bg-orange-50 rounded-lg">
                            <p className="text-gray-600">Streak Saat Ini</p>
                            <p className="font-semibold text-xl">🔥 {currentUserData.streak.current} hari</p>
                          </div>
                          <div className="p-3 bg-orange-50 rounded-lg">
                            <p className="text-gray-600">Terpanjang</p>
                            <p className="font-semibold text-xl">👑 {currentUserData.streak.longest} hari</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Achievements */}
                    {currentUserData.achievements && currentUserData.achievements.length > 0 && (
                      <div>
                        <h3 className="font-semibold mb-3 text-emerald-900">Pencapaian Terbuka</h3>
                        <div className="flex flex-wrap gap-2">
                          {currentUserData.achievements.map((ach: { id: string; name: string; emoji: string }) => (
                            <div 
                              key={ach.id}
                              className="px-3 py-2 bg-yellow-50 border border-yellow-200 rounded-lg text-sm"
                            >
                              <span className="mr-1">{ach.emoji}</span>
                              {ach.name}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <User className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>Belum ada data pengguna di device ini</p>
                    <p className="text-sm mt-1">Silakan setup profil terlebih dahulu di halaman utama</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
