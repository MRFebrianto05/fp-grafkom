# Referensi Bangunan

> Claude: baca file ini sebelum memodelkan atau mengubah bentuk bagian mana pun.
> Angka di file ini lebih diutamakan daripada kesan dari gambar. Jika bertentangan, tanyakan dulu.
> Gambar di folder ini adalah **render 3D buatan orang lain**, dipakai hanya untuk memahami bentuk.

---

## A. Bale Tani

### Gambar
| File | Sudut pandang | Yang perlu diperhatikan |
|---|---|---|
| `bale-tani/bale-tani_front-view.png` | Depan | Siluet atap (bagian atas curam, bagian bawah lebih landai), pintu di tengah, tinggi pondasi |
| `bale-tani/bale-tani_side-front-view.png` | Samping-depan | Atap menjorok lebih rendah di bagian depan, ujung gable kecil di puncak, panjang bangunan |
| `bale-tani/bale-tani_back-view.png` | Belakang | Pondasi tinggi dan masif, bentuk atap dari belakang |

| `bale-tani/bale-tani_front-view_ukuran.png` | Depan, beranotasi | **Ukuran hasil estimasi** (lihat tabel di bawah) |

Catatan:
- Gambar berasal dari [isi sumber: judul video/situs + URL]. Abaikan banner judul, logo, tombol panah, dan pohon low-poly.
- **Jendela: YA.** Dua jendela kecil berjeruji di dinding depan, kiri dan kanan pintu (keputusan tim).
- Di tampak belakang, bagian bawah terlihat sebagai dinding/pondasi masif setinggi hampir sampai atap (tanpa jendela).

### Ukuran (meter)
Cara: skala diambil dari denah **4,5 m × 5,5 m** (jurnal, lihat sumber), dengan dinding depan = sisi 5,5 m
(bubungan sejajar dinding depan). Semua ukuran lain diukur dalam piksel pada `bale-tani_front-view.png`
(rumah tengah, hampir ortografis) lalu dikalikan skala. **Ini estimasi ±10%**; bisa disetel ulang lewat GUI.

| Ukuran | Nilai | Sumber |
|---|---|---|
| Panjang denah (dinding depan, kiri–kanan) | 5,5 | Jurnal |
| Lebar denah (depan–belakang) | 4,5 | Jurnal |
| Tinggi pondasi | 0,6 | Estimasi tampak depan |
| Tinggi dinding (atas pondasi → bawah tepi atap) | 1,5 | Estimasi tampak depan |
| Tinggi tepi atap (eave) dari tanah | 2,1 | Estimasi tampak depan |
| Tinggi titik patah kemiringan atap dari tanah | 3,4 | Estimasi tampak depan |
| Tinggi puncak (bubungan) dari tanah | 5,2 | Estimasi tampak depan |
| Panjang bubungan (sejajar dinding depan) | 3,5 | Estimasi tampak depan |
| Lebar atap di tepi (kiri–kanan) | 7,8 (jorokan samping ±1,15 per sisi) | Estimasi tampak depan |
| Lebar atap di titik patah (kiri–kanan) | 5,6 | Estimasi tampak depan |
| Jorokan atap depan / belakang | depan **0,5** · belakang ±0,5 | Depan: diputuskan tim setelah cek visual (2026-11-30; estimasi awal ±1,5–2,0 terlalu panjang). Atur via GUI |
| Pintu (l × t), di tengah dinding depan | 0,9 × 1,2 (dari atas pondasi) | Estimasi tampak depan |
| Jendela (l × t), ×2 | 1,1 × 0,4; ambang bawah 0,7 di atas pondasi; pusat ±1,6 dari tengah | Estimasi tampak depan |
| Jumlah jeruji per jendela | 6 lubang (5 jeruji) | Estimasi tampak depan |

### Profil atap
**Tampak depan (kiri–kanan), setengah lebar dari sumbu tengah:**

| Titik | jarak dari tengah (m) | tinggi dari tanah (m) | Keterangan |
|---|---|---|---|
| Ujung bubungan | 1,75 | 5,2 | |
| Titik patah | 2,8 | 3,4 | bagian atas curam |
| Tepi atap | 3,9 | 2,1 | bagian bawah lebih landai |

**Tampak samping (depan → belakang), perkiraan kasar** dari siluet samping di `bale-tani_back-view.png` (perspektif).
Atap depan panjang dan cekung (melandai ke depan), bubungan bergeser ke belakang, atap belakang pendek dan curam.
`d` = jarak dari bubungan ke ujung atap depan (0 = bubungan, 1 = ujung depan), `y` dinormalisasi (0 = tepi atap, 1 = bubungan).

| Titik | d | y | Keterangan |
|---|---|---|---|
| P0 | 0,00 | 1,00 | bubungan |
| P1 | 0,19 | 0,64 | |
| P2 | 0,43 | 0,33 | |
| P3 | 0,70 | 0,14 | |
| P4 | 1,00 | 0,00 | ujung atap depan |

Kalau ada foto asli tampak samping, profil samping ini sebaiknya dijiplak ulang dari foto itu.

---

## B. Bale Bonder

Nama "Bale Bonder" mengikuti sumber yang dipakai di `konten.md` (sebelumnya ditulis "Bale Bonter"), diubah 2026-11-30.

### Gambar
| File | Sudut pandang | Yang perlu diperhatikan |
|---|---|---|
| `bale-bonder/bale-bonder_front-view.png` | Depan | Proporsi atap limas vs dinding, atap kecil bertingkat di puncak, letak pintu |
| `bale-bonder/bale-bonder_side-front-view.png` | Samping-depan | Kayu jurai (hip rafter) di empat sudut, jumlah tiang dinding |
| `bale-bonder/bale-bonder_side-back-view.png` | Samping-belakang | Denah persegi, pondasi batu |

Catatan: sumber gambar [isi sumber + URL].

### Ukuran (meter, estimasi)
| Ukuran | Nilai | Sumber |
|---|---|---|
| Sisi denah | 7,2 m (muka luar tiang) | estimasi dari render, disetujui tim 2026-11-30 |
| Tinggi pondasi batu | 0,96 m; bawah lebih lebar 0,24 m tiap sisi (lihat §D) | estimasi dari render, disetujui tim 2026-11-30 |
| Tinggi dinding | 1,86 m di atas pondasi | estimasi dari render, disetujui tim 2026-11-30 |
| Jumlah tiang per sisi | 12 termasuk sudut (44 tiang), penampang 0,18 m | estimasi dari render, disetujui tim 2026-11-30 |
| Tinggi atap utama | tepi 2,28 m, puncak 4,68 m dari tanah; setengah lebar tepi 4,68 m, puncak 1,2 m; tebal 0,24 m | estimasi dari render, disetujui tim 2026-11-30 |
| Jorokan atap | 1,08 m dari muka tiang | estimasi dari render, disetujui tim 2026-11-30 |
| Tinggi tiang atap atas | ±0,75 m; 8 tiang 0,144 m pada persegi bersisi 2,16 m | estimasi dari render, disetujui tim 2026-11-30 |
| Lebar & tinggi atap atas | lebar 3,6 m; tepi 5,12 m, puncak 6,0 m dari tanah; tebal 0,144 m | estimasi dari render, disetujui tim 2026-11-30 |
| Ukuran pintu (l × t) | 0,6 × 1,32 m (tanpa daun pintu) | estimasi dari render, disetujui tim 2026-11-30 |
| Kayu jurai | penampang 0,168 m, menjulur 0,3 m melewati sudut tepi | estimasi dari render, disetujui tim 2026-11-30 |

Ukuran di atas sudah diperbesar 1,2× dari estimasi render (permintaan 2026-11-30). Ketelitian sekitar ±15%. Nilai yang dipakai program ada di `src/buildings/baleBonder/params.js`.

---

## C. Interior (tahap 4) — Bale Tani
> Disetujui penanggung jawab interior 2026-12-01 (revisi 2, setelah membaca 6 sumber). Nilai bertanda **(usul)**
> bukan dari sumber dan boleh disetel ulang lewat `params.js`. Perabot di luar daftar ini jangan dibuat tanpa
> menambahkannya ke sini dulu.

### Gambar (tidak ada di repo karena hak cipta penerbit/penulis; disimpan pribadi oleh penanggung jawab interior)
Buka PDF sumber di halaman yang disebut untuk melihat gambarnya.
| File | Sumber | Isi |
|---|---|---|
| `bale-tani_denah-bale-dalem_saputra2024.png` | Saputra dkk. 2024, gbr 6 | **Acuan utama dapur.** Denah bale-dalem Sade dengan 7 elemen dapur bernomor |
| `bale-tani_denah-bale-duah_saputra2024.png` | Saputra dkk. 2024, gbr 7 | Denah bale-duah: sesangkok, 3 anak tangga, keluquq, undaq-undaq, petaran |
| `bale-tani_denah-zonasi_sade.png` | Susilo 2019, gbr 3.8 | Denah zonasi Sade (kiri/kanan bale-dalem terbalik dari sumber lain, lihat "Konflik") |
| `bale-tani_potongan-denah_sade.png` | Susilo 2019, gbr 3.9 | Potongan: tiga level lantai, proporsi kedalaman zona |
| `bale-tani_anak-tangga-sesangkok_sade.png` | Susilo 2019, gbr 3.12 | Anak tangga tanah liat ke sesangkok |
| `bale-tani_denah-potongan_limbungan-barat.png` | Susilo 2019, gbr 4.15 | Pembanding (bukan Sade) |
| `sade_tungku-dalam-rumah_dewi2005.png` | Dewi 2005, gbr 6 | Foto tungku di lantai tanah di dalam Bale Tani Sade; ruang gelap, dinding anyaman |
| `sade_tungku-luar-rumah_dewi2005.png` | Dewi 2005, gbr 7 | **Acuan bentuk tungku**: tungku tanah liat kecil, wajan dan periuk tanah hitam, kayu bakar |

### Zona (arah model: pintu menghadap +Z; "kiri" = kiri orang yang masuk = −X)
| Zona | Letak | Fungsi | Sumber |
|---|---|---|---|
| **Petaran** (= *oraq-oraq*) | Lajur sempit paling depan, di balik dinding depan | Tempat pertama yang ditemui tamu | Saputra; Susilo |
| **Sesangkok** (bale luar / bale duah) | Di belakang petaran, satu undakan lebih tinggi | Ruang terbuka **tanpa sekat**: terima tamu, kumpul keluarga, tidur orang tua dan anak laki-laki | Lukita; Labib; Susilo |
| **Bale-dalem** | Belakang, paling tinggi; naik **3 anak tangga** di tengah, lewat **pintu kecil dan rendah** di dinding sekat | Privat: dapur, kamar anak gadis, simpan harta/beras, tempat melahirkan. **Tanpa jendela** | Semua sumber; pintu rendah: Lukita, Labib |
| ↳ **Dapur** (*ampiq*/*jangkih*) | **Kiri** (±66% lebar) | Memasak | Saputra gbr 6; Lukita; Dewi ("sudut kiri dari pintu masuk") |
| ↳ **Kamar anak gadis** | **Kanan** (±34% lebar), dipisah sekat bambu yang bercelah di tengah | Tidur anak gadis + simpan harta (*geguluq*/*amben atas* di atas kasur) | Saputra gbr 6; Lukita; Labib |

### Elemen dapur Sade (Saputra 2024, gbr 6) dan ukuran di model
Ukuran diukur dari gbr 6 dengan anggapan lebar denah = 5,4 m (lebar bersih model); semuanya **(usul)** ±20%.
Koordinat: x dari −2,7 (kiri) ke +2,7; z bale-dalem dari −2,2 (dinding belakang) ke +0,5 (sekat depan).

| No | Nama | Fungsi (sumber) | Bentuk & ukuran (usul) | Letak (usul) |
|---|---|---|---|---|
| 3 | **Sempare** | Rak di sekitar dapur untuk peralatan masak besar | Rak bambu 2 tingkat, 0,45 (dalam) × 2,0 (panjang) × 1,0 (tinggi); papan rak di 0,55 dan 0,90 di atas lantai; selau dan jangkih berada di bawah rak (para-para di atas tungku); 2 periuk di rak atas | Menempel dinding kiri, dari dinding belakang |
| 5 | **Selau** | Tempayan air bersih dari tanah liat | Tempayan Ø 0,45, tinggi 0,5 | Dekat dinding belakang di lajur sempare |
| 6 | **Jangkih** ×2 | Tungku/dapur tradisional (Dewi: tungku tanah liat seperti tungku Jawa) | Tungku tanah liat 0,30 (x) × 0,35 (z) × 0,25, lubang api 0,14 × 0,12 menghadap ruang (+X); di atas tungku 1: periuk tanah hitam (Ø 0,26, tinggi 0,18, mulut Ø 0,18); tungku 2: wajan tanah hitam (Ø 0,34, dalam 0,06) | Lajur kiri, z ≈ −0,85 dan −0,45 |
| 4 | **Belanjaq** | Wadah makanan yang digantung (anti serangga, jauh dari anak) | Keranjang anyaman Ø 0,4, tinggi 0,3, dasar 1,1 m di atas lantai, tali sampai sisi bawah atap (atap belakang rendah: ±2,80 m dari tanah di titik ini) | x ≈ −1,3; z ≈ −1,74 |
| 1 | **Ampera** | Tempat menyimpan kayu bakar | Peti kayu terbuka 0,75 × 0,35 × 0,5 (papan 0,03) berisi 8 batang kayu bakar Ø 0,08 sepanjang peti | Menempel dinding belakang, x ≈ +0,33 |
| 2 | **Ampiq** | Area masak (pusat kegiatan ibu-ibu) | Lantai tanah kosong | Tengah bagian dapur |
| 7 | **Geguluq** | Tempat simpan barang di atas kasur perempuan | Para-para bilah bambu 0,95 × 1,8, dasar 1,3 m di atas lantai, di atas 4 tiang bambu sudut; 2 bakul anyaman di atasnya; di bawahnya balai bambu setinggi 0,25 m dengan kasur kain tenun | Kamar kanan, menempel dinding kanan, z ≈ −1,35 sampai +0,45 (sudut kanan belakang dibiarkan kosong: atap belakang terlalu rendah, ±2,39 m) |

Elemen sesangkok (Saputra gbr 7): **keluquq**, rak serbaguna di langit-langit atap di atas garis
sesangkok/petaran: (usul) rak bilah bambu 0,4 m lebar (z ≈ 1,45 sampai 1,85) selebar ruangan, puncaknya 1,4 m di
atas lantai sesangkok (2,15 m dari tanah), digantung tali ke atap. Lebih rendah dari usul awal 1,9 m karena sisi
bawah atap depan di garis itu hanya ±2,30 m dari tanah; tetap di atas kusen atas pintu (1,80 m).
**Undaq-undaq**: undakan dari petaran ke sesangkok di depan pintu masuk.

### Ukuran zona di model (denah bersih 5,4 × 4,4 m) — (usul)
| Bagian | Ukuran |
|---|---|
| Kedalaman petaran / sesangkok / bale-dalem | 0,35 / 1,35 / 2,70 m (proporsi Susilo gbr 3.8–3.9: 8% / 31% / 61%) |
| Tinggi lantai (dari tanah) | petaran 0,60 (= puncak pondasi sekarang) · sesangkok 0,75 · bale-dalem 1,20 |
| Undaq-undaq petaran → sesangkok | tepi lantai sesangkok itu sendiri: satu undakan 0,15 m selebar ruangan (tanpa blok tangga tambahan) |
| Tangga ke bale-dalem | 3 anak tangga × 0,15 m, tapak 0,25 m, lebar 0,7 m, di tengah, tanah liat |
| Dinding sekat sesangkok/bale-dalem | anyaman bambu, dari lantai sesangkok sampai setinggi puncak dinding luar (2,1 m); di atasnya terbuka ke atap. Pintu 0,7 × 0,8 m di tengah, ambang bawah = lantai bale-dalem (rendah: orang masuk menunduk) |
| Sekat dapur/kamar gadis | anyaman bambu di x ≈ +0,86, dari lantai bale-dalem sampai 2,1 m, celah 0,75 m di tengah panjangnya |
| Lantai | tanah liat (campuran tanah, sekam, dipel kotoran kerbau: Saputra; `konten.md`) |

Catatan tinggi: dengan lantai bale-dalem 1,20 m dan puncak dinding 2,1 m, sisa dinding di tepi bale-dalem hanya
0,9 m; ruang tegak ada di tengah, di bawah atap. Ini cocok dengan sumber ("tinggi ruangan yang rendah", Labib), dan
eksterior tidak diubah.

### Konflik antar sumber dan keputusan
1. **Kiri/kanan bale-dalem.** Susilo (gbr 3.8): kamar dedara kiri, pa'on kanan-belakang. Saputra (survei 2024,
   denah), Lukita (wawancara 2016), dan Dewi (2005): dapur **kiri**. → Ikut mayoritas: **dapur kiri, kamar gadis kanan.**
2. **Jumlah anak tangga ke bale-dalem.** 3 (Susilo, Saputra), 3–4 (Lukita), 3 atau 5 (Susilo). → **3.**
3. **Proporsi kedalaman.** Saputra menggambar bale-dalem dan bale-duah hampir sama dalam (skematis); Susilo
   menggambar bale-dalem ±61%. → Pakai Susilo (dua gambar yang konsisten).
4. **Lebar tangga.** Susilo ±10% lebar, Saputra ±26%. → 0,7 m (tengah-tengah), selebar pintu sekat.
5. **Pusaka di ujung nenting** (Susilo) tidak ada di sumber lain. → Tidak dibuat.
6. **Bukaan eksterior** (dicatat saja, di luar lingkup): Vitruvian mengukur pintu 1,0 × 1,2 m, jendela 0,6 × 0,4 m;
   model memakai pintu 0,9 × 1,2 m, jendela 1,1 × 0,4 m.

### Sumber
- Saputra, A. R., Koriawan, G. E. H., Budiarta, I G. M. (2024). Arsitektur Rumah Tradisional Desa Sade.
  *Jurnal Pendidikan Seni Rupa Undiksha* 14(1), 27–36. https://ejournal.undiksha.ac.id/index.php/JJPSP/article/view/78044
- Lukita, I G. A. V., Tulistyantoro, L., Kattu, G. S. (2016). Studi Semiotik Ruang Hunian Tradisional Suku Sasak
  (Dusun Sade). *Jurnal Intra* 4(2), 443–448.
- Dewi, Pancawati (2005). Peran Perapian dalam Pembentukan Ruang Baru di Sasak. *Dimensi Teknik Arsitektur* 33(1), 94–98.
- Labib, M. Y. H. (2023). Potensi Nilai Arsitektur Neo-Vernakuler dalam Rumah Adat Bale Tani di Lombok. *SADE* 2(2), 86–92.
- Susilo, Gatot Adi (2019). *Tipe dan Tata Masa Arsitektur Sasak di Pulau Lombok*. Surya Pena Gemilang,
  ISBN 978-602-6854-42-1. Bab III (Sade), Bab IV (Limbungan Barat). https://eprints.itn.ac.id/5464/
- Karima, B. W. dkk. (2024). Analisis Kenyamanan Termal Bangunan Tradisional Bale Tani di Desa Sade Lombok.
  *Vitruvian* 14(3), 211–220.
- Belum terbaca: Jurnal Arsitektur Zonasi UPI (norma adat Bale Tani & Bale Bonter), situsnya sedang error.

---

## C2. Interior — Bale Bonder
> Disetujui penanggung jawab interior 2026-12-08. Nilai bertanda **(usul)** bukan dari sumber dan boleh disetel
> ulang lewat `params.js` (`interior`). Perabot di luar daftar ini jangan dibuat tanpa menambahkannya ke sini dulu.
> Tanpa gambar dari jurnal (hak cipta/lisensi); buka sumber di halaman yang disebut.

Isi: sepasang gendang beleq (mame dan nine) berbaring di penyangga kayu menempel dinding belakang, dua pemantok di lantai depannya; di kanan gendang nine, gantungan kayu berisi gong beleq dan kempur yang tergantung tegak menghadap pintu, dengan dua pemukul gong di lantai depannya. Di kiri gendang mame: dua bale reyong (kotak kayu) berisi masing-masing dua reyong, petuk di lantai di kirinya, dan tiga tabuh di depan. Di dinding kiri, meja kayu rendah memajang dua pasang kenceng dan satu pasang rincik yang diletakkan mendatar, tonjolan menghadap ke atas.

| Bagian | Ukuran di model | Sumber |
|---|---|---|
| Panjang gendang | 0,94 m (keduanya) | Saputra 2019, Tabel 1 (hlm. 66) |
| Diameter kulit (rampeng) | mame 0,42 m, nine 0,43 m | Saputra 2019, Tabel 1 |
| Tebal cincin rampeng + wangkis (radial dan aksial) | 0,03 m | (usul) |
| Jarak ujung ke ujung kedua gendang | 0,26 m | (usul) |
| Tali jangat | 12 tali, jari-jari 0,006 m | (usul) jumlah ±12 |
| Penyangga (4 bantalan kayu) | lantai ke sisi bawah cincin 0,12; dinding belakang ke cincin 0,10; ujung gendang ke pusat bantalan 0,15; lebar 0,08 × dalam 0,36 | (usul) |
| Pemantok (2) | gagang 0,35 m, jari-jari 0,01; bola jari-jari 0,025; 0,15 m di depan cincin, di lantai | (usul) |
| Gong beleq | Ø 0,72 m, tinggi (kedalaman bibir) 0,14 m, pencon Ø 0,15 m | Saputra 2019, Tabel 1 |
| Kempur | Ø 0,71 m, tinggi 0,15 m, pencon Ø 0,14 m | Saputra 2019, Tabel 1 |
| Pencon (tinggi tonjolan) | 0,05 m | (usul) |
| Gantungan (tiang, balok, kaki) | tiang/balok 0,08 m; jarak gendang nine ke tiang 0,25 m; jarak antar gong 0,10 m; tali 0,15 m dari pusat gong; kaki 0,5 m | (usul) |
| Pemukul gong (2) | gagang 0,4 m, jari-jari 0,012; kepala jari-jari 0,04; 0,2 m di depan gong, di lantai | (usul) |
| Reyong (4) | Ø 0,23 / 0,22 / 0,21 / 0,215 m; pencon Ø 0,045 / 0,043 / 0,043 / 0,043 m; tinggi 0,095 / 0,094 / 0,097 / 0,092 m | Saputra 2019, Tabel 1 |
| Pencon reyong (tinggi tonjolan) | 0,03 m | (usul) |
| Petuk | Ø 0,28 m | Saputra 2019, Tabel 1 |
| Pencon dan tinggi petuk | pencon Ø 0,055 m; tinggi 0,115 m; pencon 0,035 m; jarak bale reyong ke petuk 0,2 m | (usul), sebanding reyong 1 |
| Bale reyong (2) | tinggi 0,25 m; gap 0,05 m; margin 0,02 m tiap sisi; jarak antar bale 0,1 m; dari gendang mame 0,25 m; dari dinding belakang 0,1 m | (usul) |
| Tabuh (3) | gagang 0,3 m, jari-jari 0,01; lilitan jari-jari 0,02, panjang 0,06 m; 0,15 m di depan kotak/petuk | (usul) |
| Kenceng (2 pasang) | Ø 0,27 m; tonjolan Ø 0,14 m (tafsiran "luas dalam" 14 cm, lihat keraguan 10); naik 0,015 m; tonjolan 0,03 m | Saputra 2019, Tabel 1 untuk Ø; sisanya (usul) |
| Rincik (1 pasang) | Ø 0,115 m; tonjolan Ø 0,05 m; naik 0,006 m; tonjolan 0,015 m | Saputra 2019, Tabel 1 untuk Ø; sisanya (usul) |
| Meja kenceng | tinggi 0,35 m; daun 0,03 m; kaki 0,04 m; jarak antar lempeng dan ke tepi 0,04 m; dari dinding kiri 0,05 m; dari belakang (petuk/tabuh) 0,15 m | (usul) |
| Jumlah pasangan | kenceng 2, rincik 1 | (usul), lihat keraguan 11 |

Bagian gendang (Saputra 2019, hlm. 61–62): **bantang** (badan tabung, kayu randu), **rampeng** (kulit kambing di kedua
sisi, lingkar rotan berlapis kulit), **jangat** (tali kulit membujur), **wangkis** (tali kulit melingkari rampeng).
Mame bunyi tinggi "dag", nine rendah "dug", dimainkan saling imbal.

### Keraguan dan keputusan
1. **Kolom "diameter 20 / 20,5 cm"** di Tabel 1 tidak cocok dengan rampeng 42/43 cm. → Diameter kulit dipakai ±rampeng (42/43 cm).
2. **Pembanding Indonesia Kaya:** Ø 50 cm, panjang 1,5 m (https://indonesiakaya.com/pustaka-indonesia/gendang-beleq-alat-musik-kebanggaan-suku-sasak/).
   Ukuran berbeda tiap kelompok (Saputra 2019). → Ikut Saputra 2019 (satu sumber terukur).
3. **Cara penyimpanan gendang** tidak ditemukan sumbernya. → Penyangga kayu dan letaknya adalah **(usul)**.
4. **Kolom "luas dalam 44 cm"** di Tabel 1 Saputra 2019 belum jelas maknanya. → Tidak dipakai di model.
5. **Cara memajang gong** tidak ditemukan sumbernya. → Gantungan kayu adalah **(usul)**. Wikipedia menyebut gong dibawa tiga orang saat arak-arakan (https://en.wikipedia.org/wiki/Gendang_beleq).
6. **Fungsi kempur** tidak ada di Tabel 1 Saputra 2019. → Fungsinya diisi dari Saputra 2019 hlm. 68 (lihat `konten.md`).
7. **Kolom petuq "20,5 cm"** di posisi kolom pencon tidak masuk akal untuk Ø 28 cm. → Petuk dibuat sebagai reyong yang diperbesar; pencon dan tinggi (usul).
8. **Nama:** dipakai "Petuk" (ejaan umum; *petuq* = ejaan Sasak). Saputra 2019 menulis "oncer atau petuq"; ada sumber lain yang memisahkan oncer dan petuk (https://indonesian-traditional-art.blogspot.com/2010/08/gendang-beleq.html).
9. **Jumlah reyong:** hanya 4 dari 9 reyong Sanggar Mertaq Mi yang dibuat, karena sajian "biasanya" memakai dua pemain × dua reyong.
10. **"Luas dalam" kenceng 14 cm** ditafsirkan sebagai diameter tonjolan tengah (usul tafsiran).
11. **Jumlah kenceng** tidak disebut sumber ("semakin banyak kenceng semakin ramai"), jadi 2 pasang kenceng + 1 pasang rincik (usul). Saputra 2019 juga menulis *rinciq*.
12. **Tangga depan** belum ditemukan sumber bentuknya. Dibuat supaya Bale Bonder bisa dimasuki di mode jalan: 3 anak tangga setinggi 0,32 m (sepertiga pondasi), lebar 1,0 m, pijakan 0,35 m, dan anak tangga teratas bermuka tegak **(usul)**. Pijakan dibuat 0,35, bukan 0,30, supaya mode jalan bisa naik.
13. **Lebar pintu** diubah dari 0,6 m ke 0,75 m (2026-12-08) demi mode jalan, karena lebar badan pemain 0,6 m. Ukuran semula adalah estimasi tim dari gambar acuan.

### Sumber
- Saputra, G. A. M. (2019). Kajian Instrumentasi dan Organologi Gendang Beleq Sanggar Mertaq Mi Lombok Tengah.
  *Sorai* 12(2). https://doi.org/10.33153/sorai.v12i2.2837 (CC BY-SA 4.0).

---

## D. Sumber literatur
- Ukuran denah Bale Tani 4,5 m × 5,5 m: jurnal Vitruvian, Universitas Mercu Buana,
  https://publikasi.mercubuana.ac.id/index.php/virtuvian/article/download/27703/pdf
- Bale Bonder memiliki pondasi lebih tinggi daripada Bale Tani: IJEET, Universitas Udayana,
  https://ojs.unud.ac.id/index.php/ijeet/article/download/78595/46065/
  (Render Bale Bonder di folder ini menampilkan pondasi batu yang rendah. Keputusan tim 2026-11-30: ikuti catatan
  jurnal, pondasi dibuat tinggi (0,8 m, menjadi 0,96 m setelah bangunan diperbesar 1,2×). Angka ini perkiraan
  karena jurnalnya belum bisa dibuka.)

## E. Sumber tekstur (CC0)
| File di public/textures/ | Sumber | Lisensi |
|---|---|---|
| `textures/thatch/color.jpg` | Thatched Roof 001 A (ambientCG), https://ambientcg.com/view?id=ThatchedRoof001A | CC0 |
| `textures/thatch/normal.jpg` | Thatched Roof 001 A (ambientCG), https://ambientcg.com/view?id=ThatchedRoof001A | CC0 |
| `textures/thatch/roughness.jpg` | Thatched Roof 001 A (ambientCG), https://ambientcg.com/view?id=ThatchedRoof001A | CC0 |
| `textures/bamboo/color.jpg` | Bamboo Wall 02 (Poly Haven), https://polyhaven.com/a/bamboo_wall_02 | CC0 |
| `textures/bamboo/normal.jpg` | Bamboo Wall 02 (Poly Haven), https://polyhaven.com/a/bamboo_wall_02 | CC0 |
| `textures/bamboo/roughness.jpg` | Bamboo Wall 02 (Poly Haven), https://polyhaven.com/a/bamboo_wall_02 | CC0 |
| `textures/plaster/color.jpg` | Beige Wall 001 (Poly Haven), https://polyhaven.com/a/beige_wall_001 | CC0 |
| `textures/plaster/normal.jpg` | Beige Wall 001 (Poly Haven), https://polyhaven.com/a/beige_wall_001 | CC0 |
| `textures/plaster/roughness.jpg` | Beige Wall 001 (Poly Haven), https://polyhaven.com/a/beige_wall_001 | CC0 |
| `textures/wood/color.jpg` | Rough Wood (Poly Haven), https://polyhaven.com/a/rough_wood | CC0 |
| `textures/wood/normal.jpg` | Rough Wood (Poly Haven), https://polyhaven.com/a/rough_wood | CC0 |
| `textures/wood/roughness.jpg` | Rough Wood (Poly Haven), https://polyhaven.com/a/rough_wood | CC0 |
| `textures/ground/color.jpg` | Ground 037 (ambientCG), https://ambientcg.com/view?id=Ground037 | CC0 |
| `textures/ground/normal.jpg` | Ground 037 (ambientCG), https://ambientcg.com/view?id=Ground037 | CC0 |
| `textures/ground/roughness.jpg` | Ground 037 (ambientCG), https://ambientcg.com/view?id=Ground037 | CC0 |
| `textures/stone/color.jpg` | Rock Wall 12 (Poly Haven), https://polyhaven.com/a/rock_wall_12 | CC0 |
| `textures/stone/normal.jpg` | Rock Wall 12 (Poly Haven), https://polyhaven.com/a/rock_wall_12 | CC0 |
| `textures/stone/roughness.jpg` | Rock Wall 12 (Poly Haven), https://polyhaven.com/a/rock_wall_12 | CC0 |

Catatan: semua 1K JPG, dikompres ulang (kualitas 80–90). Normal map versi OpenGL (`nor_gl` / `NormalGL`).
Poly Haven dan ambientCG merilis semua asetnya dengan lisensi CC0.

---

## F. Bale Lumbung (Alang)

### Gambar
| File | Sudut pandang | Yang perlu diperhatikan |
|---|---|---|
| `bale-lumbung/bale-lumbung-ref-1.jfif` | Depan | Siluet atap lengkung lancip, tudung depan menjorok dengan rangka bambu lengkung, pintu terbuka ke dalam, rok bawah mengembang |
| `bale-lumbung/bale-lumbung-ref-2.jpg` | 3/4 depan (+ lumbung samping/belakang) | Skala tinggi terhadap orang (~1,6 m) di depan batur, berugaq di kolong, bentuk bubungan & dinding belakang pada lumbung sebelah kanan |
| `bale-lumbung/bale-lumbung-ref-3.jpg` | Depan | Daun pintu anyaman bambu berpalang silang (X), 3 bambu penjepit horizontal, undakan kecil di batur, geladak berugaq |
| `bale-lumbung/bale-lumbung-ref-4.jpg` | Depan (bersebelahan dengan Bale Tani) | Proporsi tinggi lebih tinggi dari Bale Tani (5,2 m), 4 umpak batu di pangkal tiang, bambu pengapit berugaq |
| `bale-lumbung/bale-lumbung-ref-5.webp` | 3/4 depan (+ tampak belakang lumbung sebelah) | Siluet 3D keseluruhan, pertemuan rok samping dengan rok depan/belakang, proporsi 3 bambu penjepit di dinding belakang |

### Ukuran (meter, estimasi dari foto acuan & literatur Sasak)
| Ukuran | Nilai | Sumber |
|---|---|---|
| Pondasi batur (l × d × t) | 3,4 × 3,8 × 0,30 m (+ undakan depan 0,8 × 0,3 × 0,15 m) | Estimasi foto acuan (`ref-2`, `ref-3`, `ref-4`) |
| Umpak tiang (×4) | limas terpancung, bawah 0,42 m, atas 0,28 m, tinggi 0,22 m | Estimasi foto acuan (`ref-4`) |
| 4 tiang utama (saka) | bentang 1,9 × 2,2 m, silinder Ø 0,21 m, sampai balok atas di ~2,0 m | Literatur arsitektur Sasak (4 tiang Ø 15–25 cm, kolong 1,5–2 m) |
| Piringan anti-tikus (jelepeng, ×4) | Ø 0,46 m, tebal 0,06 m di puncak tiang | Literatur arsitektur Sasak (jelepeng Ø 30–45 cm) |
| Berugaq / bale-bale kolong | 2,24 × 2,54 m, tinggi geladak 0,92 m dari tanah | Estimasi skala orang (`ref-2`, `ref-3`) |
| Lantai ruang simpan padi | y = 2,12 m, kedalaman ruang 2,9 m | Estimasi foto acuan & literatur |
| Pintu ruang simpan (l × t) | 0,62 × 0,96 m, ambang bawah 0,54 m di atas lantai ruang simpan | Estimasi foto acuan (`ref-1`, `ref-3`, `ref-4`) |
| Atap lengkung alang-alang | tepi rok 1,88 m (lebar 4,48 m), pinggang 2,36 m (lebar 3,12 m), puncak 5,55 m | Estimasi proporsi (`ref-2`, `ref-4`) relatif Bale Tani (5,2 m) & Bale Bonder (6,0 m) |

Nilai yang dipakai program ada di `src/buildings/baleLumbung/params.js`.

