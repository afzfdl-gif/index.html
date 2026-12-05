# Tugas untuk agent Antigravity: Video Presentasi Forma-BZ (motion graphics)

Buat video vertikal 9:16 (1080x1920), 22 detik, gaya video referensi Vela Health
(kreator @faiqarsa23): background alabaster terang (#F5F3EE), transisi SEAMLESS
whip-pan & morph antar scene (tanpa fade kaku), elemen UI masuk satu per satu
dengan easing overshoot halus (spring), tipografi bersih, aksen hijau #00A870.

## Aset (folder assets/)
Elemen UI ASLI hasil crop dari website Forma-BZ (afzfdl-gif.github.io/index.html/forma-bz):
navbar.jpg, judul.jpg, kartu1.jpg (Bio-Link Rp 200rb), kartu2.jpg (Landing Page Rp 500rb),
kartu3.jpg (Company Profile Rp 1jt), tambahan.jpg, kembali.jpg, headline.jpg,
demogrid.jpg, form.jpg, forma-hero.jpg, forma-layanan.jpg (screenshot penuh).

## Struktur scene
1. (0-2 dtk) Panggung panel hitam membulat mekar dari pill di tengah background alabaster.
   Navbar meluncur masuk dari atas.
2. (2-4 dtk) Panel abu "Layanan & Harga" slide-up; judul masuk dari kiri.
3. (4-9 dtk) Kartu harga masuk satu-satu bergantian dari kiri/kanan (whip + overshoot):
   kartu1 -> kartu2, lalu scroll-whip vertikal ke kartu3 + tambahan + kembali.
4. (9-14 dtk) Whip horizontal: headline hero masuk, grid demo pop-in staggered.
5. (14-18 dtk) Panel form "Kirim rencanamu!" naik dari bawah.
6. (18-22 dtk) Pull-back halus; teks penutup: "Website UMKM jadi 48 jam" +
   "Chat WA 0821-1748-8321".

## Cara render (pilih yang tersedia)
- Prioritas: Remotion (React) dengan spring() & interpolate() untuk easing natural,
  render ke MP4 H.264. Musik/SFX: whoosh tiap whip, pop tiap elemen masuk.
- Alternatif: HTML+CSS/JS animation direkam via Playwright/Chromium ke video.
Jangan pakai fade hitam antar scene. Jaga safe-zone TikTok (teks penting tidak
di 250px terbawah). Output akhir: presentasi-forma-bz.mp4

## Catatan repo
Aset gambar tersimpan sebagai teks base64 di folder assets-b64/ (batasan push GitHub).
Jalankan dulu: bash decode-assets.sh  (mengembalikan assets/*.jpg), baru kerjakan tugas di atas.
