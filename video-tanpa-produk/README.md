# Fazrul · B&Z — Motion Graphic Tanpa Produk (`1080×1920` · `30fps` · `20.0s`)

Video motion graphic vertikal **tanpa menampilkan produk apa pun**, satu kamera 3D kontinu, nol hard cut, spring/overshoot/settle + stagger per elemen, SFX organik dari stok, dan `public/logo-bz.png` asli tanpa digambar ulang.

## Spesifikasi
- **Resolusi:** `1080 × 1920` (9:16 vertikal)
- **Frame rate & Durasi:** `30 fps` · `600 frame` (`20.00 detik`)
- **Codec:** H.264 (`yuv420p`, CRF 18) + AAC Stereo `48 kHz`
- **File hasil:** `video-tanpa-produk.mp4`

## Naskah Final & Struktur 4 Babak Menyambung (0–20 Detik)
| Rentang | Frame | Referensi Gaya | Naskah Layar (Persis) |
|---|---|---|---|
| `0–4s` | `0–120` | **Addx Studio** | *"Lu tau ga video ini dibuat pake apa? After Effects? Bukan."* |
| `4–10s` | `120–300` | **illdari + Calbby** | *"Video ini dibuat dengan AI, bro."* (search-bar morph 3D + 1 SFX organik per aksi UI) |
| `10–16s` | `300–480` | **Kenyset + Sovra** | *"Hi, kenalin, gw Fazrul."* (bentuk abstrak 3D morph/shrink/blur sinkron beat `120 BPM`) |
| `16–20s` | `480–600` | **Miles Holden** | Sketsa garis konstruksi → lockup asli `logo-bz.png` + *"Bikin konten & produk digital pakai AI, tanpa tampil wajah."* |

## Menjalankan Lokal
```bash
npm install
npm run sfx
npm run typecheck
npm run render
```
