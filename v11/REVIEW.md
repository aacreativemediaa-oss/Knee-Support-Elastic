# REVIEW — Knee Support Elastic v11 (Format C: video siap, overlay sahaja)

Format ikut attachment "Format Edit Video V-Stepper" bahagian 9 (Format C), **warna kekal palet knee support** (hijau neon #39ff14, kuning #ffe600, putih, merah #ff3b30).

Sumber: video siap (Drive, 31.32 s, HEVC 1080×1920 60fps ≈ 18.3 Mb/s, VO −30.3 LUFS). Gambar, potongan, warna, tempoh dan audio **tidak diubah**. Tiada caption, tiada SFX (tidak diminta), tiada zoom/vignette/kilatan.

## Transkrip (VO)

> Korang pakai knee support ni, nak berdiri 10 jam pun takde hal punya. Itu sebabnya dekat belah kiri dan kanan ni, dia ada besi elastik tau. Bila saya lipat ni, dia fleksibel je. So ini akan bantu boost pergerakan korang, especially bila naik turun tangga tu. Dan dekat bahagian lutut ni pula, dia ada cushion silikon yang lembut ni. So bila korang melutut tu, kurang direct impact pada sendi tau. Nak pakai untuk bersukan boleh, nak pakai untuk harian pun boleh. Harga tengah murah tau sekarang, rugi tak grab. Korang boleh check size ikut sizing chart ni. Lepas tu korang check out je dekat beg kuning. Terima kasih.

Pembetulan whisper: "ni support" → *knee support*; "bagian" → *bahagian*; "Korang direct impact" → *kurang direct impact*; "pesukan" → *bersukan*; "bag kuning" → *beg kuning*.

## Overlay

| Masa | Elemen | Isi |
| --- | --- | --- |
| 0–3.64 (hingga potongan pertama) | **Hook** | Chip 30px "KNEE SUPPORT ELASTIC" · headline 75px 2 baris: "NAK BERDIRI 10 JAM?" (hijau neon) / "PAKAI KNEE SUPPORT NI" (putih), stroke hitam 6px · sub-headline 40px "TAKDE HAL PUNYA!" atas blok kuning condong, muncul pada *takde hal* (2.6 s) |
| 3.9–7.1 | **Infografik elastic band** | Garis kuning menyurih jalur elastic band (dijejak ikut produk) + label "Besi elastik kiri & kanan" |
| 7.6–22.9 | **Pills 30px** (y 480 / 552) | Lipat pun boleh · ✓ Fleksibel je → ✓ Boost pergerakan · Naik turun tangga → Bahagian lutut · ✓ Cushion silikon lembut → Bila melutut · ✓ Kurang impak pada sendi → ✓ Untuk sukan · ✓ Untuk harian |
| 22.9–25.4 | **Infografik tag harga** | "HARGA TENGAH / MURAH!" + cop merah "RUGI TAK GRAB!" |
| 25.4–27.4 | **Infografik sizing chart** | Label "Check size ikut sizing chart" + carta sebenar |
| 28.4–31.3 | **Pill CTA** | "Check out di beg kuning" (kuning) |

Teks tambahan (bukan dari VO): chip "KNEE SUPPORT ELASTIC".

Kualiti: H.264 CRF 14, 1080×1920, 60fps, bingkai sumber diekstrak sebagai PNG.

Contoh sebelum render: `samples/v11/contoh-v11.jpg`, `samples/v11/contoh-v11-hook.png`.

## Hasil render (diukur)

- `final/knee-support-elastic-v11_1080x1920_60fps.mp4` (Git LFS): H.264 CRF 14, 1080×1920, 60/1 fps, 31.33 s, video ≈ 26.8 Mb/s, AAC 48 kHz 192 kb/s, **105.7 MB**.
- Audio asal vs render: offset **0 sampel**, gain **0.9967 (−0.03 dB)**, baki −33.6 dB (tiada SFX) → audio asal kekal 100 %; −30.3 LUFS / puncak −10.8 dBFS (sama dengan sumber).
- SSIM berbanding sumber: **0.978** pada kawasan tanpa overlay (y 1300–1920, sepanjang video); 0.950 seluruh bingkai (termasuk overlay yang ditambah).
- Frame dari fail render (0, 3.0, 4.5, 5.5, 9.0, 13.0, 16.2, 19.4, 22.6, 24.8, 26.5, 31.3) disemak.
