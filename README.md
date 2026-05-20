## Water Intake Notification & Daily Utility - Calculation System (WINDU-CS)

**Version 1.0**  
**Panduan Lengkap Pengguna**

---

## 📋 Daftar Isi

1. [Tentang WINDU-CS](#tentang-windu-cs)
2. [Memulai](#memulai)
3. [Fitur Utama](#fitur-utama)
4. [Panduan Penggunaan](#panduan-penggunaan)
5. [Dashboard & Navigasi](#dashboard--navigasi)
6. [Manajemen Profil](#manajemen-profil)
7. [Admin Dashboard](#admin-dashboard)
8. [Tips & Best Practices](#tips--best-practices)
9. [FAQ](#faq)
10. [Troubleshooting](#troubleshooting)
11. [Informasi Teknis](#informasi-teknis)

---

## 🌊 Tentang WINDU-CS

### Apa itu WINDU-CS?

WINDU-CS (Water Intake Notification & Daily Utility - Calculation System) adalah aplikasi tracking hidrasi pintar yang membantu Anda menjaga asupan air harian secara optimal. Aplikasi ini menggunakan formula medis berbasis ilmiah untuk menghitung kebutuhan air personal Anda.

### Mengapa WINDU-CS?

- ✅ **Perhitungan Scientific** - Formula berbasis WHO dan penelitian medis
- ✅ **Adaptasi Real-Time** - Menyesuaikan dengan cuaca dan suhu terkini
- ✅ **Multi-User Support** - Satu aplikasi untuk sekeluarga
- ✅ **Gamifikasi** - Sistem achievement dan streak untuk motivasi
- ✅ **Visualisasi Data** - Chart dan statistik lengkap
- ✅ **Konten Edukatif** - Tips dan informasi kesehatan hidrasi

### Target Pengguna

- Individu yang peduli kesehatan
- Atlet dan fitness enthusiast
- Keluarga dengan berbagai anggota
- Pekerja kantoran
- Siapa saja yang ingin meningkatkan kualitas hidrasi

---

## 🚀 Memulai

### Persyaratan Sistem

- **Browser:** Chrome, Firefox, Safari, Edge (versi terbaru)
- **Koneksi Internet:** Diperlukan untuk fitur cuaca real-time
- **Perangkat:** Desktop, Tablet, atau Smartphone
- **Resolusi Minimum:** 320px width

### Instalasi

WINDU-CS adalah aplikasi berbasis web, tidak perlu instalasi khusus:

1. Buka browser Anda
2. Akses URL aplikasi WINDU-CS
3. Bookmark untuk akses mudah
4. (Opsional) Tambahkan ke home screen untuk pengalaman seperti native app

### Setup Awal - Langkah Pertama

#### 1. Welcome Screen
Saat pertama kali membuka aplikasi, Anda akan disambut dengan:
- Logo WINDU-CS
- Splash screen animasi (2.5 detik)
- Welcome modal

#### 2. Buat Profil User

**Informasi yang Diperlukan:**

```
📝 Nama Anda
   - Masukkan nama untuk personalisasi
   - Contoh: "Budi", "Ani", dll.

👤 Usia (tahun)
   - Input usia dalam tahun
   - Rentang: 1-120 tahun
   - Digunakan untuk perhitungan kebutuhan air

⚖️ Berat Badan (kg)
   - Masukkan berat badan dalam kilogram
   - Rentang: 1-500 kg
   - Faktor utama perhitungan hidrasi

🏃 Level Aktivitas
   - Pilihan: Rendah / Sedang / Tinggi
   - Mempengaruhi target air harian
```

**Tips Pengisian:**
- Gunakan data yang akurat untuk rekomendasi optimal
- Data dapat diubah kapan saja di menu Profile
- Privasi terjamin - data tersimpan lokal

#### 3. Sistem Menghitung Target

Setelah submit, WINDU-CS akan:
- Menghitung target hidrasi personal menggunakan formula medis
- Mengambil data cuaca real-time untuk adjustment
- Menyiapkan dashboard tracking Anda

**Formula Perhitungan:**
```
Base Target = Berat Badan (kg) × 35 ml

Adjustment Faktor:
- Usia < 30 tahun: +10%
- Usia 30-55 tahun: Standard
- Usia > 55 tahun: -10%

- Aktivitas Rendah: Standard
- Aktivitas Sedang: +20%
- Aktivitas Tinggi: +40%

- Suhu < 25°C: Standard
- Suhu 25-30°C: +10%
- Suhu > 30°C: +20%
```

#### 4. Mulai Tracking!

Anda siap menggunakan WINDU-CS! 🎉

---

## 🎯 Fitur Utama

### 1. Dashboard Tracking

**Progress Bar Real-Time**
- Visualisasi progress harian
- Persentase pencapaian
- Remaining target

**Quick Log Buttons**
- 250ml - Segelas kecil
- 500ml - Botol standar
- 750ml - Botol besar
- Custom - Input manual

**Current Status**
- Total konsumsi hari ini
- Target harian
- Sisa kebutuhan air

### 2. History & Statistics

**Daily History**
- Log lengkap setiap intake
- Timestamp setiap minum
- Jenis dan jumlah minuman

**Weekly Chart**
- Grafik bar konsumsi 7 hari terakhir
- Perbandingan dengan target
- Identifikasi pola konsumsi

**Monthly Chart**
- Visualisasi 30 hari terakhir
- Trend jangka panjang
- Performance overview

**Statistics Detail**
- Total konsumsi kumulatif
- Rata-rata harian
- Hari terbaik
- Streak terpanjang

### 3. Beverage Tracking

**Jenis Minuman yang Didukung:**

```
💧 Air Putih (100% hidrasi)
   - Rekomendasi utama
   - Paling efektif untuk hidrasi

🍵 Teh (90% hidrasi)
   - Termasuk teh hijau, hitam, herbal
   - Kontribusi hidrasi 90%

🧃 Jus (80% hidrasi)
   - Jus buah segar
   - Kontribusi hidrasi 80%

☕ Kopi (70% hidrasi)
   - Kafein mempengaruhi hidrasi
   - Kontribusi hidrasi 70%
```

**Cara Track Berbeda Minuman:**
1. Pilih jenis minuman dari dropdown
2. Input jumlah (ml)
3. Sistem otomatis hitung kontribusi hidrasi
4. Progress terupdate sesuai persentase

### 4. Achievement System

**Badge yang Tersedia:**

| Badge | Nama | Syarat | Icon |
|-------|------|--------|------|
| First Drop | Pemula | Log pertama kali | 💧 |
| Hydration Hero | Pahlawan Hidrasi | Streak 3 hari | 🦸 |
| Ocean Master | Master Samudra | Streak 7 hari | 🌊 |
| Lightning Fast | Kilat Cepat | Capai goal 5x | ⚡ |
| Perfect Week | Minggu Sempurna | Goal 7 hari berturut | 🎯 |
| Fire Streak | Api Berkobar | Streak 30 hari | 🔥 |
| Hydration King | Raja Hidrasi | Goal 30x | 👑 |
| Daily Champion | Juara Harian | 100 hari total | 🏆 |

**Cara Unlock Achievement:**
- Otomatis unlock saat syarat terpenuhi
- Notifikasi popup saat mendapat badge baru
- View semua badge di tab Achievements
- Progress tracking untuk setiap achievement

### 5. Educational Content

**Konten Tersedia:**

**Tips Hidrasi Sehat:**
- Minum air setelah bangun tidur
- Konsumsi air sebelum makan
- Bawa botol air kemana-mana
- Set reminder reguler
- Minum saat berolahraga
- Perhatikan warna urin
- Konsumsi buah dan sayur
- Hindari dehidrasi ringan

**Manfaat Air Putih:**
- Meningkatkan metabolisme
- Membantu detoksifikasi
- Menjaga kesehatan kulit
- Meningkatkan konsentrasi
- Mengatur suhu tubuh
- Melancarkan pencernaan
- Mencegah batu ginjal
- Menjaga kesehatan sendi

**Mitos vs Fakta:**
- Mitos: 8 gelas untuk semua orang
- Fakta: Kebutuhan personal berbeda
- Dan banyak lagi...

### 6. Weather Integration

**Fitur Cuaca:**
- Data real-time dari Weather API
- Update otomatis setiap akses
- Adjustment target berdasarkan suhu
- Informasi lokasi

**Adjustment Cuaca:**
```
Suhu < 25°C  → Target standard
Suhu 25-30°C → Target +10%
Suhu > 30°C  → Target +20%
```

### 7. Multi-User Support

**Manajemen User:**
- Unlimited user profiles
- Switch user mudah dan cepat
- Data terpisah per user
- Privacy terjaga

**Cocok Untuk:**
- Keluarga dengan banyak anggota
- Shared devices
- Tracking anak-anak
- Elderly care

### 8. Reminder System

**Fitur Reminder:**
- Toggle on/off per user
- Custom interval waktu
- Motivational messages
- Non-intrusive notifications

**Cara Setup:**
1. Buka tab Profile
2. Toggle "Aktifkan Reminder"
3. Set interval (menit)
4. Save

---

## 📱 Panduan Penggunaan

### Logging Water Intake

#### Metode 1: Quick Log (Cepat)

1. Dari Dashboard, pilih tombol cepat:
   - **250ml** - Untuk segelas air
   - **500ml** - Untuk botol standar
   - **750ml** - Untuk botol besar

2. Sistem otomatis:
   - Mencatat intake
   - Update progress bar
   - Cek achievement baru
   - Update streak

#### Metode 2: Custom Amount (Kustom)

1. Klik tombol **"Custom"**
2. Input jumlah dalam ml (contoh: 350)
3. Pilih jenis minuman dari dropdown:
   - Air Putih (default)
   - Teh
   - Jus
   - Kopi
4. Klik **"Tambah"**
5. Sistem hitung kontribusi hidrasi sesuai jenis

#### Tips Logging:

✅ **DO:**
- Log segera setelah minum
- Gunakan ukuran yang akurat
- Pilih jenis minuman yang sesuai
- Konsisten setiap hari

❌ **DON'T:**
- Jangan log sekaligus di akhir hari
- Hindari estimasi berlebihan
- Jangan lupa log minuman selain air putih

### Melihat History & Statistics

#### Daily History

**Akses:** Tab History → Section "Riwayat Hari Ini"

**Informasi:**
- Waktu log (HH:MM)
- Jumlah air (ml)
- Jenis minuman
- Total harian

**Fitur:**
- Scroll untuk lihat semua log
- Sorted by waktu (terbaru di atas)
- Clear history di filter date

#### Weekly Chart

**Akses:** Tab History → Section "Grafik Mingguan"

**Visualisasi:**
- Bar chart 7 hari terakhir
- Warna gradient hijau
- Label hari (Sen, Sel, Rab, dll)
- Nilai konsumsi (ml)

**Interpretasi:**
- Bar tinggi = konsumsi banyak
- Bar rendah = kurang minum
- Pattern terlihat jelas
- Bandingkan dengan target

#### Monthly Chart

**Akses:** Tab History → Section "Grafik Bulanan"

**Visualisasi:**
- Line chart 30 hari terakhir
- Smooth curve
- Label tanggal
- Trend line

**Analisis:**
- Lihat konsistensi jangka panjang
- Identifikasi periode dehidrasi
- Track improvement
- Set goals baru

#### Statistics

**Akses:** Tab History → Section "Statistik"

**Metrics:**
- **Total Konsumsi:** Kumulatif all-time
- **Rata-rata Harian:** Average per hari
- **Hari Terbaik:** Record tertinggi
- **Streak Terpanjang:** Konsisten berturut-turut

### Menggunakan Achievement System

#### View Achievements

**Akses:** Tab Achievements

**Layout:**
- Grid badges (2 kolom di mobile, 4 di desktop)
- Badge unlocked: Full color + checkmark
- Badge locked: Grayscale + lock icon

**Informasi Badge:**
- Nama achievement
- Deskripsi singkat
- Status (unlocked/locked)
- Progress (jika applicable)

#### Unlock Strategy

**Tips Mendapatkan Badge:**

1. **First Drop** 💧
   - Unlock: Log pertama kali
   - Strategy: Mulai hari ini!

2. **Hydration Hero** 🦸
   - Unlock: 3 hari streak
   - Strategy: Konsisten 3 hari berturut-turut

3. **Ocean Master** 🌊
   - Unlock: 7 hari streak
   - Strategy: Target weekly goal

4. **Lightning Fast** ⚡
   - Unlock: Capai goal 5 hari
   - Strategy: Focus on daily target

5. **Perfect Week** 🎯
   - Unlock: Goal 7 hari berturut
   - Strategy: Plan weekly routine

6. **Fire Streak** 🔥
   - Unlock: 30 hari streak
   - Strategy: Long-term commitment

7. **Hydration King** 👑
   - Unlock: Goal 30 kali
   - Strategy: Consistency is key

8. **Daily Champion** 🏆
   - Unlock: 100 hari total
   - Strategy: Long game, keep going!

### Membaca Educational Content

#### Tips Section

**Akses:** Tab Education → "Tips Hidrasi Sehat"

**8 Tips Praktis:**
1. Minum air setelah bangun tidur
2. Konsumsi air sebelum makan
3. Bawa botol air kemana-mana
4. Set reminder di ponsel
5. Minum sebelum, saat, dan setelah berolahraga
6. Perhatikan warna urin sebagai indikator
7. Konsumsi buah dan sayur tinggi air
8. Jangan tunggu haus, itu tanda dehidrasi ringan

**Cara Terapkan:**
- Pilih 1-2 tips untuk dimulai
- Jadikan habit harian
- Track improvement di app
- Tambah tips lain secara bertahap

#### Benefits Section

**Akses:** Tab Education → "Manfaat Air Putih"

**8 Manfaat Utama:**
1. Meningkatkan metabolisme hingga 30%
2. Membantu detoksifikasi tubuh
3. Menjaga kesehatan dan elastisitas kulit
4. Meningkatkan konsentrasi dan fungsi otak
5. Mengatur suhu tubuh
6. Melancarkan sistem pencernaan
7. Mencegah pembentukan batu ginjal
8. Menjaga kesehatan sendi dan otot

**Science Behind:**
- Setiap poin backed by research
- Practical benefits you can feel
- Motivation untuk konsisten

#### Myths Section

**Akses:** Tab Education → "Mitos dan Fakta"

**Common Myths:**
- "8 gelas sehari untuk semua orang"
- "Tunggu sampai haus baru minum"
- "Kopi menyebabkan dehidrasi"
- "Air dingin lebih baik"
- Dan lainnya...

**Faktanya:**
- Kebutuhan personal berbeda
- Don't wait for thirst
- Kopi kontribusi hidrasi (meski lebih rendah)
- Suhu air tidak signifikan

---

## 🧭 Dashboard & Navigasi

### Layout Dashboard

#### Header Section
```
┌─────────────────────────────────┐
│  WINDU-CS Logo                  │
│  Welcome, [Nama User]!          │
│  [Weather Info] [°C]            │
└─────────────────────────────────┘
```

#### Progress Section
```
┌─────────────────────────────────┐
│  Progress Bar [━━━━━░░░] 65%   │
│  1625ml / 2500ml                │
│  Sisa: 875ml                    │
└─────────────────────────────────┘
```

#### Quick Log Buttons
```
┌────────┬────────┬────────┬────────┐
│ 250ml  │ 500ml  │ 750ml  │ Custom │
└────────┴────────┴────────┴────────┘
```

#### Tab Navigation (Swipeable)
```
┌──────────────────────────────────┐
│ 🏠 Home │ 📊 History │ 🏆 Badges │
│ 📚 Learn │ 👤 Profile             │
└──────────────────────────────────┘
```

### Mobile Navigation

**Swipeable Tabs:**
- Swipe left/right untuk navigasi
- Scroll horizontal di tab bar
- Active tab highlighted
- Icon + label untuk clarity

**Responsive Design:**
- Optimized untuk layar kecil
- Touch-friendly button size (min 44px)
- Adequate spacing
- No content cutoff

### Desktop Navigation

**Full Tab Bar:**
- Semua tabs visible
- Click untuk switch
- Hover effects
- Keyboard navigation support

---

## 👤 Manajemen Profil

### View Profile

**Akses:** Tab Profile

**Informasi Ditampilkan:**
- Nama user
- Usia
- Berat badan
- Level aktivitas
- Target hidrasi harian
- Status reminder

### Edit Profile

**Cara Edit:**
1. Scroll ke section "Edit Profil"
2. Update field yang ingin diubah:
   - Nama
   - Usia
   - Berat badan
   - Level aktivitas
3. Klik **"Simpan Perubahan"**
4. System recalculate target
5. Confirmation message muncul

**Impact Perubahan:**
- Target hidrasi dihitung ulang
- Progress disesuaikan
- History tetap tersimpan
- Achievements tetap

### Reminder Settings

**Setup Reminder:**
1. Toggle **"Aktifkan Reminder"**
2. Input interval (dalam menit)
   - Minimum: 15 menit
   - Maximum: 480 menit (8 jam)
   - Recommended: 60-120 menit
3. Simpan

**Reminder Messages:**
- Motivational quotes
- Personalized dengan nama
- Non-intrusive
- Can be snoozed

### Switch User

**Cara Ganti User:**
1. Scroll ke bawah di tab Profile
2. Klik tombol **"Ganti User"**
3. Pilih user dari list
4. Atau create new user
5. Dashboard reload dengan data user baru

**Multi-User Benefits:**
- No logout needed
- Quick switch
- All data preserved
- Family-friendly

### Logout

**Cara Logout:**
1. Tab Profile
2. Scroll ke bawah
3. Klik **"Logout"**
4. Confirm action
5. Kembali ke welcome screen

**Data Safety:**
- Semua data tersimpan
- Bisa login kembali kapan saja
- Achievements preserved

---

## 🔐 Admin Dashboard

### Access Admin Panel

**Cara Masuk:**
1. Dari welcome modal, klik **"Admin Login"**
2. Input password admin: `admin123`
3. Klik **"Login"**
4. Dashboard admin terbuka

**Admin Privileges:**
- View all users
- Real-time statistics
- System overview
- User management (view only)

### Admin Dashboard Features

#### System Statistics

**Metrics Displayed:**
```
👥 Total Users: XX
📊 Total Log Entries: XXX
💧 Total Water Logged: X,XXX,XXX ml
📅 System Since: [Date]
```

**Real-Time Updates:**
- Data update otomatis
- Powered by SpacetimeDB
- Live sync across sessions

#### All Users List

**User Information:**
- Nama user
- Usia
- Berat badan
- Level aktivitas
- Target harian
- Today's intake
- Achievement count

**Table View:**
- Sortable columns
- Search/filter (future)
- Pagination (future)
- Export data (future)

#### User Details

**Per User Stats:**
- Personal info
- Daily progress
- Total achievements
- Consumption today
- Target vs actual

### Admin Actions

**Current Actions:**
- View user list
- Monitor system health
- Check statistics
- Logout

**Future Features:**
- Edit user data
- Reset user progress
- Generate reports
- Export data
- Send announcements

### Admin Logout

**Cara Logout:**
1. Klik tombol **"Logout"**
2. Kembali ke welcome screen
3. Admin session cleared

---

## 💡 Tips & Best Practices

### Untuk Tracking Optimal

1. **Konsistensi adalah Kunci**
   - Log setiap kali minum
   - Set reminder reguler
   - Jadikan habit harian

2. **Akurasi Data**
   - Gunakan ukuran yang tepat
   - Update profile jika ada perubahan
   - Track semua jenis minuman

3. **Understand Your Pattern**
   - Review weekly chart
   - Identify low consumption days
   - Adjust routine accordingly

4. **Stay Motivated**
   - Chase achievements
   - Build streaks
   - Celebrate milestones

### Untuk Hidrasi Sehat

1. **Timing Matters**
   - Pagi: 1-2 gelas setelah bangun
   - Sebelum makan: 1 gelas (30 menit sebelum)
   - Saat olahraga: Small sips reguler
   - Sebelum tidur: 1 gelas (1 jam sebelum)

2. **Listen to Your Body**
   - Jangan tunggu haus
   - Perhatikan warna urin (light yellow = baik)
   - Adjust untuk aktivitas tinggi
   - Extra intake saat sakit

3. **Optimize Absorption**
   - Room temperature lebih baik untuk absorption
   - Drink slowly, don't chug
   - Spread throughout the day
   - Combine dengan electrolytes saat heavy exercise

4. **Lifestyle Integration**
   - Bawa botol air reusable
   - Set water bottle di meja kerja
   - Pair dengan aktivitas (ex: setiap selesai meeting)
   - Use WINDU-CS reminder

### Untuk Achievement Hunting

1. **Start Small**
   - First Drop → easy win
   - Build confidence
   - Establish routine

2. **Build Streaks**
   - Focus on consistency
   - Set daily calendar reminder
   - Don't break the chain
   - Reward yourself

3. **Long-Term Goals**
   - Fire Streak (30 days) = game changer
   - Daily Champion (100 days) = ultimate
   - Plan for sustainability
   - Track progress

4. **Gamify Your Journey**
   - Compete with family members
   - Set personal records
   - Share achievements (future feature)
   - Make it fun!

### Untuk Multi-User Families

1. **Setup Profiles**
   - Create profiles untuk setiap anggota
   - Accurate data untuk setiap user
   - Customize reminders per person

2. **Daily Routine**
   - Morning: Check semua progress
   - Throughout day: Log per user
   - Evening: Review achievements

3. **Encourage Participation**
   - Show achievement progress
   - Friendly family competition
   - Praise consistency
   - Celebrate milestones together

4. **Use Admin Dashboard**
   - Monitor family health
   - Identify who needs encouragement
   - Track overall hydration trend

---

## ❓ FAQ

### General Questions

**Q: Apakah WINDU-CS gratis?**
A: Ya, 100% gratis tanpa biaya tersembunyi.

**Q: Perlu registrasi/akun?**
A: Tidak perlu. Langsung create profile dan mulai tracking.

**Q: Data saya aman?**
A: Ya. Data tersimpan lokal dan di SpacetimeDB dengan enkripsi. Tidak dibagikan ke pihak ketiga.

**Q: Bisa digunakan offline?**
A: Core functionality works offline. Fitur cuaca memerlukan internet.

**Q: Support berapa user?**
A: Unlimited users dalam satu device.

### Tracking Questions

**Q: Bagaimana cara log air yang sudah diminum?**
A: Gunakan quick log buttons (250ml/500ml/750ml) atau custom amount di dashboard.

**Q: Bisa track minuman selain air putih?**
A: Ya! Support air putih, teh, jus, dan kopi dengan kontribusi hidrasi berbeda.

**Q: Kalau lupa log, bisa input waktu sebelumnya?**
A: Saat ini langsung logged dengan timestamp sekarang. Feature backdate sedang development.

**Q: Target hidrasi saya akurat?**
A: Ya, menggunakan formula medis WHO based on weight, age, activity, dan weather.

### Technical Questions

**Q: Browser apa yang didukung?**
A: Chrome, Firefox, Safari, Edge versi terbaru. Optimized untuk mobile.

**Q: Kenapa perlu akses lokasi?**
A: Untuk weather API mendapatkan suhu lokal dan adjust target hidrasi.

**Q: Data tersimpan dimana?**
A: SpacetimeDB (cloud database) dengan backup lokal browser storage.

**Q: Bisa export data?**
A: Feature sedang development. Saat ini bisa lihat di History dan Statistics.

### Feature Questions

**Q: Bagaimana cara unlock achievement?**
A: Otomatis unlock saat memenuhi syarat (lihat section Achievement System).

**Q: Streak saya reset kenapa?**
A: Streak reset jika tidak hit daily goal. Ensure daily logging!

**Q: Bisa ubah target hidrasi manual?**
A: Target calculated otomatis. Bisa adjust dengan edit profile (weight/activity).

**Q: Reminder tidak muncul?**
A: Pastikan reminder enabled di Profile tab dan browser notification permission granted.

### Account Questions

**Q: Lupa password admin?**
A: Default password: `admin123`. Hubungi developer untuk reset.

**Q: Cara hapus user?**
A: Saat ini belum ada feature delete. Bisa switch ke user lain atau logout.

**Q: Bisa merge data 2 user?**
A: Belum support. Each user separate profile.

**Q: Transfer data ke device lain?**
A: Data stored di cloud (SpacetimeDB), accessible dari device manapun dengan login.

---

## 🔧 Troubleshooting

### Common Issues

#### 1. Target Tidak Terhitung

**Gejala:**
- Target showing 0ml
- No calculation after profile setup

**Solusi:**
- Refresh page
- Check internet connection (for weather)
- Verify weight > 0 kg
- Re-enter profile data
- Clear browser cache

#### 2. Progress Tidak Update

**Gejala:**
- Log berhasil tapi progress bar tidak berubah
- Number tidak update

**Solusi:**
- Refresh page
- Check console for errors
- Verify SpacetimeDB connection
- Try different browser
- Clear cache and cookies

#### 3. Weather Tidak Muncul

**Gejala:**
- Temperature showing --°C
- Location not detected

**Solusi:**
- Enable location permission di browser
- Check internet connection
- Try manual refresh
- Verify Weather API status
- Use VPN if blocked

#### 4. Achievement Tidak Unlock

**Gejala:**
- Syarat terpenuhi tapi badge masih locked
- No notification popup

**Solusi:**
- Verify exact requirements
- Check streak calculation
- Refresh page
- Review achievement logic
- Contact support with details

#### 5. Reminder Tidak Bekerja

**Gejala:**
- No notification meskipun enabled
- Interval tidak respected

**Solusi:**
- Check browser notification permission
- Verify reminder toggle ON
- Set valid interval (15-480 minutes)
- Keep tab open (for web notifications)
- Try desktop notifications

#### 6. Chart Tidak Muncul

**Gejala:**
- Empty chart area
- No data visualization

**Solusi:**
- Ensure ada data history
- Refresh page
- Check browser console
- Try different browser
- Clear cache

#### 7. Multi-User Switch Error

**Gejala:**
- Cannot switch user
- Data mixed between users

**Solusi:**
- Full page refresh
- Logout and login again
- Clear browser data
- Check SpacetimeDB connection
- Verify user data integrity

#### 8. Mobile Keyboard Issue

**Gejala:**
- Modal terpotong keyboard
- Cannot scroll to input

**Solusi:**
- Modal seharusnya scrollable (sudah difix)
- Try rotate device
- Use external keyboard
- Update browser
- Report if persists

### Browser-Specific Issues

#### Chrome
- Clear cache: Settings → Privacy → Clear browsing data
- Enable notifications: Site settings → Notifications → Allow

#### Firefox
- Clear cache: Options → Privacy → Clear History
- Enable notifications: Permissions → Notifications → Allow

#### Safari
- Clear cache: Preferences → Privacy → Manage Website Data
- Enable notifications: Safari → Preferences → Websites → Notifications

#### Edge
- Clear cache: Settings → Privacy → Choose what to clear
- Enable notifications: Site permissions → Notifications → Allow

### Performance Issues

**Symptoms:**
- Slow loading
- Laggy animations
- Delayed responses

**Solutions:**
1. Close unnecessary tabs
2. Clear browser cache
3. Disable browser extensions
4. Check internet speed
5. Try incognito mode
6. Update browser
7. Restart device

### Data Issues

**Symptoms:**
- Data missing
- Incorrect calculations
- History disappeared

**Solutions:**
1. Check SpacetimeDB connection
2. Verify internet connection
3. Don't clear browser data frequently
4. Export data regularly (when available)
5. Contact support for recovery

### Contact Support

**Jika masalah berlanjut:**
- Email: support@winducs.app (contoh)
- Include: Device, browser, screenshot, steps to reproduce
- Response time: 1-2 business days

---

## 🛠️ Informasi Teknis

### Technology Stack

**Frontend:**
- Framework: Next.js 14
- Language: TypeScript
- UI Library: React 18
- Styling: Tailwind CSS
- Charts: Recharts
- Icons: Lucide React

**Backend:**
- Database: SpacetimeDB
- Real-time: WebSocket
- API: Next.js API Routes

**External APIs:**
- Weather: OpenWeatherMap API (atau similar)

### System Architecture

```
┌─────────────┐
│   Browser   │
│  (Client)   │
└──────┬──────┘
       │
       │ HTTPS
       │
┌──────▼──────────┐
│   Next.js App   │
│   (Frontend)    │
└──────┬──────────┘
       │
       ├─────────────┐
       │             │
┌──────▼──────┐  ┌──▼─────────┐
│ SpacetimeDB │  │ Weather API│
│  (Database) │  │  (External)│
└─────────────┘  └────────────┘
```

### Data Models

#### User Profile
```typescript
{
  id: string
  name: string
  age: number
  weight: number
  activityLevel: "low" | "medium" | "high"
  targetWater: number
  reminderEnabled: boolean
  reminderInterval: number
  createdAt: timestamp
}
```

#### Water Log
```typescript
{
  id: string
  userId: string
  amount: number
  beverageType: "water" | "tea" | "juice" | "coffee"
  timestamp: timestamp
  date: string
}
```

#### Achievement
```typescript
{
  id: string
  userId: string
  achievementType: string
  unlockedAt: timestamp
}
```

### Performance Metrics

**Target Metrics:**
- Page Load: < 2 seconds
- Time to Interactive: < 3 seconds
- First Contentful Paint: < 1 second
- Lighthouse Score: > 90

**Optimization:**
- Code splitting
- Lazy loading
- Image optimization
- Caching strategy
- Minification

### Security Features

**Data Protection:**
- HTTPS only
- Data encryption at rest
- Secure WebSocket (WSS)
- No sensitive data in localStorage
- CSRF protection

**Privacy:**
- No third-party tracking
- No data selling
- No unnecessary permissions
- GDPR compliant (future)

### Browser Compatibility

| Browser | Minimum Version | Status |
|---------|----------------|--------|
| Chrome | 90+ | ✅ Fully Supported |
| Firefox | 88+ | ✅ Fully Supported |
| Safari | 14+ | ✅ Fully Supported |
| Edge | 90+ | ✅ Fully Supported |
| Opera | 76+ | ✅ Supported |
| Samsung Internet | 14+ | ✅ Supported |

### Mobile Compatibility

**Tested Devices:**
- iPhone 12 Pro (iOS 15+)
- Samsung Galaxy S21 (Android 11+)
- Google Pixel 5 (Android 12+)
- iPad Pro (iPadOS 15+)

**Responsive Breakpoints:**
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### API Rate Limits

**Weather API:**
- 60 calls/minute
- 1000 calls/day
- Cached for 10 minutes

**SpacetimeDB:**
- No hard limit
- Throttled on abuse
- Real-time sync

### Deployment

**Platform:** Vercel (recommended)
**Build Time:** ~2 minutes
**Deploy Time:** ~30 seconds
**Uptime Target:** 99.9%

### Version History

**v1.0.0 (Current)**
- Initial release
- Core tracking features
- Multi-user support
- Achievement system
- Educational content
- Weather integration
- Admin dashboard

**Upcoming (v1.1.0)**
- Data export (PDF/CSV)
- Advanced statistics
- Social features
- Push notifications
- Dark mode
- Internationalization

### System Requirements

**Minimum:**
- Device: Any smartphone/tablet/desktop
- RAM: 2GB
- Storage: 50MB
- Internet: 2G/3G (for weather)

**Recommended:**
- Device: Smartphone with 4"+ screen
- RAM: 4GB+
- Storage: 100MB
- Internet: 4G/WiFi

### Development

**Local Development:**
```bash
# Clone repository
git clone <repo-url>

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

**Environment Variables:**
```env
WEATHER_API_KEY=your_api_key
SPACETIME_DB_URL=your_db_url
NEXT_PUBLIC_APP_URL=your_app_url
```

---

## 📞 Kontak & Support

### Get Help

**Documentation:**
- Manual Book ini (update berkala)
- In-app tooltips
- FAQ section

**Community:**
- User forum (coming soon)
- Discord server (coming soon)
- Facebook group (coming soon)

**Direct Support:**
- Email: support@winducs.app
- Response: 1-2 business days
- Priority support: Pro users (future)

### Feedback

**We Value Your Input:**
- Feature requests
- Bug reports
- UX improvements
- Content suggestions

**Submit Feedback:**
- Email: feedback@winducs.app
- GitHub issues (if open source)
- In-app feedback form (coming soon)

### Social Media

**Follow Us:**
- Twitter: @winducs
- Instagram: @winducs
- LinkedIn: WINDU-CS

**Stay Updated:**
- Product updates
- Health tips
- Community highlights
- Feature announcements

---

## 📄 Legal & Privacy

### Terms of Service

**Usage:**
- Free for personal use
- No commercial redistribution
- No warranty provided
- Use at your own risk

### Privacy Policy

**Data Collection:**
- Personal: Name, age, weight (for calculation)
- Usage: App interactions, timestamps
- Technical: Device info, browser type

**Data Usage:**
- Only for app functionality
- No third-party sharing
- No marketing emails
- No data selling

**Your Rights:**
- Access your data
- Request deletion
- Export data (coming soon)
- Opt-out anytime

### Disclaimer

**Medical Disclaimer:**
- WINDU-CS is for general wellness
- Not a substitute for medical advice
- Consult healthcare professional for specific conditions
- Use recommendations as guidelines only

**Accuracy:**
- Calculations based on general formulas
- May not suit everyone
- Adjust based on personal needs
- Listen to your body

---

## 🙏 Acknowledgments

**Developed By:**
WINDU-CS Team

**Special Thanks:**
- Medical advisors for formula validation
- Beta testers for valuable feedback
- Open source community
- Weather API providers

**Powered By:**
- Next.js
- SpacetimeDB
- OpenWeatherMap
- Vercel

---

## 📚 Additional Resources

### Recommended Reading

**Hydration Science:**
- "Hydration for Health" - WHO Guidelines
- "Water, Hydration and Health" - Nutrition Reviews
- "Exercise and Fluid Replacement" - American College of Sports Medicine

**Health & Wellness:**
- General hydration guidelines
- Sports nutrition
- Elderly care hydration

### Related Apps

**Complementary Tools:**
- Fitness tracking apps
- Nutrition apps
- Sleep tracking
- Wellness platforms

### Medical Resources

**When to Seek Medical Help:**
- Severe dehydration symptoms
- Unusual thirst despite drinking
- Dark urine consistently
- Dizziness or confusion
- Medical conditions affecting hydration

**Hotlines:**
- Emergency: 119 (Indonesia)
- Health Info: 1500-567
- Poison Control: (021) 4250767

---

## 🎯 Quick Reference Card

### Daily Checklist

- [ ] Morning: Log 1-2 gelas air
- [ ] Before each meal: 1 gelas air
- [ ] Throughout day: Small sips reguler
- [ ] After exercise: Extra intake
- [ ] Evening: Check daily goal
- [ ] Before bed: 1 gelas air

### Quick Math

```
Target = Weight (kg) × 35ml
+ Age adjustment
+ Activity adjustment  
+ Weather adjustment

Example:
70kg × 35ml = 2,450ml base
Age 25 (+10%) = 2,695ml
Medium activity (+20%) = 3,234ml
Temp 32°C (+20%) = 3,881ml final
```

### Shortcuts

- **Quick Log:** Dashboard → 250/500/750ml buttons
- **Custom:** Dashboard → Custom → Input amount
- **History:** Tab 2 → Daily/Weekly/Monthly
- **Achievements:** Tab 3 → View badges
- **Education:** Tab 4 → Tips/Benefits/Myths
- **Profile:** Tab 5 → Edit/Reminder/Switch
- **Admin:** Welcome → Admin Login

### Support Quick Links

- Manual: This document
- FAQ: Page 25-27
- Troubleshooting: Page 27-29
- Contact: support@winducs.app

---

## 📖 Conclusion

Terima kasih telah menggunakan WINDU-CS! Aplikasi ini dirancang untuk membantu Anda mencapai hidrasi optimal dan meningkatkan kesehatan secara keseluruhan.

**Remember:**
- Konsistensi lebih penting dari kesempurnaan
- Setiap tetes air berkontribusi untuk kesehatan Anda
- Small steps lead to big changes
- Stay hydrated, stay healthy! 💧

**Next Steps:**
1. Complete your profile setup
2. Log your first water intake
3. Set daily reminder
4. Track for 7 days
5. Review your progress
6. Unlock achievements
7. Share with family
8. Make it a lifestyle!

**Keep Improving:**
- Weekly review your stats
- Adjust targets as needed
- Explore educational content
- Chase those achievements
- Build long streaks
- Inspire others

---

**WINDU-CS Team**
*Tetap Terhidrasi, Tetap Sehat* 🌱💧

Version 1.0 | Last Updated: 2024
© 2024 WINDU-CS. All rights reserved.

---

*End of Manual Book*