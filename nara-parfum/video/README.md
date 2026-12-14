# NARA — Parfum Nusantara (Motion Graphic 1080×1920 · 30fps · 28s)

Proyek Remotion video motion graphic vertikal untuk **NARA Parfum Nusantara** (`Senja`, `Hujan`, `Malam`), dibangun elemen per elemen dan foto per foto mengikuti situs live [`nara-parfum/codex`](https://afzfdl-gif.github.io/index.html/nara-parfum/codex/).

## Spesifikasi Render
- **Resolusi:** `1080 × 1920` (9:16 vertikal)
- **Frame rate:** `30 fps` (`840 frames` = `28.00 detik`)
- **Codec:** H.264 (`yuv420p`, CRF 18) + AAC Stereo `48 kHz`
- **File video hasil:** `nara-parfum-motion.mp4`

## Struktur Timeline (Hook → Babak 1 Website → Morph → Babak 2 Produk → Lockup)
| Detik | Frame | Adegan & Permainan Kamera |
|---|---|---|
| `0.0–2.3s` | `0–70` | **Hook Perbandingan:** Video lama buatan GPT (`public/gpt-old-video.mp4`) + tipografi kinetik per kata *"Masih buat video AI kaya gini?"* + stempel kritik |
| `2.3–4.0s` | `70–120` | **Morph 3D Kontinu:** Kartu landscape menekuk & ber-morph menjadi preview 3D UI NARA dengan foto botol/bahan asli + *"Gimana kalo buatnya kaya gini."* |
| `4.0–5.5s` | `120–165` | **Masalah:** *"Parfum lokal, gitu-gitu aja?"* + 3 botol generik abu-abu muncul satu-satu, dicoret merah, lalu jatuh gravitasi |
| `5.5–7.0s` | `165–210` | **Reveal UI 3D:** Kartu web NARA naik dari bawah dengan pull-back kamera 3D & koreksi roll `15° → 0°` frontal + *"Kenalin, NARA."* |
| `7.0–10.0s` | `210–300` | **Checklist 3 Varian + Parallax:** Kartu checklist melayang di depan UI web; centang *Senja*, *Hujan*, *Malam* satu-satu sambil mengganti palet, harga, foto botol, dan 3 foto bahan secara live |
| `10.0–12.0s` | `300–360` | **Ketahanan:** Progress bar *"Tahan 12 jam"* naik `0% → 100%` di dalam kartu dengan konfirmasi `TERUJI ✓` |
| `12.0–14.0s` | `360–420` | **Settle UI Utuh:** Pull-back frontal *"Tiga wangi Nusantara. / Satu botol."* |
| `14.0–15.0s` | `420–450` | **Transisi Shared-Element:** Zoom-blur push-in menembus botol Senja di dalam kartu UI hingga mengunci botol produk hidup Babak 2 |
| `15.0–18.0s` | `450–540` | **Hero Produk Senja:** Push-in perlahan, kabut hangat di dasar botol, orbit 3D foto asli *Bergamot*, *Melati*, *Cendana* + *"Wangi tanah air, dibotolkan pelan-pelan."* |
| `18.0–21.0s` | `540–630` | **Meter Lingkaran 12 Jam:** Scene terkunci statis; gelombang cairan amber & ring SVG naik `0 → 12 jam tahan lama`, disambung **Circle-Wipe** radial dari pusat meter |
| `21.0–24.0s` | `630–720` | **50 ml & 3 Varian:** Angka raksasa *"50 ml"*, outline *"3"* besar di latar, 3 botol + dot varian pop berurutan + *"3 varian. Rp179–219rb."* |
| `24.0–26.4s` | `720–792` | **Piramida Aroma:** Latar krem bersih dengan jalur garis lengkung SVG menghubungkan *Top — Bergamot* → *Heart — Melati* → *Base — Cendana* |
| `26.4–28.0s` | `792–840` | **End Card Lockup:** Wordmark besar *NARA*, trio botol, link demo `afzfdl-gif.github.io/index.html/nara-parfum/codex`, `WA 0821-1748-8321`, dan file asli `logo-bz.png` |

## Menjalankan Lokal
```bash
npm install
python scripts/make_sfx.py
npx remotion studio src/index.ts
npx remotion render src/index.ts Nara out/nara-parfum-motion.mp4 --codec=h264 --audio-codec=aac
```
