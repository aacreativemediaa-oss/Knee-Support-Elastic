# REVIEW — Knee Support Elastic v12 (Format C: video siap, overlay sahaja)

Format C dari attachment "Format Edit Video V-Stepper" (bahagian 9), warna kekal palet knee support (hijau neon #39ff14, kuning #ffe600, putih, merah #ff3b30) — sama seperti v11.

Sumber: video siap (Drive, 38.35 s, HEVC 1080×1920 60fps ≈ 17.7 Mb/s, VO −28.2 LUFS). Gambar, potongan, warna, tempoh dan audio **tidak diubah**. Tiada caption, tiada SFX (tidak diminta).

## Transkrip (VO)

> Lepas sarung knee support ni, berdiri 10 jam pun lutut korang tak rasa lenguh tau. Sebab dekat bahagian tepi ni, dia ada spring sokongan macam ni. Tengok macam keras je kan? Tapi korang jangan risau, dia fleksibel sangat. Tak rasa keras besi pun bila korang pakai. Bila saya lipat ni, nampak tak? Dia lantun semula kan? Beza dengan knee support biasa yang lembik ni. Sebab tu nak berdiri lama, nak berjalan jauh, ataupun nak naik turun tangga pun, lutut korang steady je. Siap ada cushion silikon dekat kepala lutut ni. So korang nak melutut kat lantai pun, selesa sangat. Tak beri impact pun. Hujung tahun ni harga tengah murah tau. Rugi sangat korang tak grab. Korang tekan beg kuning kat bawah ni, dan check out sekarang.

Pembetulan whisper: "jenis support" / "ni support" → *knee support*; "lengoh" → *lenguh*; "jebek kuning" → *beg kuning*.

## Overlay

| Masa | Elemen | Isi |
| --- | --- | --- |
| 0–4.22 (hingga potongan pertama) | **Hook** | Chip 30px "KNEE SUPPORT ELASTIC" · headline 75px: "BERDIRI 10 JAM PUN" (hijau neon) / "LUTUT TAK LENGUH!" (putih, gegar pada *lenguh*) · sub-headline 40px "LEPAS SARUNG KNEE SUPPORT NI" atas blok kuning condong (muncul pada *sarung*) |
| 4.0–10.4 | **Infografik spring sokongan** | Label berubah ikut VO: "Spring sokongan di tepi" → "Nampak keras je?" → "✓ Tapi fleksibel sangat!"; garis kuning menyurih jalur elastic band pada pandangan depan (6.7–9.7 s, dijejak) |
| 11.1–15.5 | Pills | ✓ Tak rasa keras besi → Lipat pun boleh / ✓ Lantun semula |
| 15.5–17.4 | **Infografik VS** | Atas skrin belah: "✓ Ada spring" vs "✗ Biasa, lembik" + bulatan VS |
| 18.0–22.9 | Pills | Berdiri lama / Berjalan jauh / Naik turun tangga (y 480/552/624) → semua bertukar hijau ✓ pada *steady* |
| 22.9–25.4 | **Infografik silicone cushion** | Label "Cushion silikon di kepala lutut" + bulatan kuning di sekeliling cushion (dijejak) |
| 26.3–29.3 | Pills | Melutut kat lantai / ✓ Selesa sangat / ✓ Tak beri impact |
| 29.3–32.6 | **Infografik tag harga** | Chip "Hujung tahun ni!" · tag "HARGA TENGAH / MURAH!" (kotak 320×162, tulisan di tengah kotak) · cop merah "RUGI SANGAT TAK GRAB!" |
| 33.1–38.3 | Pills CTA | Tekan beg kuning ↓ (kuning) / Check out sekarang (hijau) — hingga akhir |

Teks tambahan (bukan dari VO): chip "KNEE SUPPORT ELASTIC"; label VS "✓ Ada spring".

Kualiti: H.264 CRF 14, 1080×1920, 60fps, bingkai sumber diekstrak sebagai PNG.

Contoh sebelum render: `samples/v12/contoh-v12.jpg`, `samples/v12/contoh-v12-hook.png`.

## Hasil render (diukur)

- `final/knee-support-elastic-v12_1080x1920_60fps.mp4` (Git LFS): H.264 CRF 14, 1080×1920, 60/1 fps, 38.35 s, video ≈ 29.3 Mb/s, AAC 48 kHz 192 kb/s, **141.3 MB**.
- Audio asal vs render: offset **0 sampel**, gain **0.9968 (−0.03 dB)**, baki −33.0 dB (tiada SFX) → audio asal kekal 100 %; −28.2 LUFS / puncak −10.8 dBFS (sama dengan sumber).
- SSIM berbanding sumber: **0.990** pada kawasan tanpa overlay (y 1300–1920, sepanjang video); 0.970 seluruh bingkai (termasuk overlay).
- Frame dari fail render (0, 3.0, 5.3, 8.6, 10.0, 14.8, 16.6, 22.6, 25.0, 28.8, 31.8, 38.32) disemak.
