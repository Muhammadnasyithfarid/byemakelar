# ByeMakelar v1.0 — produk UAS

**Rancang Bangun Aplikasi ByeMakelar sebagai Sistem Penaksir Harga Pasar Berbasis AI pada Transaksi Jual Beli Barang di Media Sosial**
Kelompok 7 · IF702 · Informatika PJJ S1 · PPPTIK Semester Ganjil 2026/2027

ByeMakelar membantu pembeli dan penjual perorangan di grup jual beli dan marketplace mengetahui harga wajar ponsel dan laptop, menilai harga tawaran, dan menentukan harga jual.

## Fitur (MVP lengkap)

| Fitur | Status |
|---|---|
| F1 Input teks iklan + ekstraksi spesifikasi (bisa dikoreksi) | Selesai |
| F1 Input tangkapan layar dibaca AI (Claude) | Selesai — aktif saat aplikasi dibuka di Claude; di tempat lain mode lokal |
| F2 Rentang harga baru & bekas + jumlah & sumber data + tingkat keyakinan | Selesai |
| F3 Mode beli: Terlalu Murah / Wajar / Kemahalan + alasan + indikasi risiko | Selesai |
| F4 Mode jual: harga pasang, target, batas bawah + penilaian tawaran pembeli | Selesai |
| Riwayat (cache) 10 taksiran terakhir di peramban | Selesai |

## Cara memakai & menerbitkan

- Buka `index.html` di peramban, atau terbitkan ke GitHub Pages: buat repositori publik (misalnya `byemakelar-uas`), unggah **semua isi folder ini**, lalu **Settings → Pages → Deploy from a branch → main → /(root) → Save**.
- Fitur pembacaan tangkapan layar memakai AI di Claude. Di GitHub Pages fitur ini tersembunyi otomatis, sedangkan input teks, taksiran, mode beli, dan mode jual tetap berjalan penuh.

## Metode v1.0 (perubahan dari v0.5 berdasarkan hasil uji UTS)

1. **Ekstraksi**: angka penyimpanan tanpa satuan ("256 inter") dikenali bila sesuai varian resmi model; RAM ditebak dari varian paling umum bila tidak ditulis; frasa penyangkal ("no minus") tidak dibaca sebagai kerusakan; tanda bahaya dideteksi dari teks.
2. **Taksiran**: bobot kebaruan (turun setengah tiap 60 hari); harga toko bekas dikoreksi −8% ke harga antarperorangan; pencilan dibuang (lebih dari 3× MAD, bila data ≥ 5); kuartil berbobot 25–75%; cadangan varian ±10% per kelipatan penyimpanan; tingkat keyakinan Tinggi/Sedang/Rendah.
3. **Penilaian tawaran**: dibandingkan dengan taksiran unit (median × penyesuaian asal unit, baterai, kelengkapan, minus). < 80% = Terlalu Murah, > 115% = Kemahalan.
4. **Saran jual**: target = taksiran unit; pasang = maks(kuartil atas, target + 8%); batas bawah = maks(kuartil bawah, target − 10%).

## Hasil pengujian (dijalankan 11 Des 2026)

| Pengujian | v0.5 (UTS) | v1.0 |
|---|---|---|
| Uji 1 ekstraksi — set A (UTS) | 9/10 | 10/10 |
| Uji 1 ekstraksi — set B (10 judul iklan baru) | — | 10/10 |
| Uji 2 akurasi taksiran 10 barang | 5/10, MAPE 15,6% | 6/10, MAPE 15,5% |
| Uji 3 mode beli & jual (17 skenario) | — | 17/17 |

Uji 2 belum mencapai target. Yang masih gagal: iPhone 11 Pro Max 256GB (data terbaru Juli 2026), iPhone 15 128GB (acuan memuat tiga iklan "second" Rp7 jutaan dengan stok puluhan–ratusan unit), Galaxy A55 8/256GB (−15,3%, tipis di atas batas 15%), dan ASUS TUF A15 (data laptop April 2026). Pembacaan tangkapan layar diuji manual di Claude karena memakai AI.

Jalankan ulang: tab **Pengujian** di aplikasi, atau `node pengujian/run_uji.js`.

## Struktur folder

Sama dengan v0.5: `index.html` (siap pakai), `sumber/` (kode), `data/` (CSV dan catatan sumber), `pengujian/` (skrip & hasil).

## Tim

- Adi Tri Mukti — ketua; arsitektur, mesin taksir, integrasi AI
- Tolibin Arif — antarmuka web & UI/UX
- Muhamad Nasyith Farid — pengumpulan & pembersihan data
- Muhlis — skenario uji, dokumentasi, video

Privasi: tangkapan layar hanya dikirim ke AI untuk dibaca dan tidak disimpan; riwayat tersimpan di peramban pengguna. Hasil adalah referensi dan "indikasi risiko", bukan tuduhan.
