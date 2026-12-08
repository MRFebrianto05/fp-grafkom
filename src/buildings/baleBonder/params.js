// Semua ukuran Bale Bonder dalam meter. Estimasi dari reference/bale-bonder/bale-bonder_front-view.png (±15%),
// disetujui tim 2026-11-30 (docs/superpowers/specs/2026-11-30-tahap-2-bale-bonder-desa-design.md §5.1), lalu
// semua ukuran diperbesar 1,2× atas permintaan pengguna 2026-11-30. Jumlah tiang tidak berubah.
export const defaultParams = {
  footprint: { side: 7.2 }, // muka luar tiang
  plinth: { height: 0.96, batter: 0.24 }, // batter: bawah lebih lebar, tiap sisi
  wall: { height: 1.86, thickness: 0.06, recess: 0.06 }, // recess: muka panel di belakang muka tiang
  posts: { perSide: 12, size: 0.18 }, // perSide termasuk sudut, harus genap
  // Lebar bersih di antara kusen. Lebar 0,6 → 0,75 (2026-12-08) agar mode jalan bisa lewat (badan 0,6 m);
  // lihat reference/README.md §C2.
  door: { width: 0.75, height: 1.32 },
  // (usul) Tangga depan: dua balok batu + pondasi = tiga anak tangga setinggi plinth.height / 3. tread = pijakan
  // yang terlihat, diukur dari muka miring pondasi. 0,35 (bukan 0,30): dengan pijakan 0,30, tepi depan badan mode jalan
  // sudah di atas muka miring pondasi sebelum naik ke anak tangga kedua, sehingga langkah ditolak.
  stairs: { width: 1.0, tread: 0.35 },
  roof: { eaveHeight: 2.28, eaveHalfWidth: 4.68, topHeight: 4.68, topHalfWidth: 1.2, thickness: 0.24 },
  upperRoof: { gap: 0.3, eaveHalfWidth: 1.8, topHalfWidth: 0.24, apexHeight: 6.0, thickness: 0.144 },
  upperFrame: { halfWidth: 1.08, postsPerSide: 3, size: 0.144 }, // halfWidth: muka luar tiang rangka
  hipRafter: { size: 0.168, extend: 0.3 },
  // Interior: sepasang gendang beleq di penyangga kayu. length/diameter = Saputra 2019 (Sorai 12(2), Tabel 1);
  // sisanya (usul), lihat reference/README.md §C2.
  interior: {
    gendang: {
      length: 0.94, // Saputra 2019 Tabel 1
      diameter: { mame: 0.42, nine: 0.43 }, // diameter kulit (rampeng); Saputra 2019 Tabel 1
      ring: 0.03, // (usul) tebal radial dan lebar aksial cincin rampeng+wangkis
      gap: 0.26, // (usul) jarak ujung ke ujung kedua gendang
      jangatCount: 12, // (usul) jumlah tali kulit
      jangatRadius: 0.006, // (usul)
    },
    penyangga: {
      clearance: 0.12, // (usul) lantai ke sisi bawah cincin
      wallGap: 0.1, // (usul) dinding belakang ke sisi belakang cincin
      inset: 0.15, // (usul) ujung gendang ke pusat bantalan
      width: 0.08, // (usul)
      depth: 0.36, // (usul)
    },
    pemantok: {
      length: 0.35, // (usul)
      radius: 0.01, // (usul)
      ballRadius: 0.025, // (usul)
      frontGap: 0.15, // (usul) muka depan cincin ke sumbu pemantok
    },
    gong: {
      beleq: { diameter: 0.72, depth: 0.14, pencon: 0.15 }, // Saputra 2019 Tabel 1
      kempur: { diameter: 0.71, depth: 0.15, pencon: 0.14 }, // Saputra 2019 Tabel 1
      penconHeight: 0.05, // (usul)
    },
    gantungan: { gendangGap: 0.25, post: 0.08, gap: 0.1, clearance: 0.15, topGap: 0.12, wallGap: 0.1, footLength: 0.5, ropeOffset: 0.15, ropeRadius: 0.005 }, // (usul)
    pemantokGong: { length: 0.4, radius: 0.012, headRadius: 0.04, frontGap: 0.2 }, // (usul)
    reyong: {
      sizes: [ // Saputra 2019 Tabel 1, reyong 1–4: diameter, pencon (Ø), depth = tinggi
        { diameter: 0.23, pencon: 0.045, depth: 0.095 },
        { diameter: 0.22, pencon: 0.043, depth: 0.094 },
        { diameter: 0.21, pencon: 0.043, depth: 0.097 },
        { diameter: 0.215, pencon: 0.043, depth: 0.092 },
      ],
      penconHeight: 0.03, // (usul)
    },
    petuk: { diameter: 0.28, pencon: 0.055, depth: 0.115, penconHeight: 0.035, gap: 0.2 }, // diameter Tabel 1; sisanya (usul), sebanding reyong 1; gap = bale reyong ke petuk
    baleReyong: { gap: 0.05, margin: 0.02, height: 0.25, between: 0.1, gendangGap: 0.25, wallGap: 0.1 }, // (usul); gap = antar reyong dan ke ujung kotak, margin = tiap sisi lebar
    tabuh: { length: 0.3, radius: 0.01, wrapRadius: 0.02, wrapLength: 0.06, frontGap: 0.15 }, // (usul)
    kenceng: { diameter: 0.27, boss: 0.14, rise: 0.015, bossHeight: 0.03, pairs: 2 }, // diameter Tabel 1; boss = tafsiran "luas dalam" (usul); sisanya (usul)
    rincik: { diameter: 0.115, boss: 0.05, rise: 0.006, bossHeight: 0.015, pairs: 1 }, // diameter Tabel 1; sisanya (usul)
    meja: { height: 0.35, top: 0.03, leg: 0.04, gap: 0.04, wallGap: 0.05, backGap: 0.15 }, // (usul); gap = antar lempeng dan ke tepi meja
  },
};
