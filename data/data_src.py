# -*- coding: utf-8 -*-
"""
Sumber data ByeMakelar (dikumpulkan 11 Desember 2026 dari informasi harga publik).
Setiap rentang harga dari sumber disimpan sebagai dua titik: batas bawah dan batas atas.
Tidak ada data dari Facebook. Tidak ada nama/nomor penjual yang disimpan.
"""

TANGGAL_KUMPUL = "2026-12-11"

# ---------------------------------------------------------------- sumber
SUMBER = {
    "S01": dict(nama="industry.co.id (pricelist iUsedPhone 1 Des 2026)", tanggal="2026-12-01", jenis="toko_bekas",
                url="https://www.industry.co.id/read/160368/harga-iphone-second-desember-2026-iphone-11-sampai-17-pro-max",
                judul="Harga iPhone Second Desember 2026, iPhone 11 sampai 17 Pro Max (terbit 5 Des 2026)"),
    "S01v": dict(nama="industry.co.id (pantauan iklan OLX oleh VIVA)", tanggal="2026-12-05", jenis="iklan",
                url="https://www.industry.co.id/read/160368/harga-iphone-second-desember-2026-iphone-11-sampai-17-pro-max",
                judul="Harga iPhone Second Desember 2026 (bagian pantauan OLX 5 Des 2026)"),
    "S02": dict(nama="medcom.id", tanggal="2026-11-03", jenis="media",
                url="https://www.medcom.id/teknologi/news-teknologi/ybDypnZk-update-harga-iphone-13-hingga-iphone-18-november-2026",
                judul="Update Harga iPhone 13 hingga iPhone 18 November 2026"),
    "S03": dict(nama="industry.co.id", tanggal="2026-09-09", jenis="media",
                url="https://www.industry.co.id/read/155664/harga-iphone-bekas-september-2026-iphone-16-pro-max-mulai-rp17-juta-iphone-15-rp95-juta",
                judul="Harga iPhone Bekas September 2026"),
    "S04": dict(nama="industry.co.id", tanggal="2026-07-10", jenis="media",
                url="https://www.industry.co.id/read/152907/harga-iphone-11-sampai-14-pro-max-bekas-juli-2026-perbandingan-lengkap",
                judul="Harga iPhone 11 sampai 14 Pro Max Bekas Juli 2026"),
    "S05": dict(nama="industry.co.id", tanggal="2026-11-02", jenis="media",
                url="https://www.industry.co.id/read/158371/daftar-harga-terbaru-hp-iphone-baru-dan-second-november-2026",
                judul="Daftar Harga Terbaru HP iPhone Baru dan Second November 2026"),
    "S06": dict(nama="journalarta.com", tanggal="2026-12-02", jenis="media",
                url="https://journalarta.com/news/2026/12/02/harga-iphone-desember-2026-lengkap/",
                judul="Harga iPhone Desember 2026 Lengkap (listing 30 Nov-2 Des 2026)"),
    "S07": dict(nama="industry.co.id (data Sandy Flagship Okt 2026)", tanggal="2026-10-27", jenis="toko_bekas",
                url="https://www.industry.co.id/read/158064/daftar-harga-hp-samsung-baru-dan-second-oktober-2026-mulai-rp1-jutaan",
                judul="Daftar Harga HP Samsung Baru dan Second Oktober 2026"),
    "S07a": dict(nama="industry.co.id (daftar harga baru)", tanggal="2026-10-27", jenis="media",
                url="https://www.industry.co.id/read/158064/daftar-harga-hp-samsung-baru-dan-second-oktober-2026-mulai-rp1-jutaan",
                judul="Daftar Harga HP Samsung Baru dan Second Oktober 2026 (tabel harga baru)"),
    "S07i": dict(nama="industry.co.id (rangkuman Sep 2026)", tanggal="2026-09-30", jenis="media",
                url="https://www.industry.co.id/read/158064/daftar-harga-hp-samsung-baru-dan-second-oktober-2026-mulai-rp1-jutaan",
                judul="Daftar Harga HP Samsung Baru dan Second Oktober 2026 (kisaran seri Ultra, data Sep 2026)"),
    "S07t": dict(nama="industry.co.id (nilai tukar tambah Maujual)", tanggal="2026-10-26", jenis="tradein",
                url="https://www.industry.co.id/read/158064/daftar-harga-hp-samsung-baru-dan-second-oktober-2026-mulai-rp1-jutaan",
                judul="Daftar Harga HP Samsung Baru dan Second Oktober 2026 (trade-in Maujual 26 Okt 2026)"),
    "S08": dict(nama="industry.co.id", tanggal="2026-11-02", jenis="media",
                url="https://www.industry.co.id/read/158372/daftar-harga-terbaru-hp-samsung-baru-dan-second-november-2026",
                judul="Daftar Harga Terbaru HP Samsung Baru dan Second November 2026"),
    "S09": dict(nama="sumbarbisnis.com", tanggal="2026-12-01", jenis="media",
                url="https://sumbarbisnis.com/tujuh-hp-android-bekas-pilihan-masih-layak-pakai-lima-tahun/",
                judul="Tujuh HP Android Bekas Pilihan Masih Layak Pakai Lima Tahun (tanggal diperkirakan: Des 2026)"),
    "S10": dict(nama="industry.co.id (contoh iklan OLX)", tanggal="2026-10-20", jenis="iklan",
                url="https://www.industry.co.id/read/157643/daftar-harga-hp-redmi-terbaru-dan-second-oktober-2026",
                judul="Daftar Harga HP Redmi Terbaru dan Second Oktober 2026"),
    "S10b": dict(nama="industry.co.id (katalog Xiaomi)", tanggal="2026-10-20", jenis="toko_resmi",
                url="https://www.industry.co.id/read/157643/daftar-harga-hp-redmi-terbaru-dan-second-oktober-2026",
                judul="Daftar Harga HP Redmi Terbaru dan Second Oktober 2026 (harga baru)"),
    "S11": dict(nama="idntimes.com", tanggal="2026-03-09", jenis="media",
                url="https://www.idntimes.com/tech/gadget/update-harga-redmi-note-edisi-ramadan-2026-c1c2-01-b11wj-95ryg1",
                judul="Update Harga REDMI Note Edisi Ramadan 2026"),
    "S12": dict(nama="OLX News", tanggal="2026-04-10", jenis="media",
                url="https://www.olx.co.id/news?p=100105",
                judul="Rekomendasi Laptop Gaming 10 Jutaan Terbaik 2026"),
    "S13": dict(nama="merdeka.com", tanggal="2026-03-01", jenis="media",
                url="https://www.merdeka.com/teknologi/read/8063117/5-rekomendasi-macbook-bekas-di-bawah-rp10-juta",
                judul="5 Rekomendasi MacBook Bekas di Bawah Rp10 Juta (tanggal tidak tercantum; diperkirakan awal 2026)"),
    "S14": dict(nama="qoo10.co.id", tanggal="2026-04-16", jenis="media",
                url="https://www.qoo10.co.id/gadget/355730/macbook-neo-vs-macbook-air-m1-2026-baru-lebih-aman-atau-bekas-lebih-masuk-akal/",
                judul="MacBook Neo vs MacBook Air M1 2026"),
    "T": dict(nama="Tokopedia (toko, listing baru)", tanggal="2026-12-11", jenis="toko_resmi",
              url="https://www.tokopedia.com/", judul="Listing produk baru di Tokopedia, diakses 11 Des 2026"),
}

# ---------------------------------------------------------------- katalog
# mode: storage (iPhone), ram_storage (Android), none (laptop: taksiran tingkat seri)
def ip(id_, nama, storages, tahun):
    return dict(id=id_, kategori="ponsel", merek="Apple", nama=nama, mode="storage", storages=storages, tahun=tahun)

def an(id_, merek, nama, tahun, storages=None):
    return dict(id=id_, kategori="ponsel", merek=merek, nama=nama, mode="ram_storage", storages=storages or [64, 128, 256, 512], tahun=tahun)

def lp(id_, merek, nama, tahun):
    return dict(id=id_, kategori="laptop", merek=merek, nama=nama, mode="none", storages=[], tahun=tahun)

KATALOG = [
    ip("iphone-se-2", "iPhone SE (2020)", [64, 128, 256], 2020),
    ip("iphone-se-3", "iPhone SE (2022)", [64, 128, 256], 2022),
    ip("iphone-11", "iPhone 11", [64, 128, 256], 2019),
    ip("iphone-11-pro", "iPhone 11 Pro", [64, 256, 512], 2019),
    ip("iphone-11-pro-max", "iPhone 11 Pro Max", [64, 256, 512], 2019),
    ip("iphone-12-mini", "iPhone 12 mini", [64, 128, 256], 2020),
    ip("iphone-12", "iPhone 12", [64, 128, 256], 2020),
    ip("iphone-12-pro", "iPhone 12 Pro", [128, 256, 512], 2020),
    ip("iphone-12-pro-max", "iPhone 12 Pro Max", [128, 256, 512], 2020),
    ip("iphone-13-mini", "iPhone 13 mini", [128, 256, 512], 2021),
    ip("iphone-13", "iPhone 13", [128, 256, 512], 2021),
    ip("iphone-13-pro", "iPhone 13 Pro", [128, 256, 512, 1024], 2021),
    ip("iphone-13-pro-max", "iPhone 13 Pro Max", [128, 256, 512, 1024], 2021),
    ip("iphone-14", "iPhone 14", [128, 256, 512], 2022),
    ip("iphone-14-plus", "iPhone 14 Plus", [128, 256, 512], 2022),
    ip("iphone-14-pro", "iPhone 14 Pro", [128, 256, 512, 1024], 2022),
    ip("iphone-14-pro-max", "iPhone 14 Pro Max", [128, 256, 512, 1024], 2022),
    ip("iphone-15", "iPhone 15", [128, 256, 512], 2023),
    ip("iphone-15-plus", "iPhone 15 Plus", [128, 256, 512], 2023),
    ip("iphone-15-pro", "iPhone 15 Pro", [128, 256, 512, 1024], 2023),
    ip("iphone-15-pro-max", "iPhone 15 Pro Max", [256, 512, 1024], 2023),
    ip("iphone-16e", "iPhone 16e", [128, 256, 512], 2025),
    ip("iphone-16", "iPhone 16", [128, 256, 512], 2024),
    ip("iphone-16-plus", "iPhone 16 Plus", [128, 256, 512], 2024),
    ip("iphone-16-pro", "iPhone 16 Pro", [128, 256, 512, 1024], 2024),
    ip("iphone-16-pro-max", "iPhone 16 Pro Max", [256, 512, 1024], 2024),
    ip("iphone-17e", "iPhone 17e", [128, 256, 512], 2026),
    ip("iphone-17", "iPhone 17", [256, 512], 2025),
    ip("iphone-air", "iPhone Air", [128, 256, 512, 1024], 2025),
    ip("iphone-17-pro", "iPhone 17 Pro", [256, 512, 1024], 2025),
    ip("iphone-17-pro-max", "iPhone 17 Pro Max", [256, 512, 1024, 2048], 2025),
    ip("iphone-18-pro", "iPhone 18 Pro", [256, 512, 1024, 2048], 2026),
    ip("iphone-18-pro-max", "iPhone 18 Pro Max", [256, 512, 1024, 2048], 2026),

    an("galaxy-a26", "Samsung", "Galaxy A26 5G", 2025),
    an("galaxy-a35", "Samsung", "Galaxy A35 5G", 2024),
    an("galaxy-a37", "Samsung", "Galaxy A37 5G", 2026),
    an("galaxy-a55", "Samsung", "Galaxy A55 5G", 2024),
    an("galaxy-a56", "Samsung", "Galaxy A56 5G", 2025),
    an("galaxy-a57", "Samsung", "Galaxy A57 5G", 2026),
    an("galaxy-s20-ultra", "Samsung", "Galaxy S20 Ultra", 2020),
    an("galaxy-s21-ultra", "Samsung", "Galaxy S21 Ultra", 2021),
    an("galaxy-s22-ultra", "Samsung", "Galaxy S22 Ultra", 2022),
    an("galaxy-s23-ultra", "Samsung", "Galaxy S23 Ultra", 2023),
    an("galaxy-s24", "Samsung", "Galaxy S24", 2024),
    an("galaxy-s24-ultra", "Samsung", "Galaxy S24 Ultra", 2024),
    an("galaxy-s25-fe", "Samsung", "Galaxy S25 FE", 2025),
    an("galaxy-s25-ultra", "Samsung", "Galaxy S25 Ultra", 2025),
    an("galaxy-s26-fe", "Samsung", "Galaxy S26 FE", 2026),
    an("galaxy-s26", "Samsung", "Galaxy S26", 2026),
    an("galaxy-s26-ultra", "Samsung", "Galaxy S26 Ultra", 2026),
    an("galaxy-z-fold5", "Samsung", "Galaxy Z Fold5", 2023),
    an("galaxy-z-flip7", "Samsung", "Galaxy Z Flip7", 2025),

    an("redmi-12", "Xiaomi", "Redmi 12", 2023),
    an("redmi-13c", "Xiaomi", "Redmi 13C", 2023),
    an("redmi-14c", "Xiaomi", "Redmi 14C", 2024),
    an("redmi-15", "Xiaomi", "Redmi 15", 2025),
    an("redmi-note-12", "Xiaomi", "Redmi Note 12", 2023),
    an("redmi-note-13", "Xiaomi", "Redmi Note 13", 2024),
    an("redmi-note-13-5g", "Xiaomi", "Redmi Note 13 5G", 2024),
    an("redmi-note-13-pro", "Xiaomi", "Redmi Note 13 Pro", 2024),
    an("redmi-note-13-pro-5g", "Xiaomi", "Redmi Note 13 Pro 5G", 2024),
    an("redmi-note-13-pro-plus", "Xiaomi", "Redmi Note 13 Pro+ 5G", 2024),
    an("redmi-note-14", "Xiaomi", "Redmi Note 14", 2025),
    an("redmi-note-14-5g", "Xiaomi", "Redmi Note 14 5G", 2025),
    an("redmi-note-14-pro-5g", "Xiaomi", "Redmi Note 14 Pro 5G", 2025),
    an("redmi-note-14-pro-plus", "Xiaomi", "Redmi Note 14 Pro+ 5G", 2025),
    an("redmi-note-15", "Xiaomi", "Redmi Note 15", 2026),
    an("redmi-note-15-5g", "Xiaomi", "Redmi Note 15 5G", 2026),

    lp("macbook-air-m1", "Apple", "MacBook Air M1 (2020)", 2020),
    lp("macbook-air-m2", "Apple", "MacBook Air M2 (2022)", 2022),
    lp("macbook-pro-m1", "Apple", "MacBook Pro 13 M1 (2020)", 2020),
    lp("asus-tuf-a15", "ASUS", "ASUS TUF Gaming A15", 2023),
    lp("asus-tuf-f15", "ASUS", "ASUS TUF Gaming F15", 2023),
    lp("asus-vivobook-16x", "ASUS", "ASUS Vivobook 16X", 2023),
    lp("acer-nitro-v15", "Acer", "Acer Nitro V 15", 2023),
    lp("hp-victus-15", "HP", "HP Victus 15", 2023),
    lp("lenovo-ideapad-gaming-3", "Lenovo", "Lenovo IdeaPad Gaming 3", 2022),
    lp("lenovo-ideapad-slim-3", "Lenovo", "Lenovo IdeaPad Slim 3", 2024),
    lp("lenovo-loq-15", "Lenovo", "Lenovo LOQ 15", 2024),
    lp("msi-thin-a15", "MSI", "MSI Thin A15", 2023),
    lp("axioo-pongo-725", "Axioo", "Axioo Pongo 725", 2023),
]

# ---------------------------------------------------------------- observasi
# (model_id, varian, kondisi, harga_bawah, harga_atas_atau_None, sumber, catatan)
# varian: iPhone "128" (GB); Android "8/256"; "" = varian tidak disebut sumber; laptop selalu ""
J = 1_000_000
O = []
def o(m, v, k, lo, hi=None, s="", note=""):
    O.append((m, v, k, lo, hi, s, note))

# ---- iPhone, pricelist toko iUsedPhone 1 Des 2026 (S01)
o("iphone-11", "64", "bekas", 4_599_000, None, "S01", "ex-iBox")
o("iphone-12-mini", "128", "bekas", 4_699_000, None, "S01", "Bea Cukai")
o("iphone-12-mini", "256", "bekas", 5_099_000, None, "S01", "Bea Cukai")
o("iphone-12", "64", "bekas", 4_699_000, None, "S01", "Bea Cukai")
o("iphone-12-pro-max", "256", "bekas", 8_199_000, None, "S01", "Bea Cukai")
o("iphone-13-mini", "128", "bekas", 5_999_000, None, "S01", "Bea Cukai")
o("iphone-13", "128", "bekas", 8_099_000, None, "S01", "ex-iBox")
o("iphone-13", "128", "bekas", 7_199_000, None, "S01", "Bea Cukai")
o("iphone-13-pro", "256", "bekas", 9_599_000, None, "S01", "Bea Cukai")
o("iphone-13-pro-max", "256", "bekas", 9_699_000, None, "S01", "ex-iBox")
o("iphone-13-pro-max", "256", "bekas", 10_199_000, None, "S01", "Bea Cukai")
o("iphone-14", "128", "bekas", 8_999_000, None, "S01", "ex-iBox")
o("iphone-14-plus", "128", "bekas", 9_599_000, None, "S01", "ex-iBox")
o("iphone-15", "128", "bekas", 10_999_000, None, "S01", "ex-iBox")
o("iphone-15-pro-max", "256", "bekas", 15_999_000, None, "S01", "ex-iBox")
o("iphone-15-pro-max", "512", "bekas", 16_799_000, None, "S01", "ex-iBox")
o("iphone-16", "128", "bekas", 14_999_000, None, "S01", "ex-iBox")
o("iphone-16-plus", "128", "bekas", 13_999_000, None, "S01", "ex-iBox")
o("iphone-16-pro", "128", "bekas", 15_799_000, 15_999_000, "S01", "ex-iBox, beda warna")
o("iphone-16-pro-max", "256", "bekas", 17_499_000, None, "S01", "ex-iBox")
o("iphone-17", "256", "bekas", 17_399_000, None, "S01", "ex-iBox")
o("iphone-air", "512", "bekas", 16_999_000, None, "S01", "ex-iBox")
o("iphone-17-pro", "256", "bekas", 20_999_000, None, "S01", "ex-iBox, garansi aktif")
o("iphone-17-pro-max", "256", "bekas", 21_999_000, 22_299_000, "S01", "ex-iBox, beda warna")
o("iphone-17", "256", "baru", 19_199_000, None, "S01", "pembanding unit baru di toko yang sama")
o("iphone-17-pro", "256", "baru", 22_549_000, None, "S01", "pembanding unit baru")
o("iphone-17-pro-max", "256", "baru", 23_699_000, None, "S01", "pembanding unit baru")
# pantauan iklan OLX (VIVA, 5 Des 2026)
o("iphone-17-pro-max", "256", "bekas", 20_000_000, None, "S01v", "iklan OLX, sekitar Rp20 juta")
o("iphone-17-pro-max", "256", "bekas", 19_000_000, None, "S01v", "iklan OLX non-iBox, sekitar Rp19 juta")

# ---- medcom 3 Nov 2026 (S02) - rentang umum per varian
for m, v, lo, hi in [
    ("iphone-13-mini", "128", 4.0, 6.0), ("iphone-13-mini", "256", 5.0, 7.0),
    ("iphone-13", "128", 5.0, 8.5), ("iphone-13", "256", 5.4, 8.0), ("iphone-13", "512", 6.0, 9.0),
    ("iphone-13-pro", "128", 7.0, 9.5), ("iphone-13-pro", "256", 8.0, 10.0),
    ("iphone-13-pro-max", "128", 8.0, 10.0), ("iphone-13-pro-max", "256", 9.0, 11.0),
    ("iphone-14", "128", 5.1, 8.9), ("iphone-14", "256", 7.2, 10.6), ("iphone-14", "512", 11.2, 12.0),
    ("iphone-14-plus", "128", 5.5, 10.0), ("iphone-14-plus", "256", 10.5, 11.5),
    ("iphone-14-pro", "128", 8.0, 12.8), ("iphone-14-pro", "256", 8.2, 13.8),
    ("iphone-14-pro-max", "128", 6.5, 13.5), ("iphone-14-pro-max", "256", 11.0, 14.8),
]:
    o(m, v, "bekas", int(lo * J), int(hi * J), "S02", "rentang umum")
for m, v, p in [
    ("iphone-15", "128", 15_499_000), ("iphone-15", "256", 16_999_000), ("iphone-16", "128", 17_999_000),
    ("iphone-16-plus", "128", 16_249_000), ("iphone-16-plus", "256", 18_249_000), ("iphone-16-plus", "512", 20_249_000),
    ("iphone-16-pro", "512", 23_499_000), ("iphone-16-pro", "1024", 27_999_000),
    ("iphone-16-pro-max", "512", 21_999_000), ("iphone-16-pro-max", "1024", 24_999_000),
    ("iphone-17", "256", 20_499_000), ("iphone-17", "512", 24_499_000),
    ("iphone-17-pro", "256", 22_999_000), ("iphone-17-pro", "512", 27_499_000), ("iphone-17-pro", "1024", 32_249_000),
    ("iphone-17-pro-max", "256", 24_999_000), ("iphone-17-pro-max", "512", 29_499_000), ("iphone-17-pro-max", "1024", 34_249_000),
    ("iphone-17e", "256", 15_999_000), ("iphone-17e", "512", 20_499_000),
    ("iphone-18-pro", "256", 27_499_000), ("iphone-18-pro", "512", 32_999_000), ("iphone-18-pro", "1024", 41_999_000),
    ("iphone-18-pro", "2048", 55_999_000), ("iphone-18-pro-max", "512", 34_999_000),
]:
    o(m, v, "baru", p, None, "S02")

# ---- industry.co.id 9 Sep 2026 (S03)
for m, v, lo, hi in [
    ("iphone-16", "128", 11, 12.5), ("iphone-16", "256", 14.5, 15.5), ("iphone-16", "512", 15.5, 16.5),
    ("iphone-16-plus", "128", 13, 14), ("iphone-16-plus", "256", 15, 15.5), ("iphone-16-plus", "512", 17, 18),
    ("iphone-16-pro", "128", 15, 16.5), ("iphone-16-pro", "256", 17, 18), ("iphone-16-pro", "512", 19, 20), ("iphone-16-pro", "1024", 21, 22),
    ("iphone-16-pro-max", "256", 17, 20.5), ("iphone-16-pro-max", "512", 19, 22), ("iphone-16-pro-max", "1024", 21, 23),
    ("iphone-16e", "128", 9, 10),
    ("iphone-15", "128", 9.5, 10.5), ("iphone-15", "256", 10.5, 12), ("iphone-15", "512", 12, 13.5),
    ("iphone-15-plus", "128", 10.5, 11.5), ("iphone-15-plus", "256", 12, 13), ("iphone-15-plus", "512", 13, 14),
    ("iphone-15-pro", "128", 12, 13.5), ("iphone-15-pro", "256", 13.5, 15), ("iphone-15-pro", "512", 15, 16.5),
    ("iphone-15-pro-max", "256", 14, 15.5), ("iphone-15-pro-max", "512", 16, 17.5),
    ("iphone-14", "128", 7, 8), ("iphone-14", "256", 8, 9), ("iphone-14", "512", 9, 10),
    ("iphone-14-plus", "128", 8, 9), ("iphone-14-plus", "256", 9, 10), ("iphone-14-plus", "512", 10, 11),
    ("iphone-14-pro", "128", 10, 11.5), ("iphone-14-pro", "256", 11.5, 12.5), ("iphone-14-pro", "512", 13, 14),
    ("iphone-14-pro-max", "128", 11.5, 13), ("iphone-14-pro-max", "256", 13, 14.5), ("iphone-14-pro-max", "512", 14.5, 15.5),
    ("iphone-13", "128", 7, 8), ("iphone-13", "256", 8, 8.5), ("iphone-13", "512", 9, 9.5),
    ("iphone-13-mini", "128", 6, 6.5), ("iphone-13-mini", "256", 6.5, 7),
    ("iphone-13-pro", "128", 8.5, 9.5), ("iphone-13-pro", "256", 9.5, 10.5), ("iphone-13-pro", "512", 10.5, 11.5),
    ("iphone-13-pro-max", "128", 10, 11), ("iphone-13-pro-max", "256", 10.8, 11.5), ("iphone-13-pro-max", "512", 11, 12),
    ("iphone-se-3", "64", 4.5, 5.5), ("iphone-se-3", "128", 5.5, 6.5), ("iphone-se-3", "256", 6.5, 7.5),
    ("iphone-se-2", "64", 1.9, 2.5), ("iphone-se-2", "128", 2.5, 3.5), ("iphone-se-2", "256", 3.5, 4.5),
]:
    o(m, v, "bekas", int(lo * J), int(hi * J), "S03", "rentang")

# ---- industry.co.id 10 Jul 2026 (S04)
for m, v, lo, hi in [
    ("iphone-11", "64", 2.5, 3), ("iphone-11", "128", 3, 3.5),
    ("iphone-11-pro", "64", 4, 5), ("iphone-11-pro", "256", 5, 6),
    ("iphone-11-pro-max", "64", 5, 6), ("iphone-11-pro-max", "256", 7, 8), ("iphone-11-pro-max", "512", 9, 10),
    ("iphone-12-mini", "64", 2.5, 3), ("iphone-12", "64", 3, 3.5), ("iphone-12", "128", 3.5, 4),
    ("iphone-12-pro", "128", 5, 6), ("iphone-12-pro-max", "128", 6, 7), ("iphone-12-pro-max", "256", 7, 8),
    ("iphone-13", "128", 7.5, 8), ("iphone-13", "256", 8.5, 9.5), ("iphone-13-mini", "128", 6, 7),
    ("iphone-13-pro", "128", 9, 10), ("iphone-13-pro", "256", 10, 11),
    ("iphone-13-pro-max", "128", 10, 11), ("iphone-13-pro-max", "256", 12, 13), ("iphone-13-pro-max", "512", 14, 15),
    ("iphone-14", "128", 7, 8), ("iphone-14", "256", 8, 9), ("iphone-14-plus", "128", 8, 9),
    ("iphone-14-pro", "128", 9, 10), ("iphone-14-pro", "256", 11, 12),
    ("iphone-14-pro-max", "128", 10, 11), ("iphone-14-pro-max", "256", 11, 12.5),
    ("iphone-14-pro-max", "512", 14, 15), ("iphone-14-pro-max", "1024", 16, 17),
]:
    o(m, v, "bekas", int(lo * J), int(hi * J), "S04", "rentang")

# ---- industry.co.id 2 Nov 2026 (S05)
o("iphone-11", "64", "bekas", 1_900_000, None, "S05", "tertulis 'mulai Rp1,9 jutaan' (jauh di bawah sumber lain)")
o("iphone-11", "128", "bekas", 1_900_000, None, "S05", "tertulis 'sekitar Rp1,9 jutaan'")
o("iphone-13", "", "bekas", 7_000_000, 8_000_000, "S05", "varian tidak disebut")
for m, v, p in [
    ("iphone-15", "128", 15_499_000), ("iphone-15", "256", 16_999_000), ("iphone-16", "128", 17_999_000),
    ("iphone-16-plus", "128", 16_249_000), ("iphone-17", "256", 20_499_000), ("iphone-17", "512", 24_499_000),
    ("iphone-17e", "512", 20_499_000), ("iphone-18-pro", "256", 27_499_000), ("iphone-18-pro", "1024", 41_999_000),
    ("iphone-air", "128", 16_999_000),
]:
    o(m, v, "baru", p, None, "S05")

# ---- journalarta 2 Des 2026 (S06), harga baru
for m, v, p, note in [
    ("iphone-14", "128", 8_749_000, ""), ("iphone-14", "256", 10_999_000, ""), ("iphone-14", "512", 13_989_000, ""),
    ("iphone-15", "128", 14_999_000, "harga tercantum"), ("iphone-15", "128", 13_899_000, "promo toko resmi di Tokopedia"),
    ("iphone-15", "256", 16_999_000, ""), ("iphone-15", "512", 19_499_000, ""),
    ("iphone-16", "128", 17_999_000, ""), ("iphone-16", "256", 19_499_000, ""),
    ("iphone-16-plus", "128", 16_249_000, "promo Erafone"), ("iphone-16-pro", "128", 21_999_000, ""),
    ("iphone-17e", "128", 15_749_000, ""), ("iphone-17-pro-max", "512", 28_499_000, ""),
    ("iphone-18-pro", "256", 27_499_000, ""), ("iphone-18-pro", "512", 32_499_000, ""),
    ("iphone-18-pro", "1024", 41_999_000, ""), ("iphone-18-pro", "2048", 55_999_000, ""),
    ("iphone-18-pro-max", "256", 29_499_000, ""), ("iphone-18-pro-max", "512", 34_999_000, ""),
    ("iphone-18-pro-max", "1024", 44_499_000, ""), ("iphone-18-pro-max", "2048", 58_999_000, ""),
]:
    o(m, v, "baru", p, None, "S06", note)
o("iphone-17", "256", "baru", 19_849_000, 22_499_000, "S06", "rentang beberapa toko")
o("iphone-17-pro-max", "256", "baru", 25_064_000, 25_278_000, "S06", "rentang beberapa toko")

# ---- Samsung (S07, S07a, S07i, S07t, S08, S09)
o("galaxy-a55", "8/256", "bekas", 3_950_000, 4_800_000, "S07", "Sandy Flagship, Okt 2026")
o("galaxy-s24", "8/256", "bekas", 7_000_000, 8_200_000, "S07", "Sandy Flagship, Okt 2026")
for m, lo, hi in [("galaxy-s20-ultra", 5, 7), ("galaxy-s21-ultra", 6, 9), ("galaxy-s22-ultra", 7, 11),
                  ("galaxy-s23-ultra", 10, 14), ("galaxy-s24-ultra", 12.5, 16), ("galaxy-s25-ultra", 15, 19)]:
    o(m, "", "bekas", int(lo * J), int(hi * J), "S07i", "varian tidak disebut")
o("galaxy-a55", "", "bekas", 3_300_000, None, "S07t", "nilai trade-in, bukan harga jual")
o("galaxy-s23-ultra", "", "bekas", 8_300_000, None, "S07t", "nilai trade-in, bukan harga jual")
o("galaxy-s24-ultra", "", "bekas", 10_550_000, None, "S07t", "nilai trade-in, bukan harga jual")
for m, v, p in [
    ("galaxy-a37", "8/256", 8_499_000), ("galaxy-a57", "8/128", 7_599_000), ("galaxy-a57", "8/256", 9_499_000),
    ("galaxy-a57", "12/256", 10_999_000), ("galaxy-s25-fe", "8/256", 12_499_000), ("galaxy-s25-fe", "8/512", 15_499_000),
    ("galaxy-s25-ultra", "12/256", 22_999_000), ("galaxy-s25-ultra", "12/512", 25_999_000),
    ("galaxy-s26-fe", "8/128", 11_999_000), ("galaxy-s26-fe", "8/256", 13_999_000),
    ("galaxy-s26", "12/512", 19_499_000), ("galaxy-s26-ultra", "12/256", 25_499_000),
    ("galaxy-s26-ultra", "16/1024", 31_999_000), ("galaxy-z-flip7", "12/256", 17_999_000),
    ("galaxy-z-flip7", "12/512", 20_999_000),
]:
    o(m, v, "baru", p, None, "S07a")
o("galaxy-s26", "12/256", "baru", 16_499_000, 17_499_000, "S07a", "rentang")
o("galaxy-s26-ultra", "12/512", "baru", 27_499_000, 29_499_000, "S07a", "rentang")
o("galaxy-a35", "8/256", "bekas", 2_750_000, None, "S08")
o("galaxy-z-fold5", "12/256", "bekas", 9_206_513, None, "S08")
o("galaxy-a56", "8/256", "baru", 7_200_000, None, "S08", "'kisaran Rp7,2 jutaan'")
o("galaxy-a26", "8/256", "baru", 4_900_000, None, "S08", "'sekitar Rp4,9 jutaan'")
o("galaxy-s24", "", "bekas", 6_900_000, 8_100_000, "S09", "varian tidak disebut")

# ---- Redmi (S10 contoh iklan OLX, S10b katalog, S11)
for m, v, lo, hi in [
    ("redmi-note-15", "8/256", 2.85, 3.0), ("redmi-note-15-5g", "8/256", 2.9, 3.9),
    ("redmi-note-14", "8/128", 2.1, 2.4), ("redmi-note-14-5g", "8/256", 2.7, 3.1),
    ("redmi-note-13", "8/128", 1.4, 1.8), ("redmi-note-13-5g", "8/256", 1.9, 2.6),
    ("redmi-15", "8/256", 2.3, 2.5), ("redmi-14c", "8/256", 1.3, 1.75), ("redmi-13c", "8/256", 1.3, 1.7),
    ("redmi-12", "8/128", 1.55, 1.8),
]:
    o(m, v, "bekas", int(lo * J), int(hi * J), "S10", "kisaran harga penawaran iklan OLX")
for m, v, p in [
    ("redmi-note-14", "8/128", 2_399_000), ("redmi-note-14-5g", "8/256", 3_199_000),
    ("redmi-note-15", "6/128", 2_599_000), ("redmi-note-15-5g", "6/128", 3_299_000), ("redmi-15", "8/128", 2_299_000),
]:
    o(m, v, "baru", p, None, "S10b")
for m, lo, hi in [
    ("redmi-note-12", 1.2, 1.4), ("redmi-note-13", 1.5, 1.7), ("redmi-note-13-5g", 1.5, 2.0),
    ("redmi-note-13-pro", 1.9, 2.2), ("redmi-note-13-pro-5g", 2.3, 3.0), ("redmi-note-13-pro-plus", 3.4, 3.9),
    ("redmi-note-14", 1.5, 2.2), ("redmi-note-14-5g", 1.8, 2.6), ("redmi-note-14-pro-5g", 3.0, 3.9),
    ("redmi-note-14-pro-plus", 3.5, 4.2),
]:
    o(m, "", "bekas", int(lo * J), int(hi * J), "S11", "varian tidak disebut")
for m, v, p in [("redmi-note-15", "6/128", 2_500_000), ("redmi-note-15", "8/128", 2_800_000), ("redmi-note-15", "8/256", 3_000_000),
                ("redmi-note-15-5g", "6/128", 3_200_000), ("redmi-note-15-5g", "8/256", 3_700_000)]:
    o(m, v, "baru", p, None, "S11", "'Rp... jutaan'")

# ---- Laptop (S12, S13, S14) - taksiran tingkat seri
for m, blo, bhi, ulo, uhi, spec in [
    ("msi-thin-a15", 10.0, 11.5, 8.2, 9.8, "Ryzen 5 7535HS, RTX 2050, 8/512"),
    ("hp-victus-15", 10.2, 16.3, 8.1, 10.5, "Core i5-13420H, RTX 2050, 16/512"),
    ("acer-nitro-v15", 11.5, 12.5, 10.4, 10.6, "Core i5-13420H, RTX 2050, 8/512"),
    ("axioo-pongo-725", 9.0, None, 8.25, 8.7, "Core i7-12650H, RTX 2050, 16/512"),
    ("lenovo-ideapad-gaming-3", 10.0, 11.0, 9.0, 10.0, "Ryzen 5 5600H, RTX 3050, 8/512"),
    ("asus-tuf-a15", 9.3, 15.5, 6.7, 9.5, "FA506NFR, Ryzen 5 7535HS, RTX 3050, 8/512"),
    ("asus-vivobook-16x", 9.1, 12.5, 8.4, 11.1, "K3605ZF, Core i5-12500H, RTX 2050, 8/512"),
]:
    o(m, "", "baru", int(blo * J), int(bhi * J) if bhi else None, "S12", spec)
    o(m, "", "bekas", int(ulo * J), int(uhi * J), "S12", spec)
o("macbook-air-m1", "", "bekas", 7_500_000, 9_500_000, "S13", "8/256")
o("macbook-pro-m1", "", "bekas", 9_000_000, 10_500_000, "S13")
o("macbook-air-m1", "", "bekas", 6_000_000, 9_000_000, "S14")

# ---- listing toko (produk BARU) di Tokopedia, diakses 11 Des 2026 (T)
TOKO = [
    ("asus-tuf-a15", "", 10_399_000, "https://tokopedia.com/amdauthorizedjakarta/asus-laptop-tuf-gaming-a15-fa506nc-r535b6t-o-15-6-fhd-amd-ryzen-5-7535hs-nvidia-geforce-rtx-3050-ram-8gb-rom-512gb-ssd-windows-11-black-m365-e8565", "FA506NC R5 7535HS 8/512"),
    ("asus-tuf-a15", "", 10_875_000, "https://www.tokopedia.com/smartmediacom/asus-tuf-gaming-a15-fa506nc-ryzen-5-7535hs-512gb-rtx3050-144hz-w11-ohs-8-gb-d304c", "FA506NC R5 7535HS 8/512"),
    ("asus-tuf-a15", "", 12_149_000, "https://www.tokopedia.com/asusrogindonesia/asus-tuf-gaming-a15-fa506ncg-r735b1t-hm-graphite-black-amd-ryzen-7-7445hs-nvidia-geforce-rtx-3050-8gb-512gb-15-6inch-win11-ohs24-m365-1730769220913366666", "FA506NCG R7 7445HS 8/512"),
    ("asus-tuf-a15", "", 11_679_000, "https://www.tokopedia.com/agresid/asus-tuf-gaming-a15-fa506ncr-rtx3050-ryzen-7-7435hs-16gb-512gb-w11-15-144hz-1731231393478050883", "FA506NCR R7 7435HS 8/512"),
    ("lenovo-ideapad-slim-3", "", 7_699_000, "https://www.tokopedia.com/collinsofficial/laptop-lenovo-ideapad-slim-3i-i3-1315u-ram-8gb-ssd-512gb-14-fhd-w11-ohs-1732144789641069767", "i3-1315U 8/512"),
    ("lenovo-ideapad-slim-3", "", 7_389_000, "https://www.tokopedia.com/lenovolegion/lenovo-ideapad-slim-3-14iru9-core-3-100-8gb-512gb-w11-ohs-14-fhd-blit-laptop-15670", "Core 3 100U 8/512"),
    ("lenovo-ideapad-slim-3", "", 7_799_000, "https://www.tokopedia.com/lenovo-tangerang/lenovo-ideapad-slim-3i-i3-n305-512gb-ssd-8gb-fhd-win11-ohs-arctic-grey-tanpa-antigores-647f5", "Core 3 100U 8/512"),
    ("lenovo-ideapad-slim-3", "", 6_199_000, "https://www.tokopedia.com/lenovo-store-ambasador/lenovo-ideapad-slim-3-14iru8-core-i3-1315u-8gb-256gb-ssd-14-fhd-win11-oh24-1732801203510347381", "i3-1315U 8/256"),
    ("iphone-13", "128", 8_249_000, "https://www.tokopedia.com/complete-selular/iphone-13-128gb-garansi-resmi-indonesia-1729579927207643930", "garansi resmi"),
    ("iphone-13", "128", 8_200_000, "https://www.tokopedia.com/qstore-pedia/iphone-13-128gb-garansi-resmi-ibox-midnight", "garansi resmi iBox"),
    ("iphone-13", "128", 8_629_000, "https://www.tokopedia.com/vertixgadget/apple-iphone-13-128gb-256gb-512gb-series-garansi-ibox-1tahun-128-gb", "garansi iBox"),
    ("iphone-15", "128", 10_949_000, "https://www.tokopedia.com/collinsofficial/apple-iphone-15-128gb-256gb-512gb-a16-bionic-cpu-6c-gpu-5c-resmi-ibox-1731122061851133760", "resmi iBox"),
    ("iphone-15", "128", 10_989_000, "https://www.tokopedia.com/WSTOREOFFICIAL/APPLE-IPHONE-15-128GB-256GB-GARANSI-RESMI-1-TAHUN-IBOX-128GB-BLUE-D2E5D", "resmi iBox"),
    ("iphone-15", "128", 11_299_000, "https://www.tokopedia.com/primenotebook/apple-iphone-15-128gb-a16-bionic-cpu-6c-gpu-5c-resmi-ibox-1730843959521543226", "resmi iBox"),
    ("iphone-15", "128", 11_189_000, "https://www.tokopedia.com/techstudioid/ibox-apple-iphone-15-128gb-256gb-512gb-resmi-indonesia-new-segel-green-128gb-49033", "resmi iBox"),
    ("redmi-note-13", "8/256", 2_399_000, "https://www.tokopedia.com/aisyahteleshop/redmi-note-13-4g-8-128-8-256-garansi-resmi-xiaomi-8-256-bde0f", "garansi resmi"),
    ("redmi-note-13", "8/256", 2_300_000, "https://www.tokopedia.com/rv-gadgetstore/xiaomi-redmi-note-13-4g-ram-8-256-original-100-garansi-resmi-new-biru-8-256-34559", "garansi resmi"),
    ("redmi-note-13", "8/256", 2_250_000, "https://www.tokopedia.com/tokohpcantik21/xiaomi-redmi-note-13-8-256gb", ""),
    ("redmi-note-13", "8/256", 2_375_000, "https://tokopedia.com/jx-cell/xiaomi-note-13-ram-8-256gb-smartphone-garansi-resmi-indonesia-blue-a281f", "garansi resmi"),
    ("redmi-note-13", "8/256", 2_849_000, "https://www.tokopedia.com/rzlgadgetmakassar/redmi-note-13-8-256gb-resmi-hitam-22bb2", "resmi"),
    ("redmi-note-14", "8/256", 2_592_000, "https://www.tokopedia.com/ecomputex/xiaomi-redmi-note-14-4g-8-128gb-8-256gb-amoled-8-128gb-8-256gb-garansi-resmi-1730843796413252772", "garansi resmi"),
    ("redmi-note-14-5g", "8/256", 3_263_194, "https://www.tokopedia.com/gudangponsel2/xiaomi-redmi-note-14-5g-12-512-8-256-gb-ram-12gb-8gb-rom-512gb-256gb-garansi-resmi-1730816508872525306", "garansi resmi"),
    ("redmi-note-14-5g", "8/256", 3_117_000, "https://www.tokopedia.com/36shop/xiaomi-redmi-note-14-5g-8gb-256gb-12gb-512gb-garansi-resmi-1-tahun-1730817513650554258", "garansi resmi"),
    ("redmi-note-14-5g", "8/256", 3_130_000, "https://www.tokopedia.com/KREASINDOONLINE/XIAOMI-REDMI-NOTE-14-5G-NFC-8-256-12-512-RAM-8GB-12GB-INTERNAL-256GB-512GB-AI-CRAFTED-GARANSI-RESMI-1730815913289680325", "garansi resmi"),
    ("redmi-note-14-5g", "8/256", 3_299_000, "https://www.tokopedia.com/apin91/xiaomi-redmi-note-14-note14-5g-ram8-256gb-ram12-512gb-garansi-resmi-1730822710780789993", "garansi resmi"),
    ("galaxy-a55", "8/256", 5_999_000, "https://tokopedia.com/twenty-eight-1/samsung-a55-5g-8-256gb-sein-biru-muda-5e827", "SEIN"),
]

# ---------------------------------------------------------------- Uji 2: acuan harga dari iklan publik (TIDAK masuk basis data)
# Aturan: hanya iklan JUAL; model, varian, dan kondisi bekas tertulis jelas; buang iklan "dicari/dibeli/kredit/minus/mati";
# buang iklan bertanggal sebelum 1 Okt 2026 dan listing yang stoknya habis.
OLX = "https://www.olx.co.id/items/"
ACUAN = [
    ("U01", "iphone-11", "64", "bekas", [
        (4_600_000, "iphone 11 basic 64gb ibox bh 100%", OLX + "q-iPhone-11"),
        (4_899_000, "iPhone 11 64GB Second Inter Fullset Original All Operator BH 81% Black", OLX + "q-iphone-11"),
        (4_000_000, "Iphone 11 64gb ex ibox", OLX + "q-iphone-11"),
        (4_300_000, "Iphone 11 64gb purple ibox", OLX + "q-iPhone"),
        (3_000_000, "iphone 11 64gb ibox bekas (10 Nov)", OLX + "q-iphone-bekas"),
        (2_750_000, "Iphone 11 64gb hp dus kabel data", OLX + "q-11"),
        (5_300_000, "Iphone 11 64gb black ibox fullset", OLX + "q-11"),
    ]),
    ("U02", "iphone-11-pro-max", "256", "bekas", [
        (4_200_000, "4,2 jt iphone 11 promax 256", OLX + "q-iPhone-11"),
        (7_500_000, "READY IPHONE 11 PROMAX 256GB IBOX", OLX + "q-iphone-11"),
        (5_300_000, "Iphone 11 pro max 256 inter", OLX + "q-iphone-11"),
        (6_100_000, "iphone 11 promax 256GB iBox mulus lengkap", OLX + "q-11"),
    ]),
    ("U03", "iphone-13", "128", "bekas", [
        (5_500_000, "iPhone 13 128 pink all operator", OLX + "q-iPhone"),
        (5_849_000, "iPhone 13 Second Inter/IBOX - Putih, 128GB", "https://www.tokopedia.com/upstorebec/iphone-13-second-inter-ibox-putih-128gb-b015f"),
        (8_599_000, "IPHONE 13 128GB ... (kondisi: bekas)", "https://www.tokopedia.com/depasar-com-jakarta/iphone-13-128gb-256gb-512gb-pink-no-mini-pro-max-bagus-murah-bagus-128-gb-8b6ad"),
    ]),
    ("U04", "iphone-14", "128", "bekas", [
        (8_200_000, "Iphone 14 Midnight 128GB", OLX + "q-iphone-14"),
        (8_800_000, "iphone 14 128 ibox", OLX + "q-iphone-14"),
        (7_500_000, "iPhone 14 128GB Blue Resmi Cukai Fullset Original", OLX + "q-14-14"),
        (8_900_000, "iPhone 14 128Gb iBox BH 92%", OLX + "q-14-14"),
        (10_500_000, "iPhone 14 128 GB garansi iBox second (BH 93%)", "https://www.tokopedia.com/hanafistore2/iphone-14-128-gb-garansi-ibox-second"),
        (7_699_000, "IPHONE 14 128 256 GB SECOND ALL OPERATOR - 128GB", "https://www.tokopedia.com/kingstore-bdg/iphone-14-128-256-gb-second-inter-128-gb-e6955"),
    ]),
    ("U05", "iphone-14-pro", "256", "bekas", [
        (12_300_000, "Iphone 14 pro 256gb ex ibox", OLX + "q-iphone-14"),
        (8_750_000, "iPhone 14 Pro 256GB Gold ex Inter", OLX + "q-14-14"),
        (12_000_000, "IPHONE 14 PRO 256GB - SPACE BLACK", OLX + "q-14-14"),
        (12_500_000, "iPhone 14 Pro 256GB Inter Bea Cukai Mulus Original Bekas Pakai", OLX + "q-apple"),
        (12_500_000, "iPhone 14 Pro 256GB Space Black iBox", OLX + "q-apple"),
    ]),
    ("U06", "iphone-15", "128", "bekas", [
        (9_750_000, "iPhone 15 pink 128 IBOX RESMI", OLX + "q-iPhone"),
        (10_150_000, "Iphone 15 128gb green resmi", OLX + "q-apple"),
        (7_177_500, "iPhone 15 Second Original ... FULLSET MULUS - 15 128GB (stok 84)", "https://www.tokopedia.com/085211363855/iphone-15-second-original-iphone-15-bekas-fullset-mulus-15-128gb-blue-4aa70"),
        (7_350_000, "Apple iPhone 15 Second Original ... IP15 128GB (stok 982)", "https://www.tokopedia.com/OSCAR68/APPLE-IPHONE-15-SECOND-ORIGINAL-512GB-IPHONE-15-BEKAS-FULLSET-LIKE-NEW-IP15-128GB-HIJAU-E07F4"),
        (6_979_500, "Apple iPhone 15 Second Original ... IP15 128GB", "https://www.tokopedia.com/linda818/apple-iphone-15-second-original-512gb-iphone-15-bekas-fullset-mulus-ip15-128gb-biru-7e952"),
    ]),
    ("U07", "iphone-15-pro", "128", "bekas", [
        (12_000_000, "iPhone 15 Pro 128GB iBox", OLX + "q-iPhone-15"),
        (13_000_000, "iPhone 15 Pro 128GB Titanium Grey Resmi Indonesia - Mulus, Fullset", OLX + "q-iPhone-15"),
        (13_500_000, "IPHONE 15 PRO NATURAL TITANIUM EX IBOX 128 GB", OLX + "q-apple"),
    ]),
    ("U08", "galaxy-a55", "8/256", "bekas", [
        (4_600_000, "samsung galaxy a55 5g 8/256 second fullset", "https://www.tokopedia.com/find/samsung-a55-second"),
        (4_970_000, "SECOND SAMSUNG GALAXY A55 5G 8/256GB", "https://www.tokopedia.com/find/samsung-a55-second"),
        (4_685_000, "samsung A55 256gb second likenew resmi (RAM tidak disebut, diasumsikan 8GB)", "https://www.tokopedia.com/find/samsung-a55-second"),
    ]),
    ("U09", "macbook-air-m1", "", "bekas", [
        (9_100_000, "Macbook air M1 8/256gb", "https://www.olx.co.id/sukajadi_g5001287/q-macbook-air"),
        (9_500_000, "MACBOOK AIR M1 2020 8/256 13INCH DENT", "https://www.olx.co.id/sukajadi_g5001287/q-macbook-air"),
        (8_200_000, "Macbook Air M1 Gray 8/256 Ibox BH 82%", OLX + "q-macbook"),
        (7_900_000, "MacBook Air M1 2020 8/256 SSD", "https://www.olx.co.id/yogyakarta-kota_g4000072/q-macbook"),
    ]),
    ("U10", "asus-tuf-a15", "", "bekas", [
        (11_800_000, "ASUS TUF Gaming A15 FA506NC R535B3T, Ryzen 5 7535HS 16GB 512GB RTX 3050 (bekas)", "https://www.tokopedia.com/debara/asus-tuf-gaming-a15-fa506nc-r535b3t"),
        (11_500_000, "laptop asus tuf gaming a15 ryzen 7 (bekas)", "https://www.tokopedia.com/kodkod-family/laptop-asus-tuf-gaming-a15-ryzen-7"),
        (10_600_000, "Laptop Gaming Desain Asus TUF A15 Ryzen 7 VGA Nvidia RTX", OLX + "q-asus"),
    ]),
]

# ---------------------------------------------------------------- Uji 1: ekstraksi spesifikasi
# Judul iklan nyata dari OLX/Tokopedia (diakses 11 Des 2026), hanya teks produk.
# Set A dipakai saat UTS (v0.5); set B berisi judul lain untuk UAS (v1.0) agar tidak menguji data yang sama.
EKSTRAKSI_A = [
    ("A01", "IPhone 13 128GB mulus 99% fullset Resmi iBox", "Apple", "iphone-13", "128"),
    ("A02", "iphone 11 basic 64gb ibox bh 100%", "Apple", "iphone-11", "64"),
    ("A03", "Iphone 11 pro max 256 inter", "Apple", "iphone-11-pro-max", "256"),
    ("A04", "iPhone 14 Pro 256GB Inter Bea Cukai Mulus Original Bekas Pakai", "Apple", "iphone-14-pro", "256"),
    ("A05", "Samsung A35 5G 8/256 Sein Indonsia", "Samsung", "galaxy-a35", "8/256"),
    ("A06", "redmi note 13 4g ram 8/256", "Xiaomi", "redmi-note-13", "8/256"),
    ("A07", "Redmi note 13 pro plus 12/512 fullset", "Xiaomi", "redmi-note-13-pro-plus", "12/512"),
    ("A08", "Macbook Air M1 Gray 8/256 Ibox BH 82%", "Apple", "macbook-air-m1", "8/256"),
    ("A09", "ASUS TUF Gaming A15 FA506NC R535B3T Ryzen 5 7535HS 16GB 512GB 3050", "ASUS", "asus-tuf-a15", "16/512"),
    ("A10", "MacBook Air 13 inch 2020 chip M1 RAM 8/128GB", "Apple", "macbook-air-m1", "8/128"),
]
EKSTRAKSI_B = [
    ("B01", "iPhone 15 Pro 128GB Titanium Grey Resmi Indonesia – Mulus, Fullset", "Apple", "iphone-15-pro", "128"),
    ("B02", "IPHONE 11 Red 128GB EX Garansi Internasional all op", "Apple", "iphone-11", "128"),
    ("B03", "Iphone 14 Plus 128GB Blue Resmi Ibox Lengkap", "Apple", "iphone-14-plus", "128"),
    ("B04", "iPhone 13 Pro 128GB Siera Blue Fullset Original", "Apple", "iphone-13-pro", "128"),
    ("B05", "Xiaomi Redmi Note 13 5G Ram 8/256", "Xiaomi", "redmi-note-13-5g", "8/256"),
    ("B06", "samsung galaxy a55 5g 8/256 second fullset", "Samsung", "galaxy-a55", "8/256"),
    ("B07", "Samsung S26 fe 8/256", "Samsung", "galaxy-s26-fe", "8/256"),
    ("B08", "MacBook Air M1 2020 8/256 SSD – Super Kencang, Ringan, Baterai Awet", "Apple", "macbook-air-m1", "8/256"),
    ("B09", "iPhone 16 Pro Max 256 Gb Natural Titanium garansi ON Battery 100%", "Apple", "iphone-16-pro-max", "256"),
    ("B10", "Redmi Note 13 8/256 GB Original & Mulus", "Xiaomi", "redmi-note-13", "8/256"),
]
