# REVIEW — Knee Support Elastic v10 (video siap + hook, pills, SFX)

Sumber: video yang sudah siap disunting (Drive "New Task", 37.37 s, HEVC 1080×1920 60fps ≈ 18 Mb/s, audio VO −29.4 LUFS). **Tiada perubahan** pada gambar, potongan atau audio asal (volume 100 %). Hanya ditambah (susunan sama seperti v9):

- **Headline hook** (Anton): sub hook **40px** "SUKA TRAVEL / JALAN 10,000 LANGKAH SEHARI?" + hook **75px** sebaris "WAJIB STANDBY NI!" — frame 0 hingga 6.9 s; hook melantun dan bertukar hijau pada *wajib* (5.08 s). Blok pada y = 270 (zon selamat TikTok).
- **Pills** (Montserrat 800, **35px**), **sebaris dengan hook** (y ≈ 320; baris kedua 410), setiap satu pada ayat VO yang disebut, dipegang ≥ 1.4 s:
  Bukan setakat compression → Ada spring sokongan → Kiri & kanan → Besi flexible je → Pantul semula ke bentuk asal → Boost pergerakan / Naik tangga ✓ → Sejuk & breathable → Selesa pagi sampai petang → Ikut size chart → Komen berat badan / Kami bantu recommend size → Harga tengah murah! / Grab cepat di beg kuning ↓.
- **SFX** (sintesis) — **lebih perlahan ≈ 40 % berbanding v9** (permintaan): impact pada hook, zap pada *wajib*, whoosh pada potongan asal video (8.93, 10.03, 12.39, 17.69, 20.80, 22.25, 32.62 s), pop setiap pill, ding pada *flexible* & *bentuk asal*, cha-ching pada *murah*, impact pada *grab*.

Kualiti: render pada bitrate hampir sama dengan sumber (≈ 17.5 Mb/s), 1080×1920, 60fps; bingkai video diekstrak sebagai PNG.

Contoh sebelum render: `samples/v10/contoh-v10.jpg`, `samples/v10/contoh-v10-frame0-hook.png`.

## Hasil render (diukur)

- `v10/renders/knee-support-elastic-v10_1080x1920_60fps.mp4`: H.264 1080×1920, 60/1 fps, 37.37 s, video ≈ 18.0 Mb/s (sumber 17.9 Mb/s HEVC), AAC 48 kHz 192 kb/s, **85.1 MB**.
- Audio asal vs render: offset **0 sampel**, gain **0.9967 (−0.03 dB)** → audio asal kekal 100 %; keseluruhan −29.4 LUFS dan puncak −9.2 dBFS (sama dengan sumber). Baki bukan-VO (SFX) −17.9 dB berbanding VO (v9: −14.7 dB) → SFX lebih perlahan.
- Frame dari fail render (0, 5.3, 7.8, 11.0, 16.9, 20.7, 22.6, 25.0, 32.8, 35.3, 37.34) disemak.
- Bunyi diukur, bukan didengar.
