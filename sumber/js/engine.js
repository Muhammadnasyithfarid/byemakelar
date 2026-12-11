/*
 * ByeMakelar - mesin ekstraksi, taksiran, penilaian harga, dan saran harga jual
 * Versi 1.0 (produk UAS): empat fitur MVP.
 *   F1 ekstraksi spesifikasi (teks lokal + AI untuk tangkapan layar di aplikasi)
 *   F2 taksiran rentang harga (bobot kebaruan data, penyaring pencilan, cadangan varian, tingkat keyakinan)
 *   F3 penilaian harga tawaran + indikasi risiko (mode beli)
 *   F4 saran harga pasang/target/batas bawah + analisis tawaran pembeli (mode jual)
 * Berjalan di browser (window.BM_ENGINE) dan di Node.js (module.exports) untuk pengujian otomatis.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BM_ENGINE = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var VERSI = '1.0.0';
  var PARUH_HARI = 60;          // bobot data turun setengah setiap 60 hari
  var AMBANG_MURAH = 0.80;      // < 80% dari taksiran unit -> Terlalu Murah
  var AMBANG_MAHAL = 1.15;      // > 115% dari taksiran unit -> Kemahalan
  var AMBANG_SANGAT_MURAH = 0.65;
  // Koreksi premi toko: harga pricelist toko bekas (sudah termasuk garansi toko) lebih tinggi daripada iklan perorangan.
  // Bukti di data: iPhone 17 Pro Max 256GB toko Rp22,0-22,3 jt vs iklan OLX Rp19-20 jt (~0,88); iPhone 13/14 128GB ex-iBox
  // toko vs rentang ex-iBox medcom (~0,94). Dipakai titik tengah 0,92 karena sasaran ByeMakelar adalah transaksi antarperorangan.
  var KOREKSI_TOKO = 0.92;

  /* ---------------------------------------------------------- normalisasi teks */
  function normalisasi(teks) {
    var t = ' ' + String(teks || '').toLowerCase() + ' ';
    t = t.replace(/(\d),(\d)/g, '$1.$2');
    t = t.replace(/[–—|,;:()\[\]{}"'!?*#_~]/g, ' ');
    t = t.replace(/(\d{2,4})\s*(?:gigabyte|giga|gb|g)\b/g, '$1gb');
    t = t.replace(/(\d)\s*gb\b/g, '$1gb');
    t = t.replace(/(\d)\s*(?:terabyte|tera|tb)\b/g, '$1tb');
    t = t.replace(/\b(?:i\s?phone|ifone|iphon|ipon|aifon|ipone)\b/g, 'iphone');
    t = t.replace(/\biphone(\d)/g, 'iphone $1');
    t = t.replace(/\bip\s?(\d{1,2})(?!\d)/g, 'iphone $1');
    t = t.replace(/\bpro\s*-?\s*max\b|\bpromax\b/g, 'pro max');
    t = t.replace(/\b(1[1-8])\s?pm\b/g, '$1 pro max');
    t = t.replace(/\bpro\s*\+|\bpro\s+plus\b/g, 'pro plus');
    t = t.replace(/\bmac\s+book\b/g, 'macbook');
    t = t.replace(/\bmba\b/g, 'macbook air');
    t = t.replace(/\bmbp\b/g, 'macbook pro');
    return t.replace(/\s+/g, ' ');
  }

  /* ---------------------------------------------------------- deteksi model */
  var LAPTOP = [
    ['macbook-air-m1', /macbook\s+air\b.*\bm1\b|\bm1\b.*macbook\s+air/],
    ['macbook-air-m2', /macbook\s+air\b.*\bm2\b|\bm2\b.*macbook\s+air/],
    ['macbook-pro-m1', /macbook\s+pro\b.*\bm1\b/],
    ['asus-tuf-a15', /\btuf\b.*\ba15\b|\bfa50[67]\w*/],
    ['asus-tuf-f15', /\btuf\b.*\bf15\b|\bfx50[67]\w*/],
    ['asus-vivobook-16x', /vivobook\s*16x|\bk3605\w*/],
    ['acer-nitro-v15', /nitro\s*v\s?15|\banv15\w*/],
    ['hp-victus-15', /\bvictus\b/],
    ['lenovo-ideapad-gaming-3', /ideapad\s+gaming\s*3/],
    ['lenovo-ideapad-slim-3', /ideapad\s+slim\s*3/],
    ['lenovo-loq-15', /\bloq\b/],
    ['msi-thin-a15', /\bthin\s*a15\b/],
    ['axioo-pongo-725', /pongo\s*725/]
  ];

  function indeks(katalog) {
    var m = {};
    katalog.forEach(function (k) { m[k.id] = k; });
    return m;
  }

  function deteksiModel(t, byId) {
    var m, id;
    m = t.match(/\biphone\s*(se\s*(?:2|3|20(?:20|22))?|1[1-8]e?|air|xr)\b\s*(pro max|pro|plus|mini)?/);
    if (m) {
      var gen = m[1].replace(/\s+/g, '');
      if (/^se/.test(gen)) gen = /3|2022/.test(gen) ? 'se-3' : 'se-2';
      id = 'iphone-' + gen + (m[2] ? '-' + m[2].replace(' ', '-') : '');
      if (byId[id]) return { id: id, cara: 'pola', pos: m.index, len: m[0].length };
      if (byId['iphone-' + gen]) return { id: 'iphone-' + gen, cara: 'pola', pos: m.index, len: m[0].length };
    }
    m = t.match(/\b(?:samsung|galaxy|sam|ss)\s+(?:galaxy\s+)?(?:([as])\s?(\d{2})\s*(fe|ultra|plus)?|z\s?(fold|flip)\s?(\d))/);
    if (m) {
      id = m[1] ? 'galaxy-' + m[1] + m[2] + (m[3] ? '-' + m[3] : '') : 'galaxy-z-' + m[4] + m[5];
      if (byId[id]) return { id: id, cara: 'pola', pos: m.index, len: m[0].length };
    }
    m = t.match(/\b(?:xiaomi\s+)?redmi\s+note\s?(\d{2})\s*(pro plus|pro)?\s*(5g|4g)?|\bxiaomi\s+note\s?(\d{2})\s*(pro plus|pro)?\s*(5g|4g)?/);
    if (m) {
      var n = m[1] || m[4], suf = m[2] || m[5] || '', net = m[3] || m[6] || '';
      id = 'redmi-note-' + n + (suf === 'pro plus' ? '-pro-plus' : suf === 'pro' ? (net === '5g' ? '-pro-5g' : '-pro') : (net === '5g' ? '-5g' : ''));
      if (byId[id]) return { id: id, cara: 'pola', pos: m.index, len: m[0].length };
    }
    m = t.match(/\bredmi\s+(\d{2})(c)?\b/);
    if (m) {
      id = 'redmi-' + m[1] + (m[2] || '');
      if (byId[id]) return { id: id, cara: 'pola', pos: m.index, len: m[0].length };
    }
    for (var i = 0; i < LAPTOP.length; i++) {
      var mm = t.match(LAPTOP[i][1]);
      if (mm && byId[LAPTOP[i][0]]) return { id: LAPTOP[i][0], cara: 'pola', pos: mm.index, len: mm[0].length };
    }
    return null;
  }

  function trigram(s) {
    var g = {}, x = '  ' + s + ' ';
    for (var i = 0; i < x.length - 2; i++) g[x.substr(i, 3)] = (g[x.substr(i, 3)] || 0) + 1;
    return g;
  }
  function dice(a, b) {
    var ga = trigram(a), gb = trigram(b), inter = 0, na = 0, nb = 0, k;
    for (k in ga) { na += ga[k]; if (gb[k]) inter += Math.min(ga[k], gb[k]); }
    for (k in gb) nb += gb[k];
    return na + nb ? (2 * inter) / (na + nb) : 0;
  }
  function deteksiFuzzy(t, katalog) {
    var tok = t.trim().split(' '), best = null;
    katalog.forEach(function (k) {
      var nama = normalisasi(k.nama).trim().replace(/\s*\(.*\)$/, ''), n = nama.split(' ').length;
      for (var w = Math.max(1, n - 1); w <= n + 1; w++) {
        for (var i = 0; i + w <= tok.length; i++) {
          var s = dice(tok.slice(i, i + w).join(' '), nama);
          if (!best || s > best.skor) best = { id: k.id, skor: s };
        }
      }
    });
    return best && best.skor >= 0.62 ? { id: best.id, cara: 'kemiripan', skor: best.skor } : null;
  }

  /* ---------------------------------------------------------- varian */
  function ekstrakVarian(t, kat, det) {
    var ram = null, sto = null, m, asumsi = '';
    m = t.match(/\b(\d{1,2})\s*(?:gb)?\s*(?:\+\s*\d{1,2}\s*(?:gb)?\s*)?\/\s*(\d{2,4}|1)\s*(gb|tb)?(?![\d%])/);
    if (m) { ram = +m[1]; sto = m[3] === 'tb' || m[2] === '1' ? 1024 * +m[2] : +m[2]; }
    if (sto === null) {
      var gbs = [], re = /\b(\d{1,4})gb\b/g, g;
      while ((g = re.exec(t))) gbs.push(+g[1]);
      var tb = t.match(/\b([12])tb\b/);
      var besar = gbs.filter(function (x) { return x >= 32; });
      var kecil = gbs.filter(function (x) { return x <= 32; });
      if (besar.length) sto = besar[0];
      else if (tb) sto = 1024 * +tb[1];
      if (kecil.length && (kat && kat.mode !== 'storage')) ram = kecil[0];
      if (!ram) { var r = t.match(/\bram\s*(\d{1,2})/); if (r) ram = +r[1]; }
    }
    // v1.0: angka penyimpanan tanpa satuan ("11 pro max 256 inter") bila cocok dengan varian resmi model
    if (sto === null && kat && kat.storages && kat.storages.length) {
      var sisa = det && det.pos != null ? t.slice(det.pos + det.len) : t;
      var re2 = /(?:^|\s)(64|128|256|512)(?=\s|$)/g, b;
      while ((b = re2.exec(sisa))) {
        if (kat.storages.indexOf(+b[1]) >= 0) { sto = +b[1]; asumsi = 'penyimpanan ditulis tanpa satuan GB'; break; }
      }
    }
    if (!kat) return { ram: ram, storage: sto, varian: '', asumsi: asumsi };
    var varian = '';
    if (kat.mode === 'storage') varian = sto ? String(sto) : '';
    else varian = (ram && sto) ? ram + '/' + sto : (sto ? '?/' + sto : '');
    return { ram: ram, storage: sto, varian: varian, asumsi: asumsi };
  }

  // RAM yang paling sering muncul di data untuk model+penyimpanan yang sama (untuk "A55 256GB")
  function tebakRam(model_id, storage, rows) {
    var hit = {};
    rows.forEach(function (r) {
      if (r.model_id === model_id && r.varian && r.varian.split('/')[1] === String(storage)) {
        var ram = r.varian.split('/')[0]; hit[ram] = (hit[ram] || 0) + 1;
      }
    });
    var best = null;
    Object.keys(hit).forEach(function (k) { if (!best || hit[k] > hit[best]) best = k; });
    return best;
  }

  /* ---------------------------------------------------------- atribut lain & sinyal risiko */
  function ekstrakKondisi(t) {
    var bekas = /\b(bekas|second|seken|sekon|2nd|preloved|pre owned|eks|ex|mulus|lecet|pemakaian|pakai|like new|seperti baru|rasa baru|battery health|bh\s?\d{2})\b/.test(t);
    var baru = /\b(bnib|segel|brand new|baru|new)\b/.test(t.replace(/like new|seperti baru|rasa baru/g, ''));
    if (bekas) return { kondisi: 'bekas', disebut: true };
    if (baru) return { kondisi: 'baru', disebut: true };
    return { kondisi: 'bekas', disebut: false };
  }

  function ekstrakLain(t) {
    var out = {};
    var bh = t.match(/\b(?:bh|battery health|batre|baterai|battery|batt)\s*(\d{2,3})\s*%?/);
    if (bh && +bh[1] <= 100) out.bh = +bh[1];
    if (/\b(fullset|full set|lengkap|fullbox|dus|box)\b/.test(t)) out.kelengkapan = 'fullset';
    else if (/\b(batangan|unit only|hp only|unit saja|tanpa dus)\b/.test(t)) out.kelengkapan = 'unit saja';
    var asal = [['resmi', /\b(ibox|resmi|sein|tam|digimap|erafone)\b/], ['inter', /\b(inter|internasional)\b/], ['bc', /\b(bea cukai|beacukai|cukai|bc)\b/]];
    var pos = 1e9;
    asal.forEach(function (a) { var i = t.search(a[1]); if (i >= 0 && i < pos) { pos = i; out.asal = a[0]; } });
    var h = t.match(/\brp\.?\s*(\d{1,3}(?:[.,]\d{3})+|\d{4,})/);
    if (h) out.harga = +h[1].replace(/[.,]/g, '');
    else {
      h = t.match(/\b(\d{1,2}(?:[.,]\d{1,2})?)\s*(?:jt|juta|jutaan)\b/);
      if (h) out.harga = Math.round(parseFloat(h[1].replace(',', '.')) * 1e6);
    }
    // kerusakan: abaikan frasa penyangkal seperti "no minus", "tanpa minus", "tidak ada minus", "bebas lecet"
    var tm = t.replace(/\b(?:no|non|tanpa|tidak ada|tdk ada|gak ada|ga ada|nggak ada|ngga ada|bebas|zero|nol|0)\s*(?:minus|retak|lecet|rusak|kendala)\b/g, ' ');
    if (/\b(minus|retak|pecah|rusak|mati total|face ?id (?:off|mati|rusak)|fid off|true ?tone (?:off|hilang)|lcd (?:shadow|bergaris|retak)|ganti lcd|bukan ori)\b/.test(tm)) out.minus = true;
    return out;
  }

  var POLA_RISIKO = [
    ['transfer', /\b(transfer dulu|tf dulu|dp dulu|bayar dulu|full transfer|tanpa cod|no cod|gak bisa cod|ga bisa cod|tidak bisa cod|tidak melayani cod)\b/,
      'Penjual meminta transfer atau DP sebelum barang dicek', 'tinggi'],
    ['akun', /\b(icloud|akun google|frp|terkunci|kunci akun|lock)\b/, 'Disebut ada akun/kunci perangkat (iCloud/FRP)', 'tinggi'],
    ['imei', /\b(imei (?:tidak terdaftar|blokir|diblokir|ilegal|off|mati)|no imei|wifi only|wifi saja|no sim|tanpa sinyal|sinyal hilang)\b/,
      'Masalah IMEI atau sinyal disebut (unit bisa tidak terpakai di jaringan Indonesia)', 'tinggi'],
    ['tiruan', /\b(replika|kw|clone|hdc|super copy|copy ori)\b/, 'Indikasi barang tiruan', 'tinggi'],
    ['modif', /\b(bypass|jailbreak|root|unlock paksa)\b/, 'Perangkat dimodifikasi (bypass/root)', 'sedang'],
    ['urgensi', /\b(butuh uang|butuh duit|bu|cepat laku|jual cepat|harga miring|murah banget|buruan)\b/, 'Bahasa mendesak (butuh uang/jual cepat) — sering dipakai untuk menekan pembeli', 'rendah'],
    ['rekber', /\b(rekber|rekening bersama)\b/, 'Menawarkan rekber: pastikan layanan resmi yang Anda pilih sendiri, bukan tautan dari penjual', 'sedang'],
    ['kredit', /\b(kredit|cicilan|tanpa bi checking|cairin|limit)\b/, 'Iklan kredit/pembiayaan, bukan harga jual tunai', 'sedang'],
    ['stok', /\bstok\s*(\d{2,})\b|\bstok banyak\b|\bready banyak\b/, 'Stok banyak untuk barang "bekas" — tidak lazim untuk penjual perorangan', 'sedang']
  ];

  function deteksiRisiko(t) {
    var out = [];
    POLA_RISIKO.forEach(function (p) { if (p[1].test(t)) out.push({ kode: p[0], teks: p[2], tingkat: p[3] }); });
    if (/^\s*(dicari|di ?beli|beli|wtb|cari|mencari|terima|tawarin|stop)\b/.test(t) || /\b(dibeli cash|beli cepat|beli semua|siap beli)\b/.test(t))
      out.unshift({ kode: 'pencarian', teks: 'Ini tampak iklan MENCARI/MEMBELI barang, bukan menjual — harganya bukan harga jual', tingkat: 'info' });
    return out;
  }

  /* ---------------------------------------------------------- ekstraksi utama (F1) */
  function ekstrak(teks, katalog, rows) {
    var byId = indeks(katalog), t = normalisasi(teks);
    var det = deteksiModel(t, byId) || deteksiFuzzy(t, katalog);
    var kat = det ? byId[det.id] : null;
    var v = ekstrakVarian(t, kat, det), k = ekstrakKondisi(t), lain = ekstrakLain(t);
    var hasil = {
      teks: teks, normal: t.trim(),
      model_id: kat ? kat.id : '', model: kat ? kat.nama : '', merek: kat ? kat.merek : '', kategori: kat ? kat.kategori : '',
      cara: det ? det.cara : 'tidak ditemukan', varian: v.varian, ram: v.ram, storage: v.storage,
      kondisi: k.kondisi, kondisiDisebut: k.disebut, asumsi: v.asumsi ? [v.asumsi] : [], risiko: deteksiRisiko(t)
    };
    for (var key in lain) hasil[key] = lain[key];
    if (!k.disebut) hasil.asumsi.push('kondisi tidak disebut, dianggap bekas');
    if (kat && kat.mode === 'ram_storage' && hasil.varian.indexOf('?/') === 0 && rows) {
      var ram = tebakRam(kat.id, v.storage, rows);
      if (ram) { hasil.varian = ram + '/' + v.storage; hasil.ram = +ram; hasil.asumsi.push('RAM tidak disebut, diasumsikan ' + ram + 'GB (varian paling umum)'); }
    }
    hasil.lengkap = !!(hasil.model_id && hasil.varian && hasil.varian.indexOf('?') < 0);
    return hasil;
  }

  // Petakan jawaban AI (JSON) ke katalog lewat ekstraktor lokal agar ID tetap konsisten
  function dariJawabanAI(obj, katalog, rows) {
    obj = obj || {};
    var teks = [obj.merek, obj.model, obj.varian, obj.ram ? obj.ram + 'gb' : '', obj.penyimpanan ? obj.penyimpanan + 'gb' : '',
      obj.kondisi, obj.kelengkapan, obj.asal_unit, obj.kesehatan_baterai ? 'bh ' + obj.kesehatan_baterai : ''].filter(Boolean).join(' ');
    var e = ekstrak(teks + ' ' + (obj.ringkasan_teks || ''), katalog, rows);
    if (obj.harga && +obj.harga > 0) e.harga = Math.round(+obj.harga);
    if (obj.kondisi === 'baru' || obj.kondisi === 'bekas') { e.kondisi = obj.kondisi; e.kondisiDisebut = true; }
    e.cara = 'AI (tangkapan layar)';
    e.teks = obj.ringkasan_teks || teks;
    return e;
  }

  /* ---------------------------------------------------------- statistik */
  function kuantil(sorted, q) {
    if (!sorted.length) return null;
    var pos = (sorted.length - 1) * q, lo = Math.floor(pos), hi = Math.ceil(pos);
    return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
  }
  // kuantil berbobot dengan interpolasi titik-tengah
  function kuantilBerbobot(items, q) {
    var W = 0, c = 0, pts = [];
    items.forEach(function (it) { W += it.w; });
    items.forEach(function (it) { pts.push({ x: it.x, s: (c + it.w / 2) / W }); c += it.w; });
    if (q <= pts[0].s) return pts[0].x;
    if (q >= pts[pts.length - 1].s) return pts[pts.length - 1].x;
    for (var i = 1; i < pts.length; i++) {
      if (q <= pts[i].s) {
        var a = pts[i - 1], b = pts[i];
        return a.x + (b.x - a.x) * (q - a.s) / (b.s - a.s);
      }
    }
    return pts[pts.length - 1].x;
  }

  function barisData(DATA) {
    return DATA.harga.map(function (r) {
      var s = DATA.sumber[r[5]] || {};
      return { model_id: r[0], varian: r[1], kondisi: r[2], harga: r[3], jenis_titik: r[4], kode_sumber: r[5],
               catatan: r[6], url: r[7] || s.url, sumber: s.nama, jenis_sumber: s.jenis, tanggal: s.tanggal };
    });
  }

  function umurHari(tgl, acuan) { return Math.max(0, (Date.parse(acuan) - Date.parse(tgl)) / 864e5); }
  function bulat50(x) { return Math.round(x / 50000) * 50000; }

  /* ---------------------------------------------------------- taksiran (F2) */
  function pilihBaris(spec, rows, kat) {
    return rows.filter(function (r) {
      return r.model_id === spec.model_id && r.kondisi === spec.kondisi && r.jenis_sumber !== 'tradein' &&
        (kat.mode === 'none' || r.varian === spec.varian || r.varian === '');
    });
  }

  function taksir(spec, rows, katalog, opsi) {
    opsi = opsi || {};
    var acuan = opsi.tanggalAcuan || '2026-12-11';
    var kat = indeks(katalog)[spec.model_id];
    if (!kat) return { status: 'model_tidak_dikenal' };
    var pilih = pilihBaris(spec, rows, kat), cadangan = null;
    var exact = pilih.filter(function (r) { return r.varian === spec.varian; }).length;

    // cadangan varian: pinjam data varian lain dari model yang sama, disesuaikan +-10% per kelipatan penyimpanan
    if (kat.mode !== 'none' && exact === 0 && spec.varian) {
      var target = +String(spec.varian).split('/').pop();
      var lain = rows.filter(function (r) {
        return r.model_id === spec.model_id && r.kondisi === spec.kondisi && r.jenis_sumber !== 'tradein' && r.varian && r.varian !== spec.varian;
      });
      if (lain.length) {
        cadangan = 'Belum ada data untuk varian ini; memakai varian lain dari model yang sama (disesuaikan ±10% per kelipatan penyimpanan)';
        lain.forEach(function (r) {
          var s = +String(r.varian).split('/').pop(), f = Math.pow(1.10, Math.log(target / s) / Math.LN2);
          var c = {}; for (var k in r) c[k] = r[k];
          c.harga = Math.round(r.harga * f); c.disesuaikan = r.varian; pilih.push(c);
        });
      }
    }
    if (!pilih.length) return { status: 'tidak_ada_data', n: 0 };

    var koreksiToko = 0;
    var items = pilih.map(function (r) {
      var x = r.harga;
      if (spec.kondisi === 'bekas' && r.jenis_sumber === 'toko_bekas') { x = Math.round(x * KOREKSI_TOKO); koreksiToko++; }
      return { x: x, w: Math.pow(0.5, umurHari(r.tanggal, acuan) / PARUH_HARI) * (r.disesuaikan ? 0.5 : 1), r: r };
    }).sort(function (a, b) { return a.x - b.x; });

    // penyaring pencilan: |x - median| > 3 x MAD (robust), hanya bila data >= 5
    var dibuang = [];
    if (items.length >= 5) {
      var xs = items.map(function (i) { return i.x; });
      var med0 = kuantil(xs, 0.5);
      var mad = kuantil(xs.map(function (x) { return Math.abs(x - med0); }).sort(function (a, b) { return a - b; }), 0.5) * 1.4826;
      if (mad > 0) {
        items = items.filter(function (i) {
          var keep = Math.abs(i.x - med0) <= 3 * mad;
          if (!keep) dibuang.push(i.r);
          return keep;
        });
      }
    }
    var bawah = kuantilBerbobot(items, 0.25), median = kuantilBerbobot(items, 0.5), atas = kuantilBerbobot(items, 0.75);
    var sumber = [];
    items.forEach(function (i) { if (sumber.indexOf(i.r.sumber) < 0) sumber.push(i.r.sumber); });
    var tgl = items.map(function (i) { return i.r.tanggal; }).sort();
    var baru = items.filter(function (i) { return umurHari(i.r.tanggal, acuan) <= 60; }).length;
    var sebaran = median ? (atas - bawah) / median : 1;

    // tingkat keyakinan
    var skor = Math.min(sumber.length, 4) + (baru >= 2 ? 2 : baru) + (sebaran <= 0.15 ? 2 : sebaran <= 0.30 ? 1 : 0) - (cadangan ? 2 : 0);
    var alasan = [sumber.length + ' sumber', baru + ' data ≤ 60 hari', 'sebaran kuartil ' + Math.round(sebaran * 100) + '%'];
    if (cadangan) alasan.push('memakai varian lain');
    var keyakinan = { label: skor >= 6 ? 'Tinggi' : skor >= 3 ? 'Sedang' : 'Rendah', skor: skor, alasan: alasan };

    var trade = rows.filter(function (r) { return r.model_id === spec.model_id && r.jenis_sumber === 'tradein'; });
    return {
      status: 'ok', n: items.length, sumber: sumber, koreksiToko: koreksiToko,
      rows: items.map(function (i) { var c = {}; for (var k in i.r) c[k] = i.r[k]; c.bobot = i.w; c.hargaDipakai = i.x; return c; }),
      bawah: bawah, median: median, atas: atas, min: items[0].x, max: items[items.length - 1].x,
      periode: [tgl[0], tgl[tgl.length - 1]], dataBaru: baru, sebaran: sebaran, keyakinan: keyakinan,
      cadangan: cadangan, dibuang: dibuang, tradein: trade.length ? trade[0] : null
    };
  }

  /* ---------------------------------------------------------- penyesuaian untuk unit tertentu */
  // Faktor asal unit iPhone diturunkan dari data medcom (3 Nov 2026): rentang ex-iBox vs ex-inter vs umum untuk iPhone 13/14 128GB
  function faktorUnit(spec, kat) {
    var f = 1, catatan = [];
    if (kat && kat.merek === 'Apple' && kat.kategori === 'ponsel' && spec.kondisi === 'bekas') {
      if (spec.asal === 'resmi') { f *= 1.15; catatan.push(['Unit resmi (iBox/garansi resmi)', 0.15]); }
      else if (spec.asal === 'inter') { f *= 0.80; catatan.push(['Unit internasional (inter)', -0.20]); }
      else if (spec.asal === 'bc') { f *= 1.03; catatan.push(['Unit Bea Cukai', 0.03]); }
    }
    if (spec.kondisi === 'bekas' && spec.bh) {
      if (spec.bh < 80) { f *= 0.94; catatan.push(['Kesehatan baterai < 80% (perlu ganti baterai)', -0.06]); }
      else if (spec.bh < 90) { f *= 0.97; catatan.push(['Kesehatan baterai 80–89%', -0.03]); }
    }
    if (spec.kelengkapan === 'fullset') { f *= 1.02; catatan.push(['Kelengkapan fullset', 0.02]); }
    else if (spec.kelengkapan === 'unit saja') { f *= 0.96; catatan.push(['Hanya unit (tanpa dus/aksesori)', -0.04]); }
    if (spec.minus) { f *= 0.85; catatan.push(['Ada minus/kerusakan disebut', -0.15]); }
    return { faktor: f, catatan: catatan };
  }

  /* ---------------------------------------------------------- penilaian harga tawaran (F3, mode beli) */
  function nilaiTawaran(spec, harga, est, katalog) {
    if (!est || est.status !== 'ok' || !harga) return null;
    var kat = indeks(katalog)[spec.model_id];
    var fu = faktorUnit(spec, kat);
    var acuan = est.median * fu.faktor, r = harga / acuan;
    var label = r < AMBANG_MURAH ? 'Terlalu Murah' : r > AMBANG_MAHAL ? 'Kemahalan' : 'Wajar';
    var alasan = [];
    var persen = Math.round(Math.abs(1 - r) * 100);
    if (label === 'Wajar') alasan.push('Harga tawaran ' + (r >= 1 ? persen + '% di atas' : persen + '% di bawah') + ' taksiran untuk unit ini — masih dalam batas wajar (−20% s.d. +15%).');
    else if (label === 'Terlalu Murah') alasan.push('Harga tawaran ' + persen + '% di bawah taksiran untuk unit ini. Harga yang jauh di bawah pasar sering dipakai untuk memancing transfer cepat.');
    else alasan.push('Harga tawaran ' + persen + '% di atas taksiran untuk unit ini. Coba tawar mendekati taksiran atau bandingkan iklan lain.');
    var flags = (spec.risiko || []).slice();
    if (r < AMBANG_SANGAT_MURAH) flags.unshift({ kode: 'harga', teks: 'Harga ' + persen + '% di bawah pasar — pola umum pada iklan penipuan', tingkat: 'tinggi' });
    if (spec.bh && spec.bh < 80) flags.push({ kode: 'bh', teks: 'Kesehatan baterai ' + spec.bh + '% — siapkan biaya ganti baterai', tingkat: 'rendah' });
    if (spec.minus) flags.push({ kode: 'minus', teks: 'Iklan menyebut ada minus/kerusakan — cek langsung sebelum membayar', tingkat: 'sedang' });
    if (est.keyakinan && est.keyakinan.label === 'Rendah') flags.push({ kode: 'data', teks: 'Data pembanding masih sedikit; gunakan hasil ini dengan hati-hati', tingkat: 'info' });
    return { label: label, rasio: r, acuanUnit: acuan, faktor: fu, alasan: alasan, risiko: flags };
  }

  /* ---------------------------------------------------------- saran harga jual (F4, mode jual) */
  function saranJual(spec, est, katalog) {
    if (!est || est.status !== 'ok') return null;
    var kat = indeks(katalog)[spec.model_id];
    var fu = faktorUnit(spec, kat);
    var target = bulat50(est.median * fu.faktor);
    var pasang = bulat50(Math.max(est.atas * fu.faktor, target * 1.08));
    var bawah = bulat50(Math.max(est.bawah * fu.faktor, target * 0.90));
    if (bawah > target) bawah = target;
    return { pasang: pasang, target: target, batasBawah: bawah, faktor: fu, tradein: est.tradein };
  }
  function nilaiTawaranPembeli(saran, tawaran) {
    if (!saran || !tawaran) return null;
    if (tawaran >= saran.target) return { label: 'Bagus', teks: 'Setara atau di atas target — layak diterima.' };
    if (tawaran >= saran.batasBawah) return { label: 'Wajar', teks: 'Di antara batas bawah dan target — masih bisa dinegosiasikan.' };
    var p = Math.round((1 - tawaran / saran.batasBawah) * 100);
    return { label: 'Tidak wajar', teks: 'Lebih rendah ' + p + '% dari batas bawah Anda — tolak atau ajukan harga balik.' };
  }

  /* ---------------------------------------------------------- pengujian */
  function ujiEkstraksi(kasus, katalog, rows) {
    return kasus.map(function (c) {
      var e = ekstrak(c.teks, katalog, rows);
      var okMerek = e.merek === c.merek, okModel = e.model_id === c.model_id, okVarian = e.varian === c.varian;
      return { id: c.id, teks: c.teks, harap: c, hasil: e, okMerek: okMerek, okModel: okModel, okVarian: okVarian,
               lulus: okMerek && okModel && okVarian };
    });
  }

  function ujiTaksiran(acuan, rows, katalog) {
    var byId = indeks(katalog);
    return acuan.map(function (a) {
      var ref = a.iklan.reduce(function (s, x) { return s + x.harga; }, 0) / a.iklan.length;
      var est = taksir({ model_id: a.model_id, varian: a.varian, kondisi: a.kondisi }, rows, katalog);
      var out = { id: a.id, model: byId[a.model_id].nama, varian: a.varian, acuan: ref, nIklan: a.iklan.length, est: est };
      if (est.status !== 'ok') { out.lulus = false; out.alasan = 'data pembanding tidak tersedia'; return out; }
      out.selisih = (est.median - ref) / ref;
      out.dalamRentang = ref >= est.bawah && ref <= est.atas;
      out.lulus = out.dalamRentang || Math.abs(out.selisih) <= 0.15;
      return out;
    });
  }

  // Uji 3 (rencana pengujian proposal): tawaran -40%, setara, +30%; tawaran pembeli di bawah batas bawah; dua iklan nyata
  function ujiPenilaian(rows, katalog) {
    var byId = indeks(katalog), hasil = [];
    var barang = [
      { model_id: 'iphone-13', varian: '128', kondisi: 'bekas' },
      { model_id: 'galaxy-a55', varian: '8/256', kondisi: 'bekas' },
      { model_id: 'macbook-air-m1', varian: '', kondisi: 'bekas' }
    ];
    barang.forEach(function (s) {
      var est = taksir(s, rows, katalog), nama = byId[s.model_id].nama + (s.varian ? ' ' + s.varian : '');
      [[0.6, 'Terlalu Murah', '40% di bawah'], [1.0, 'Wajar', 'setara'], [1.3, 'Kemahalan', '30% di atas']].forEach(function (c) {
        var harga = Math.round(est.median * c[0]), n = nilaiTawaran(s, harga, est, katalog);
        hasil.push({ id: 'P' + (hasil.length + 1), deskripsi: nama + ' — tawaran ' + c[2] + ' pasar (' + rp(harga) + ')',
                     harap: c[1], hasil: n.label, lulus: n.label === c[1] });
      });
      var sj = saranJual(s, est, katalog);
      var rendah = Math.round(sj.batasBawah * 0.85), ok = sj.target;
      [[rendah, 'Tidak wajar', 'tawaran pembeli 15% di bawah batas bawah'], [ok, 'Bagus', 'tawaran pembeli setara target']].forEach(function (c) {
        var n = nilaiTawaranPembeli(sj, c[0]);
        hasil.push({ id: 'P' + (hasil.length + 1), deskripsi: nama + ' (mode jual: pasang ' + rp(sj.pasang) + ', target ' + rp(sj.target) +
                     ', batas bawah ' + rp(sj.batasBawah) + ') — ' + c[2] + ' (' + rp(c[0]) + ')', harap: c[1], hasil: n.label, lulus: n.label === c[1] });
      });
    });
    // dua iklan nyata (Tokopedia & OLX, diakses 11 Des 2026) diproses dari teks sampai penilaian
    [['iPhone 15 Second Original iPhone 15 Bekas FULLSET MULUS - 15 128GB, Blue', 7177500, 'Terlalu Murah'],
     ['iPhone 14 128Gb iBox BH 92%', 8900000, 'Wajar']].forEach(function (c) {
      var e = ekstrak(c[0], katalog, rows), est = taksir(e, rows, katalog), n = nilaiTawaran(e, c[1], est, katalog);
      hasil.push({ id: 'P' + (hasil.length + 1), deskripsi: 'Iklan nyata: "' + c[0] + '" ' + rp(c[1]) + ' (taksiran unit ' + rp(n.acuanUnit) + ')',
                   harap: c[2], hasil: n.label, lulus: n.label === c[2] });
    });
    return hasil;
  }
  function rp(x) { return 'Rp' + Math.round(x).toLocaleString('id-ID'); }

  return { VERSI: VERSI, normalisasi: normalisasi, ekstrak: ekstrak, dariJawabanAI: dariJawabanAI, taksir: taksir,
           kuantil: kuantil, kuantilBerbobot: kuantilBerbobot, barisData: barisData, faktorUnit: faktorUnit,
           nilaiTawaran: nilaiTawaran, saranJual: saranJual, nilaiTawaranPembeli: nilaiTawaranPembeli, deteksiRisiko: deteksiRisiko,
           ujiEkstraksi: ujiEkstraksi, ujiTaksiran: ujiTaksiran, ujiPenilaian: ujiPenilaian, indeks: indeks, bulat50: bulat50,
           AMBANG: { murah: AMBANG_MURAH, mahal: AMBANG_MAHAL, sangatMurah: AMBANG_SANGAT_MURAH, paruhHari: PARUH_HARI, koreksiToko: KOREKSI_TOKO } };
}));
