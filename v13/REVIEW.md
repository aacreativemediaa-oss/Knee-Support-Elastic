# REVIEW — Knee Support Elastic v13 (Format Editing VO: hook + infografik)

Format: attachment "Format Editing VO" (Disember 2026). Tambah **headline hook** dan **panel infografik** sahaja. Tiada caption, tiada SFX, tiada muzik. Gambar, potongan, warna dan kelajuan video asal tidak diubah. Audio asal di-mux terus (stream copy).

Sumber: Drive `1g65ePvDuw1g7xydAEa_j8TCo5qf7f52T`. Fail: HEVC 1080×1920, 57.83 s, 60 fps, kecuali bahagian letterbox 11.43–15.00 s (30 fps). Audio: AAC 44.1 kHz stereo.

## Transkrip (VO)

> Kalau korang rajin pergi travel, korang wajib bawa knee compression ni. Yang ni knee support biasa yang korang selalu guna. Tengok bila aku lipat ni, dia lembik je kan. Dan yang ni version terbaru tau. Nampak tak beza dia? Bila aku lipat tu, dia pantul balik ke bentuk asal. Dekat bahagian tepi kiri dan kanan ni, dia ada spring besi yang fleksibel tau. Sebab tu bila korang naik turun tangga, ataupun banyak berjalan kan, besi elastik ni akan bantu boost pergerakan korang dan pastikan lutut korang tu stable sewaktu bergerak. So bila aku melompat ni pun, rasa ringan dan mudah je. Kurang effort dan jimat banyak tenaga tau. Dan dekat bahagian lutut ni pula, dia ada silikon lembut yang bentuk bulat ni. So ni akan bagi cushion dan lock sendi lutut korang tu. Kalau korang nak melutut kat lantai pun, tak sakit dah lepas ni. Nampak kain ni macam tebal kan? Tapi sebenarnya sangat breathable tau. Korang nak pakai seharian pun memang selesa je. Sangat sesuai untuk korang yang kerap travel dan kerja banyak bergerak tu. Kalau korang tak sure size, korang boleh komen berat badan. Nanti aku akan recommend size yang cun. So sebelum size korang habis, korang boleh check out dekat link bawah ni.

Pembetulan transkrip:
- "ni compression ni" → *knee compression ni*
- "ni ni support biasa" → *knee support biasa*
- "bagian" → *bahagian*
- "Korang effort" → *Kurang effort*

## Hook

0–3.25 s. Anton 74px, 2 baris, putih dengan outline hitam, top 166px. Teks: "RAJIN PERGI **TRAVEL**? / **WAJIB BAWA** NI!". Kata kunci kuning #FFE600 berdenyut pada *travel* (0.74 s) dan *wajib bawa* (1.76 s).

## Panel

Semua panel pada satu level: top y = 1110, ikut pembetulan pengguna. Saiz: chip 20px, tajuk 34px, pill 30px, tile 30px, label kecil 20px. Satu panel pada satu masa. Panel masuk pada perkataan VO dan fade keluar 0.22 s sebelum panel seterusnya.

| Masa (s) | Jenis | Isi |
| --- | --- | --- |
| 3.94–12.95 | Lama → baru | BIASA VS TERBARU · BIASA ("✗ LEMBIK" 6.78) → TERBARU (8.40) ("✓ PANTUL BALIK" 11.92) |
| 13.74–17.50 | Chip + tajuk | TEPI KIRI & KANAN · Ada **SPRING BESI** fleksibel |
| 17.50–20.12 | Tajuk + pill | BILA KORANG · Naik turun **TANGGA** · Banyak berjalan (19.10) |
| 20.12–25.93 | Tajuk + pill ✓ | BESI ELASTIK · Bantu **BOOST** pergerakan · ✓ Lutut stable bila bergerak (24.16) |
| 26.28–31.66 | Tajuk + pill ✓ | BILA MELOMPAT · Rasa **RINGAN** & mudah · ✓ Kurang effort, jimat tenaga (29.36) |
| 33.20–37.78 | Grow panel | BAHAGIAN LUTUT · **SILIKON LEMBUT** bentuk bulat · ✓ Bagi cushion (35.44) · ✓ Lock sendi lutut (36.33) |
| 38.10–40.94 | Chip + tajuk | NAK MELUTUT KAT LANTAI? · **TAK SAKIT** dah lepas ni |
| 41.48–46.32 | Lama → baru + pill | KAIN NI · MACAM TEBAL → BREATHABLE (43.30) · ✓ Pakai seharian pun selesa (44.70) |
| 46.72–49.72 | Tajuk + pill ✓ | SANGAT SESUAI UNTUK · Yang kerap **TRAVEL** · ✓ Kerja banyak bergerak (48.40) |
| 50.42–54.58 | Tajuk + pill ✓ | TAK SURE SIZE? · **KOMEN** berat badan · ✓ Aku recommend size yang cun (53.00) |
| 55.20–57.83 | Chip + tajuk | SEBELUM SIZE HABIS! · **CHECK OUT** kat link bawah ↓ |

Teks tambahan yang bukan dari VO: chip "BIASA VS TERBARU", chip "KAIN NI".

## Hasil (diukur)

- `final/knee-support-elastic-v13_1080x1920_60fps.mp4` (Git LFS).
- Video: H.264 High, CRF 12, 1080×1920, 60/1 fps, 3470 frame, ≈ 37.1 Mb/s. Frame video sumber diekstrak sebagai PNG.
- Audio: AAC asal, stream copy dengan +faststart. Saiz fail 269.0 MB.
- MD5 audio sama 100% dengan asal, pada dua peringkat:
  - paket: `5697b4f52046fc9708d4854e1ae0d6df`
  - PCM decode: `ece30d4ae5bb026247b02102d5be3a70`
- Penyelarasan frame: 30 titik (0.5–57.3 s), offset −3…+3. **+0 terbaik di semua titik.** Pada 12.25 s dan 14.20 s (bahagian 30 fps), +0 seri dengan ±1 kerana frame sumber berulang.
- SSIM berbanding sumber:
  - kawasan tanpa overlay (y 1350–1920): **0.993**
  - seluruh frame: 0.980 (termasuk overlay)
- Frame dari fail akhir disemak: 0.05, 1.9, 3.3, 9.0, 12.3, 16.0, 24.9, 30.6, 36.8, 41.0, 45.3, 49.2, 53.6, 57.8 s.
