'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';

export function EducationHub(): JSX.Element {
  return (
    <Card className="border-green-200 shadow-lg">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg text-green-800 flex items-center gap-2">
          <span>🎓</span>
          Panduan Hidrasi Sehat
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="benefits" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-green-50">
            <TabsTrigger value="benefits" className="text-xs">💪 Manfaat</TabsTrigger>
            <TabsTrigger value="tips" className="text-xs">💡 Tips</TabsTrigger>
            <TabsTrigger value="facts" className="text-xs">🔬 Fakta</TabsTrigger>
          </TabsList>
          
          <TabsContent value="benefits" className="mt-4">
            <ScrollArea className="h-[400px] pr-4">
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
                    🧠 Meningkatkan Fungsi Otak
                  </h3>
                  <p className="text-sm text-blue-800">
                    Air membantu otak bekerja lebih optimal. Dehidrasi ringan (1-2%) dapat mengganggu konsentrasi, 
                    mood, dan kemampuan memori jangka pendek.
                  </p>
                </div>

                <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                  <h3 className="font-semibold text-red-900 mb-2 flex items-center gap-2">
                    ❤️ Menjaga Kesehatan Jantung
                  </h3>
                  <p className="text-sm text-red-800">
                    Hidrasi yang baik membantu jantung memompa darah lebih mudah, mengurangi beban kerja jantung 
                    dan menjaga tekanan darah tetap stabil.
                  </p>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <h3 className="font-semibold text-purple-900 mb-2 flex items-center gap-2">
                    💪 Meningkatkan Performa Fisik
                  </h3>
                  <p className="text-sm text-purple-800">
                    Kehilangan hanya 2% cairan tubuh dapat menurunkan performa fisik hingga 25%. 
                    Air membantu regulasi suhu tubuh dan mencegah kelelahan otot.
                  </p>
                </div>

                <div className="p-4 bg-pink-50 rounded-lg border border-pink-200">
                  <h3 className="font-semibold text-pink-900 mb-2 flex items-center gap-2">
                    ✨ Menyehatkan Kulit
                  </h3>
                  <p className="text-sm text-pink-800">
                    Hidrasi yang cukup membuat kulit lebih elastis, lembab, dan bercahaya. 
                    Air membantu mengeluarkan toksin dan mencegah kulit kering.
                  </p>
                </div>

                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <h3 className="font-semibold text-yellow-900 mb-2 flex items-center gap-2">
                    🦴 Melindungi Sendi & Tulang
                  </h3>
                  <p className="text-sm text-yellow-800">
                    Cairan sendi sebagian besar adalah air. Hidrasi yang baik menjaga sendi tetap lentur 
                    dan mengurangi risiko nyeri sendi.
                  </p>
                </div>

                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <h3 className="font-semibold text-green-900 mb-2 flex items-center gap-2">
                    🍽️ Membantu Pencernaan
                  </h3>
                  <p className="text-sm text-green-800">
                    Air membantu memecah makanan dan menyerap nutrisi. Hidrasi yang cukup 
                    mencegah sembelit dan menjaga kesehatan sistem pencernaan.
                  </p>
                </div>

                <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-200">
                  <h3 className="font-semibold text-indigo-900 mb-2 flex items-center gap-2">
                    🌡️ Mengatur Suhu Tubuh
                  </h3>
                  <p className="text-sm text-indigo-800">
                    Air membantu tubuh mengatur suhu melalui keringat. Penting banget saat cuaca panas 
                    atau saat berolahraga.
                  </p>
                </div>
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="tips" className="mt-4">
            <ScrollArea className="h-[400px] pr-4">
              <div className="space-y-3">
                <div className="p-3 bg-green-50 rounded-lg border-l-4 border-green-500">
                  <p className="text-sm font-medium text-green-900">🌅 Mulai Hari dengan Air</p>
                  <p className="text-xs text-green-700 mt-1">
                    Minum 1-2 gelas air putih segera setelah bangun tidur untuk rehidrasi tubuh.
                  </p>
                </div>

                <div className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                  <p className="text-sm font-medium text-blue-900">🍽️ Minum Sebelum Makan</p>
                  <p className="text-xs text-blue-700 mt-1">
                    Minum air 30 menit sebelum makan membantu pencernaan dan mengontrol porsi makan.
                  </p>
                </div>

                <div className="p-3 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                  <p className="text-sm font-medium text-purple-900">🏃 Hidrasi Saat Olahraga</p>
                  <p className="text-xs text-purple-700 mt-1">
                    Minum 500ml air 2 jam sebelum olahraga, dan 150-250ml setiap 15-20 menit saat berolahraga.
                  </p>
                </div>

                <div className="p-3 bg-orange-50 rounded-lg border-l-4 border-orange-500">
                  <p className="text-sm font-medium text-orange-900">🌡️ Perhatikan Cuaca</p>
                  <p className="text-xs text-orange-700 mt-1">
                    Saat cuaca panas (>30°C), tambahkan 500-1000ml dari target harian normal Anda.
                  </p>
                </div>

                <div className="p-3 bg-teal-50 rounded-lg border-l-4 border-teal-500">
                  <p className="text-sm font-medium text-teal-900">💧 Bawa Botol Sendiri</p>
                  <p className="text-xs text-teal-700 mt-1">
                    Selalu bawa botol air kemana-mana. Ini reminder visual untuk terus minum air.
                  </p>
                </div>

                <div className="p-3 bg-pink-50 rounded-lg border-l-4 border-pink-500">
                  <p className="text-sm font-medium text-pink-900">🍋 Tambahkan Rasa Alami</p>
                  <p className="text-xs text-pink-700 mt-1">
                    Bosan dengan air putih? Tambahkan lemon, mint, atau buah untuk variasi rasa alami.
                  </p>
                </div>

                <div className="p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
                  <p className="text-sm font-medium text-yellow-900">📱 Set Reminder</p>
                  <p className="text-xs text-yellow-700 mt-1">
                    Gunakan WINDU untuk set reminder otomatis berdasarkan suhu dan aktivitas Anda.
                  </p>
                </div>

                <div className="p-3 bg-indigo-50 rounded-lg border-l-4 border-indigo-500">
                  <p className="text-sm font-medium text-indigo-900">🥤 Batasi Kafein & Alkohol</p>
                  <p className="text-xs text-indigo-700 mt-1">
                    Minuman berkafein dan beralkohol bersifat diuretik (meningkatkan buang air), tambahkan air putih extra.
                  </p>
                </div>

                <div className="p-3 bg-red-50 rounded-lg border-l-4 border-red-500">
                  <p className="text-sm font-medium text-red-900">🎨 Perhatikan Warna Urine</p>
                  <p className="text-xs text-red-700 mt-1">
                    Urine kuning muda/jernih = terhidrasi baik. Kuning gelap = perlu minum lebih banyak air.
                  </p>
                </div>

                <div className="p-3 bg-emerald-50 rounded-lg border-l-4 border-emerald-500">
                  <p className="text-sm font-medium text-emerald-900">🌙 Jangan Lupa Malam Hari</p>
                  <p className="text-xs text-emerald-700 mt-1">
                    Minum air putih sebelum tidur, tapi jangan berlebihan agar tidak terbangun untuk ke kamar mandi.
                  </p>
                </div>
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="facts" className="mt-4">
            <ScrollArea className="h-[400px] pr-4">
              <div className="space-y-4">
                <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                  <h3 className="font-bold text-blue-900 mb-2">💧 60% Tubuh Adalah Air</h3>
                  <p className="text-sm text-blue-800">
                    Tubuh manusia dewasa terdiri dari 60% air. Otak dan jantung 73% air, paru-paru 83% air, 
                    kulit 64% air, otot dan ginjal 79% air, bahkan tulang mengandung 31% air.
                  </p>
                </div>

                <div className="p-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-lg border border-red-200">
                  <h3 className="font-bold text-red-900 mb-2">⚠️ Dehidrasi 1% = Performa Turun 10%</h3>
                  <p className="text-sm text-red-800">
                    Kehilangan cairan tubuh hanya 1% dari berat badan sudah bisa menurunkan performa kognitif 
                    dan fisik hingga 10%. Pada 2% bisa sampai 20-25%.
                  </p>
                </div>

                <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                  <h3 className="font-bold text-green-900 mb-2">🚰 8 Gelas = Mitos!</h3>
                  <p className="text-sm text-green-800">
                    "8 gelas sehari" adalah generalisasi. Kebutuhan sebenarnya bergantung pada berat badan, 
                    aktivitas, cuaca, dan kondisi kesehatan. Formula: 30-35ml × berat badan (kg).
                  </p>
                </div>

                <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                  <h3 className="font-bold text-purple-900 mb-2">🧠 Otak Membutuhkan Hidrasi Ekstra</h3>
                  <p className="text-sm text-purple-800">
                    Otak mengonsumsi 20% dari total cairan tubuh. Dehidrasi ringan dapat menyebabkan 
                    penurunan konsentrasi, mood swing, dan sakit kepala.
                  </p>
                </div>

                <div className="p-4 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg border border-yellow-200">
                  <h3 className="font-bold text-yellow-900 mb-2">☀️ Suhu Panas = +500ml</h3>
                  <p className="text-sm text-yellow-800">
                    Saat suhu di atas 30°C, tubuh kehilangan 500-1000ml cairan lebih banyak melalui keringat. 
                    WINDU otomatis adjust target Anda berdasarkan suhu real-time.
                  </p>
                </div>

                <div className="p-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg border border-indigo-200">
                  <h3 className="font-bold text-indigo-900 mb-2">⏱️ Waktu Terbaik Minum Air</h3>
                  <p className="text-sm text-indigo-800">
                    • Pagi: 1-2 gelas saat bangun<br/>
                    • Sebelum makan: 1 gelas (30 menit sebelum)<br/>
                    • Saat olahraga: Setiap 15-20 menit<br/>
                    • Sebelum tidur: 1 gelas (1 jam sebelum)
                  </p>
                </div>

                <div className="p-4 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg border border-teal-200">
                  <h3 className="font-bold text-teal-900 mb-2">🏃 Atlet Butuh 50% Lebih Banyak</h3>
                  <p className="text-sm text-teal-800">
                    Orang yang aktif berolahraga membutuhkan 50-100% lebih banyak air dari orang biasa. 
                    Saat marathon bisa kehilangan 6-10% berat badan karena keringat.
                  </p>
                </div>

                <div className="p-4 bg-gradient-to-r from-rose-50 to-pink-50 rounded-lg border border-rose-200">
                  <h3 className="font-bold text-rose-900 mb-2">💖 Air vs Minuman Lain</h3>
                  <p className="text-sm text-rose-800">
                    Air putih diserap tubuh 5x lebih cepat dari minuman berkarbonasi. 
                    Kafein dan alkohol bersifat diuretik (meningkatkan buang air), jadi tidak menghidrasi optimal.
                  </p>
                </div>

                <div className="p-4 bg-gradient-to-r from-lime-50 to-green-50 rounded-lg border border-lime-200">
                  <h3 className="font-bold text-lime-900 mb-2">🌍 Air Putih = Ramah Lingkungan</h3>
                  <p className="text-sm text-lime-800">
                    Produksi 1 botol plastik membutuhkan 3x lebih banyak air dari isinya. 
                    Gunakan botol reusable untuk kesehatan Anda dan planet kita! 🌱
                  </p>
                </div>
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
