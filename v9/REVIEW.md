# REVIEW — Knee Support Elastic v9 (video siap + hook, pills, SFX)

Sumber: video yang sudah siap disunting (Drive "New Task", 42.70 s, HEVC 1080×1920 60fps ≈ 18 Mb/s, audio VO −28.6 LUFS). **Tiada perubahan** pada gambar, potongan atau audio asal (volume 100 %). Hanya ditambah:

- **Headline hook** (Anton): sub hook **40px** "BERDIRI LAMA / JALAN 10,000 LANGKAH SEHARI?" + hook **75px** sebaris "LUTUT BOLEH INJURED!" — dari frame 0 hingga 5.3 s; bertukar merah + gegar pada *injured* (4.54 s). Blok pada y = 270 (zon selamat TikTok).
- **Pills** (Montserrat 800, **35px**), setiap satu muncul pada ayat VO yang disebut, dipegang ≥ 1.4 s, **sebaris dengan hook** (y ≈ 320; baris kedua 410), dalam zon selamat TikTok:
  Pakai knee support ni → Bukan sekadar compression → Spring sokongan kiri & kanan → Spring fleksibel → Kembali ke bentuk asal → Bantu pergerakan lutut → Naik tangga → Lutut rasa lebih ringan → Sejuk & breathable → Selesa pagi sampai petang → Kerja ✓ / Sukan ✓ → Ikut sizing chart → Komen berat badan / Kami cadangkan saiz → Harga tengah murah! → Tekan beg kuning ↓ / Check out sekarang.
- **SFX** (sintesis, perlahan di bawah VO): impact pada hook, zap pada *injured*, whoosh pada 8 potongan asal video (dikesan automatik: 9.25, 11.76, 13.86, 17.30, 20.10, 24.35, 29.30, 37.22 s), pop setiap pill, ding pada *fleksibel* & *kembali ke bentuk asal*, cha-ching pada *murah*, impact pada *check out*.

Kualiti: render pada bitrate yang sama dengan sumber (≈ 18 Mb/s), 1080×1920, 60fps; bingkai video diekstrak sebagai PNG (tanpa mampatan JPEG).

Contoh sebelum render: `samples/v9/contoh-v9.jpg`, `samples/v9/contoh-v9-frame0-hook.png`.

## Hasil render (diukur)

- `v9/renders/knee-support-elastic-v9_1080x1920_60fps.mp4`: H.264 1080×1920, 60/1 fps, 42.70 s, video ≈ 17.7 Mb/s (sumber 18.1 Mb/s HEVC), AAC 48 kHz 192 kb/s, **95.8 MB**.
- Audio asal vs render: offset **0 sampel**, gain **0.9973 (−0.02 dB)** → audio asal kekal 100 %; keseluruhan −28.5 LUFS (sumber −28.6), puncak −10.0 dBFS (sama).
- Kualiti: perbandingan crop 1:1 sumber vs render disemak — tiada kehilangan butiran yang ketara.
- Frame dari fail render (0, 4.6, 6.6, 11.8, 16.4, 23.5, 28.9, 35.9, 38.5, 42.68) disemak; pills sebaris dengan hook.
- Bunyi diukur, bukan didengar.
