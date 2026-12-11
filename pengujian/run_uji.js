/*
 * Menjalankan pengujian otomatis ByeMakelar dengan mesin & data yang sama persis dengan aplikasi.
 * Pemakaian: node pengujian/run_uji.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

// Pemakaian (dari folder utama repositori): node pengujian/run_uji.js
const root = path.join(__dirname, '..', 'sumber');
const versi = 'v' + require(path.join(root, 'js', 'engine.js')).VERSI.replace(/\.0$/, '');
const ctx = { window: {}, console };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'js', 'data.js'), 'utf8'), ctx);
const DATA = ctx.window.BM_DATA;
const E = require(path.join(root, 'js', 'engine.js'));
const rows = E.barisData(DATA);
const rp = (x) => x == null ? '-' : 'Rp' + Math.round(x).toLocaleString('id-ID');
const pct = (x) => (x >= 0 ? '+' : '') + (x * 100).toFixed(1) + '%';

const out = { versi, mesin: E.VERSI, dijalankan: new Date().toISOString(), uji1: {}, uji2: null, uji3: null };

function cetakUji1(label, kasus) {
  const r = E.ujiEkstraksi(kasus, DATA.katalog, rows);
  const lulus = r.filter((x) => x.lulus).length;
  console.log(`\n=== Uji 1 (${label}): ekstraksi merek, model, varian — ${lulus}/${r.length} benar`);
  r.forEach((x) => {
    console.log(`${x.lulus ? 'LULUS' : 'GAGAL'} ${x.id} | "${x.teks}"\n      harap: ${x.harap.merek} / ${x.harap.model_id} / ${x.harap.varian}` +
      `\n      hasil: ${x.hasil.merek || '-'} / ${x.hasil.model_id || '-'} / ${x.hasil.varian || '-'} (cara: ${x.hasil.cara}; kondisi: ${x.hasil.kondisi}${x.hasil.kondisiDisebut ? '' : ' (asumsi)'})`);
  });
  out.uji1[label] = { lulus, total: r.length, detail: r.map((x) => ({ id: x.id, teks: x.teks, harap: x.harap, hasil: {
    merek: x.hasil.merek, model_id: x.hasil.model_id, model: x.hasil.model, varian: x.hasil.varian, kondisi: x.hasil.kondisi,
    kondisiDisebut: x.hasil.kondisiDisebut, cara: x.hasil.cara, bh: x.hasil.bh, asal: x.hasil.asal, kelengkapan: x.hasil.kelengkapan },
    okMerek: x.okMerek, okModel: x.okModel, okVarian: x.okVarian, lulus: x.lulus })) };
}

cetakUji1('A', DATA.ekstraksiA);
if (DATA.ekstraksiB) cetakUji1('B', DATA.ekstraksiB);

const u2 = E.ujiTaksiran(DATA.acuan, rows, DATA.katalog);
const l2 = u2.filter((x) => x.lulus).length;
console.log(`\n=== Uji 2: akurasi taksiran — ${l2}/${u2.length} lulus (kriteria: acuan di dalam rentang ATAU selisih median <= 15%)`);
u2.forEach((x) => {
  const e = x.est;
  console.log(`${x.lulus ? 'LULUS' : 'GAGAL'} ${x.id} ${x.model} ${x.varian} | acuan ${rp(x.acuan)} (${x.nIklan} iklan)` +
    (e.status === 'ok' ? ` | sistem ${rp(e.bawah)}–${rp(e.atas)}, median ${rp(e.median)}, n=${e.n}${e.keyakinan ? ', keyakinan ' + e.keyakinan.label : ''} | selisih ${pct(x.selisih)} | dalam rentang: ${x.dalamRentang}` : ` | ${x.alasan}`));
});
out.uji2 = { lulus: l2, total: u2.length, detail: u2.map((x) => ({ id: x.id, model: x.model, varian: x.varian, acuan: Math.round(x.acuan),
  nIklan: x.nIklan, status: x.est.status, n: x.est.n, bawah: x.est.bawah, median: x.est.median, atas: x.est.atas,
  keyakinan: x.est.keyakinan ? x.est.keyakinan.label : null, selisih: x.selisih, dalamRentang: x.dalamRentang, lulus: x.lulus, alasan: x.alasan || null })) };
const mape = u2.filter((x) => x.est.status === 'ok').map((x) => Math.abs(x.selisih));
if (mape.length) {
  out.uji2.mape = mape.reduce((a, b) => a + b, 0) / mape.length;
  console.log(`Rata-rata selisih absolut median (MAPE): ${(out.uji2.mape * 100).toFixed(1)}%`);
}

if (E.ujiPenilaian) {
  const u3 = E.ujiPenilaian(rows, DATA.katalog, DATA.skenarioUji3 || null);
  const l3 = u3.filter((x) => x.lulus).length;
  console.log(`\n=== Uji 3: penilaian harga & mode jual — ${l3}/${u3.length} lulus`);
  u3.forEach((x) => console.log(`${x.lulus ? 'LULUS' : 'GAGAL'} ${x.id} ${x.deskripsi} | harap: ${x.harap} | hasil: ${x.hasil}`));
  out.uji3 = { lulus: l3, total: u3.length, detail: u3 };
}

fs.writeFileSync(path.join(__dirname, `hasil_uji_${versi}.json`), JSON.stringify(out, null, 2));
console.log(`\nTersimpan: pengujian/hasil_uji_${versi}.json`);
