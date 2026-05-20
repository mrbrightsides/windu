'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Share2, FileJson, FileSpreadsheet } from 'lucide-react';
import type { ExportData } from '@/lib/exportUtils';
import { exportToJSON, exportToCSV, shareProgress } from '@/lib/exportUtils';
import type { Achievement, StreakData } from '@/lib/achievementsUtils';

interface ExportPanelProps {
  exportData: ExportData;
  todayTotal: number;
  dailyGoal: number;
  streak: StreakData;
  achievements: Achievement[];
  onShare: () => void;
}

export function ExportPanel({
  exportData,
  todayTotal,
  dailyGoal,
  streak,
  achievements,
  onShare,
}: ExportPanelProps): JSX.Element {
  const handleExportJSON = (): void => {
    exportToJSON(exportData);
    onShare();
  };

  const handleExportCSV = (): void => {
    exportToCSV(exportData.waterIntakes);
    onShare();
  };

  const handleShare = async (): Promise<void> => {
    try {
      await shareProgress(todayTotal, dailyGoal, streak, achievements);
      onShare();
    } catch (error) {
      if ((error as Error).message.includes('clipboard')) {
        onShare();
      }
    }
  };

  return (
    <Card className="border-green-200 shadow-lg">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg text-green-800 flex items-center gap-2">
          <Download className="w-5 h-5" />
          Ekspor & Bagikan
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-green-700">📊 Ekspor Data Anda</h4>
          <p className="text-xs text-gray-600">
            Unduh riwayat dan statistik hidrasi lengkap Anda
          </p>
          <div className="grid grid-cols-1 gap-2">
            <Button
              onClick={handleExportJSON}
              variant="outline"
              className="w-full justify-start border-green-300 text-green-700 hover:bg-green-50"
            >
              <FileJson className="w-4 h-4 mr-2" />
              Ekspor sebagai JSON
              <span className="ml-auto text-xs text-gray-500">Data lengkap</span>
            </Button>
            <Button
              onClick={handleExportCSV}
              variant="outline"
              className="w-full justify-start border-blue-300 text-blue-700 hover:bg-blue-50"
            >
              <FileSpreadsheet className="w-4 h-4 mr-2" />
              Ekspor sebagai CSV
              <span className="ml-auto text-xs text-gray-500">Log asupan</span>
            </Button>
          </div>
        </div>

        <div className="border-t border-green-200 pt-4">
          <h4 className="text-sm font-semibold text-green-700 mb-2">📱 Bagikan Progres Anda</h4>
          <p className="text-xs text-gray-600 mb-3">
            Bagikan pencapaian hidrasi Anda dengan teman!
          </p>
          <Button
            onClick={handleShare}
            className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Bagikan Statistik Saya
          </Button>
        </div>

        <div className="bg-green-50 p-3 rounded-lg">
          <h4 className="text-xs font-semibold text-green-800 mb-2">📝 Apa yang Termasuk?</h4>
          <ul className="space-y-1 text-xs text-green-700">
            <li>• Riwayat lengkap asupan air</li>
            <li>• Informasi profil pribadi</li>
            <li>• Semua pencapaian dan progres</li>
            <li>• Statistik streak</li>
            <li>• Data suhu per asupan</li>
          </ul>
        </div>

        <div className="text-xs text-center text-gray-500">
          Data Anda tetap di perangkat Anda. Ekspor hanya lokal.
        </div>
      </CardContent>
    </Card>
  );
}
