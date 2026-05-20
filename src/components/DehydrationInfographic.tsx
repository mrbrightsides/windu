'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface DehydrationInfographicProps {
  percentage: number;
  currentIntake: number;
  goal: number;
}

interface DehydrationLevel {
  level: string;
  range: string;
  color: string;
  bgColor: string;
  symptoms: string[];
  emoji: string;
}

const DEHYDRATION_LEVELS: DehydrationLevel[] = [
  {
    level: 'Dehidrasi Parah',
    range: '0-20%',
    color: 'text-red-700',
    bgColor: 'bg-red-100',
    emoji: '🚨',
    symptoms: [
      'Haus ekstrem',
      'Detak jantung cepat',
      'Pusing dan kebingungan',
      'Mata cekung',
      'Jarang atau tidak buang air kecil',
    ],
  },
  {
    level: 'Dehidrasi Sedang',
    range: '21-40%',
    color: 'text-orange-700',
    bgColor: 'bg-orange-100',
    emoji: '⚠️',
    symptoms: [
      'Mulut dan tenggorokan kering',
      'Energi menurun',
      'Sakit kepala',
      'Urin kuning gelap',
      'Kram otot',
    ],
  },
  {
    level: 'Dehidrasi Ringan',
    range: '41-70%',
    color: 'text-yellow-700',
    bgColor: 'bg-yellow-100',
    emoji: '💛',
    symptoms: [
      'Sedikit haus',
      'Fokus berkurang',
      'Kelelahan ringan',
      'Kulit sedikit kering',
      'Jarang buang air kecil',
    ],
  },
  {
    level: 'Terhidrasi Baik',
    range: '71-100%',
    color: 'text-green-700',
    bgColor: 'bg-green-100',
    emoji: '✅',
    symptoms: [
      'Tidak haus',
      'Level energi baik',
      'Pikiran jernih',
      'Kulit sehat',
      'Buang air kecil teratur',
    ],
  },
  {
    level: 'Hidrasi Optimal',
    range: '100%+',
    color: 'text-blue-700',
    bgColor: 'bg-blue-100',
    emoji: '💙',
    symptoms: [
      'Performa puncak',
      'Fokus luar biasa',
      'Energi maksimal',
      'Kulit bercahaya',
      'Fungsi tubuh optimal',
    ],
  },
];

const getCurrentLevel = (percentage: number): DehydrationLevel => {
  if (percentage <= 20) return DEHYDRATION_LEVELS[0];
  if (percentage <= 40) return DEHYDRATION_LEVELS[1];
  if (percentage <= 70) return DEHYDRATION_LEVELS[2];
  if (percentage < 100) return DEHYDRATION_LEVELS[3];
  return DEHYDRATION_LEVELS[4];
};

const BODY_EFFECTS = [
  { emoji: '🧠', label: 'Otak', effect: 'Fungsi Kognitif', improvement: '+15%' },
  { emoji: '❤️', label: 'Jantung', effect: 'Kesehatan Kardiovaskular', improvement: 'Optimal' },
  { emoji: '💪', label: 'Otot', effect: 'Performa Fisik', improvement: '+20%' },
  { emoji: '🫁', label: 'Paru-paru', effect: 'Transport Oksigen', improvement: 'Meningkat' },
  { emoji: '🌡️', label: 'Suhu', effect: 'Regulasi Tubuh', improvement: 'Seimbang' },
  { emoji: '🩸', label: 'Darah', effect: 'Sirkulasi', improvement: 'Meningkat' },
];

export function DehydrationInfographic({
  percentage,
  currentIntake,
  goal,
}: DehydrationInfographicProps): JSX.Element {
  const currentLevel = getCurrentLevel(percentage);

  return (
    <Card className="border-green-200 shadow-lg bg-gradient-to-br from-white to-green-50">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg text-green-800 flex items-center gap-2">
          <span>📊</span>
          Panduan Kesehatan Hidrasi
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current Status - Large Display */}
        <div className={`${currentLevel.bgColor} p-6 rounded-xl text-center space-y-3 animate-pulse`}>
          <div className="text-6xl">{currentLevel.emoji}</div>
          <h3 className={`text-2xl font-bold ${currentLevel.color}`}>{currentLevel.level}</h3>
          <p className="text-sm text-gray-600">Anda di {percentage}% dari target harian</p>
        </div>

        {/* Body Impact Zones */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-green-800 flex items-center gap-2">
            <span>🎯</span>
            Bagaimana Hidrasi Mempengaruhi Tubuh Anda
          </h4>
          <div className="grid grid-cols-2 gap-3">
            {BODY_EFFECTS.map((effect, index) => (
              <div
                key={effect.label}
                className="bg-white border border-green-200 p-3 rounded-lg hover:shadow-md transition-all duration-300"
                style={{
                  animation: `slideIn 0.5s ease-out ${index * 0.1}s both`,
                }}
              >
                <div className="text-2xl mb-1">{effect.emoji}</div>
                <div className="text-xs font-semibold text-green-700">{effect.label}</div>
                <div className="text-xs text-gray-600">{effect.effect}</div>
                <div className="text-xs font-bold text-green-600 mt-1">{effect.improvement}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Current Symptoms */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-green-800 flex items-center gap-2">
            <span>{currentLevel.emoji}</span>
            Yang Anda Rasakan
          </h4>
          <ul className="space-y-2">
            {currentLevel.symptoms.map((symptom, index) => (
              <li
                key={symptom}
                className="flex items-start gap-2 text-sm text-gray-700 animate-fadeIn"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="text-green-600 mt-0.5">•</span>
                {symptom}
              </li>
            ))}
          </ul>
        </div>

        {/* All Levels Progress */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-green-800 flex items-center gap-2">
            <span>📈</span>
            Skala Hidrasi
          </h4>
          {DEHYDRATION_LEVELS.map((level, index) => {
            const isActive = level.level === currentLevel.level;
            return (
              <div
                key={level.level}
                className={`p-3 rounded-lg border transition-all duration-300 ${
                  isActive
                    ? `${level.bgColor} border-2 border-green-500 scale-105`
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{level.emoji}</span>
                    <div>
                      <div className={`text-sm font-semibold ${isActive ? level.color : 'text-gray-600'}`}>
                        {level.level}
                      </div>
                      <div className="text-xs text-gray-500">{level.range}</div>
                    </div>
                  </div>
                  {isActive && (
                    <div className="bg-green-600 text-white text-xs px-2 py-1 rounded-full font-semibold">
                      Anda di sini
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Tips */}
        <div className="bg-gradient-to-r from-green-100 to-emerald-100 p-4 rounded-lg">
          <h4 className="text-sm font-semibold text-green-800 mb-2">💡 Tips Cepat</h4>
          <ul className="space-y-1 text-xs text-green-700">
            <li>• Minum air sebelum merasa haus</li>
            <li>• Simpan botol air dalam jangkauan</li>
            <li>• Tingkatkan asupan saat cuaca panas</li>
            <li>• Minum lebih banyak saat aktivitas fisik</li>
            <li>• Pantau warna urin (kuning muda itu baik)</li>
          </ul>
        </div>
      </CardContent>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out both;
        }
      `}</style>
    </Card>
  );
}
