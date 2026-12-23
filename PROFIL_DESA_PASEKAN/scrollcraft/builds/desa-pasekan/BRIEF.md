# ScrollCraft Brief: Profil Lengkap Desa Pasekan (Kabupaten Indramayu)

Status: Interviewed (user answered 4 core creative direction questions; content & verified data sourced directly from existing `index.html` and `image/` assets).

## 1. The Eight Brief Topics

1. **Vibe (3-5 words):** Civic Pemerintahan Modern, bersih, berwibawa, ramah baca (WCAG AA), biru layanan (#1E40AF) & aksen hijau agraris (#16A34A).
2. **Scroll Journey (user sequence):** Beranda (Hero lanskap sawah Indramayu berlapis) -> Sambutan Kuwu Andi Suwandi & Visi MANTAP -> Profil & Sejarah 1882 (10 Kuwu) -> Geografi, Batas Wilayah & Peta Interaktif -> Struktur Pemerintahan & BPD -> Potensi UMKM (Jamu Tradisional Faiz & Budidaya Ikan Lele) -> Demografi, Potensi Lahan, Sarana & Kelembagaan -> Kolofon Penutup.
3. **Energy Curve:** Tenang dan lapang di pembuka lanskap pagi -> hangat dan dekat di Sambutan -> kontemplatif & mendalam di latar biru tua Sejarah 1882 -> jernih & terstruktur di Geografi dan Pemerintahan -> hidup & menggugah di Etalase UMKM -> memuncak dengan padat dan interaktif di Dasbor Demografi & Lahan -> mantap dan tuntas di penutup.
4. **Feeling Curve & Peak:** Lihat bagian di bawah.
5. **Signature Move:** **Jejak Wilayah Desa Pasekan** (persistent territory trace rail di sisi layar yang merekam bab yang telah dilalui, menampilkan telemetri nyata tiap bab seperti elevasi 8 mdpl, tahun 1882, luas 747,70 Ha, 3.566 jiwa, sekaligus menjadi navigasi instan antar bab), berpadu dengan Dasbor Data Interaktif & Galeri UMKM.
6. **Aesthetic Family:** Civic Editorial (Chaptered Editorial Interaktif), bersih, kontras tinggi, aksesibel, bukan dark-agency atau cream-and-brass generik.
7. **Structure Fork:** Distinct Editorial Chapters (bab-bab tegas dengan bidang warna bersih dan batas tipis presisi, bukan satu video flythrough terus-menerus).
8. **Assets:**
   - Foto asli (dipertahankan & diaudit seluruhnya): `kuwu-andi.jpeg`, `struktur organisasi.png`, 6 poster produk `image/jamu/*.jpeg` (Jamu Tradisional Faiz), 2 foto kolam `image/lele/*.jpeg`.
   - Aset baru untuk Hero berlapis (dimensional depth): 3 plane fotografi lanskap pagi persawahan Indramayu (`pasekan-sky-bg`, `pasekan-paddy-mid` alpha cutout, `pasekan-stalks-fg` alpha cutout).

## 2. Feeling Curve

1. **Ketenangan & Kebanggaan** | Hero berlapis 3 bidang persawahan pagi Indramayu (`parallax` multi-plane) yang memisahkan langit, hamparan sawah, dan daun padi latar depan.
2. **Kepercayaan & Kedekatan** | Spread editorial asimetris Sambutan Kuwu Andi Suwandi, pemecahan interaktif akronim MANTAP, dan 6 Misi dalam tata letak tipografi bersih (`flow` + `in`).
3. **Rasa Hormat & Kontinuitas** | Bab Sejarah 1882 berlatar biru malam (#0B1B3D) dengan rel garis waktu horizontal 10 Kuwu (`pan`).
4. **Orientasi & Keterhubungan** | Transisi tirai (`reveal`) menuju kompas batas wilayah interaktif, jarak orbitasi, dan Peta Google Maps Desa Pasekan.
5. **Transparansi & Akuntabilitas** | Direktori aparatur & BPD interaktif dengan filter jabatan, pencarian cepat, dan penampil bagan SOTK resolusi penuh (`flow` interactive).
6. **Apresiasi & Antusiasme** | Etalase UMKM Jamu Tradisional Faiz (pemilih 6 varian 4:5 utuh) dan Budidaya Ikan Lele dengan interaksi sentuh halus (`tilt`), lightbox layar penuh, dan tautan GPS langsung.
7. **Keyakinan & Pemahaman Utuh (PEAK)** | Dasbor Demografi & Potensi Lahan interaktif: angka resmi 2025 berhitung naik (`count`: 3.566 jiwa, 1.220 KK, 747,70 Ha, 618,27 Ha sawah) dengan tab eksplorasi data + visualisasi SVG animatif (Usia, Pendidikan, Mata Pencaharian, Lahan, Sarana & Kelembagaan).
8. **Kejelasan & Kepastian (Resolve)** | Kolofon resmi Pemerintah Desa Pasekan yang berdiri mantap dengan alamat, tautan rute Maps, dan navigasi cepat.

## 3. The Peak & Tell-Someone Sentence

- **Peak:** Bab Demografi, Potensi Lahan & Fasilitas (Bab 7) beserta Jejak Wilayah yang mencapai titik lengkap 100%, di mana pengunjung langsung mengeksplorasi data nyata 3.566 warga dan 618,27 Ha sawah dalam grafik interaktif yang hidup.
- **Tell-someone sentence:** "Ini situs profil desa yang dibuka dengan hamparan sawah berlapis yang bergerak halus saat di-scroll, lalu mencatat jejak perjalanan kita dari sejarah 1882 sampai dasbor data penduduk dan UMKM yang benar-benar bisa diklik dan dijelajahi."

## 4. Hero Layer Contract

| Plane | Asset | Independent Movement | Contact & Occlusion Rule |
|---|---|---|---|
| Far Environment | `image/hero/pasekan-sky-bg.webp` | Slowest (`0.18x` parallax) | Clean morning Indramayu sky and distant horizon; zero extracted foreground baked in |
| Midground | `image/hero/pasekan-paddy-mid.webp` (real alpha) | Moderate (`0.42x` parallax) | Lush green rice fields & irrigation canal solid to bottom edge; rises gently behind foreground |
| Typography & Controls | Semantic HTML `<h1>`, subhead, CTA, real 3-metric bar | Stable `1x` inside safe upper-left/center sky zone | Full 4.5:1+ contrast against light/sky plate with localized subtle protective scrim sibling; never hidden by foreground |
| Near Foreground | `image/hero/pasekan-stalks-fg.webp` (real alpha) | Fastest (`0.78x` + subtle fine-pointer shift) | Left/right rice leaves & golden panicles with deep center valley dip so headline & midground stay clear |
| Floor Transition | CSS gradient blend to `#F4F7FC` | Fixed to hero bottom edge | Hides bottom plane clip seamlessly at every scroll position |

## 5. Score Table (Chaptered Editorial Grammar)

| Beat | Device Family | Ground | Why This One |
|---|---|---|---|
| 1. Pembuka Wilayah | `parallax` (multi-plane layered hero) | Sky photography -> `#F4F7FC` | Spatial depth of Indramayu landscape immediately anchors sense of place |
| 2. Sambutan & Visi MANTAP | `flow` + `in` stagger | `#FFFFFF` | Editorial reading pace for Kuwu welcome & MANTAP manifesto |
| 3. Sejarah 1882 (10 Kuwu) | `pan` (lateral timeline rail) | `#0B1B3D` (deep civic navy) | Horizontal travel naturally reads as 140+ years of leadership continuity |
| 4. Geografi & Peta | `reveal` (`up` clip-path) | `#F4F7FC` | Spatial shift from historical past to physical territory & live map |
| 5. Pemerintahan & BPD | `flow` + interactive filter/search | `#FFFFFF` | Administrative utility belongs in fast scannable flow, never slow pinning |
| 6. Potensi UMKM | `tilt` + interactive product switcher & lightbox | `#EFF6FF` | Tactile inspection of real Jamu variants and Lele ponds |
| 7. Demografi & Lahan (PEAK) | `count` + sticky/interactive data dashboard | `#FFFFFF` + `#0F1D40` highlight panel | Real 2025 statistics bloom and become explorable across 5 tabs |
| 8. Kolofon Penutup | Resolved static masthead | `#0B1B3D` | Clean civic resolution with direct Maps CTA and village attribution |

- Distinct device families: 6 (`parallax`, `flow`+`in`, `pan`, `reveal`, `tilt`, `count`)
- Consecutive repeats: 0
- Grammar bans honored: no `scrub` video, no `drift`, no `spotlight`, no `magnet`, no `01 / 06` counters, no scroll cues, no em dashes.
