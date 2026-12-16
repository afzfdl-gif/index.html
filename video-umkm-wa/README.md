# B&Z Web Studio — Video UMKM WA (`1080×1920` · `30fps` · `15.0s`)

Video motion graphic vertikal **15.0 detik** (`450 frame @ 30fps`), satu kamera 3D kontinu, nol hard cut, gabungan gaya **@ab.workss** (`0–8s`) dan **Addx Studio** (`8–15s`), dengan `public/logo-bz.png` asli tanpa digambar ulang dan SFX organik jarang tanpa VO.

## Spesifikasi
- **Resolusi:** `1080 × 1920` (9:16 vertikal)
- **Frame rate & Durasi:** `30 fps` · `450 frame` (`15.00 detik`)
- **Codec:** H.264 (`yuv420p`, CRF 18) + AAC Stereo `48 kHz`
- **File hasil:** `video-umkm-wa.mp4`

## Struktur 4 Babak Menyambung (0–15 Detik)
| Rentang | Frame | Referensi Gaya | Naskah Layar (Persis) |
|---|---|---|---|
| `0–5s` | `0–150` | **@ab.workss** | *"UMKM lu masih ngandelin WA doang?"* (`WA` aksen oranye) + panah oranye diagonal + label chat `'Menu?'`, `'Harga berapa?'`, `'Lokasi di mana?'`, `'Bisa order?'` |
| `5–8s` | `150–240` | **@ab.workss → Morph** | Label kesedot ke wadah oranye bercahaya + *"Menu, harga, lokasi, order. Semua berantakan di chat."* → morph/shrink/blur ke latar gelap premium |
| `8–12s` | `240–360` | **Addx Studio (detik 3+)** | Grid kartu UI gelap, ikon garis `Menu`, `Harga`, `Lokasi`, `Order` menyala satu-satu dengan glow + *"Pindahin ke website. Rapi, cepat, kelihatan profesional."* |
| `12–15s` | `360–450` | **Addx Convergence → B&Z** | Grid menyatu ke lockup asli `logo-bz.png` + *"B&Z Web Studio"* + *"Website jadi 48 jam, mulai 200 ribu."* + *"WA 0821-1748-8321"* |

## Menjalankan Lokal
```bash
npm ci
npm run sfx
npm run typecheck
npm run render
```
