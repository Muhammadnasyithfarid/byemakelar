/* ByeMakelar v1.0 — logika antarmuka (produk UAS) */
{
  const D = window.BM_DATA, E = window.BM_ENGINE;
  const ROWS = E.barisData(D), KAT = D.katalog, BYID = E.indeks(KAT);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rp = (x) => 'Rp' + Math.round(x).toLocaleString('id-ID');
  const jt = (x) => { const d = x >= 1e7 ? 1 : 2; return (x / 1e6).toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d }); };
  const rpRange = (a, b) => jt(a) === jt(b) ? 'Rp' + jt(a) + ' jt' : 'Rp' + jt(a) + '–' + jt(b) + ' jt';
  const rpT = (x) => rp(Math.round(x / 1e4) * 1e4);   // taksiran ditampilkan dibulatkan ke Rp10.000
  const pct = (x) => (x >= 0 ? '+' : '−') + Math.abs(x * 100).toFixed(1) + '%';
  const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const tgl = (s) => { const [y, m, d] = s.split('-').map(Number); return d + ' ' + BULAN[m - 1] + ' ' + y; };
  const bln = (s) => { const [y, m] = s.split('-').map(Number); return BULAN[m - 1] + ' ' + y; };
  const labelVarian = (k, v) => !v ? '' : k.mode === 'storage' ? (+v >= 1024 ? +v / 1024 + 'TB' : v + 'GB') : k.mode === 'ram_storage' ? String(v).replace(/\/(\d+)$/, (m, s) => '/' + (+s >= 1024 ? +s / 1024 + 'TB' : s + 'GB')) : v;
  const ASAL = { resmi: 'resmi (iBox/garansi resmi)', inter: 'internasional (inter)', bc: 'Bea Cukai' };
  const parseHarga = (s) => {
    s = String(s || '').toLowerCase().replace(/rp\.?/g, '').trim();
    const j = s.match(/^(\d+(?:[.,]\d+)?)\s*(jt|juta)/); if (j) return Math.round(parseFloat(j[1].replace(',', '.')) * 1e6);
    const n = +s.replace(/[^\d]/g, ''); return n > 0 ? n : 0;
  };
  const fmtInput = (el) => { const n = parseHarga(el.value); if (n) el.value = n.toLocaleString('id-ID'); };

  /* ---------------- navigasi */
  const VIEWS = ['cek', 'mode-beli', 'mode-jual', 'riwayat', 'pengujian', 'data-metode', 'tentang'];
  function route() {
    const h = location.hash.replace('#', '');
    const v = VIEWS.includes(h) ? h : 'cek';
    VIEWS.forEach((id) => { $('#v-' + id).hidden = id !== v; });
    $$('.tabs a').forEach((a) => a.setAttribute('aria-current', a.getAttribute('href') === '#' + v ? 'page' : 'false'));
    if (v === 'pengujian' && !ujiSudah) jalankanUji();
    if (v === 'mode-beli') tampilBeli();
    if (v === 'mode-jual') tampilJual();
    if (v === 'riwayat') tampilRiwayat();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  /* ---------------- formulir */
  const state = { ex: null, est: null, spec: null };
  const fMerek = $('#fMerek'), fModel = $('#fModel'), fVarian = $('#fVarian');
  fMerek.innerHTML = '<option value="">— pilih merek —</option>' + [...new Set(KAT.map((k) => k.merek))].map((m) => `<option>${esc(m)}</option>`).join('');
  function isiModel(merek, pilih) {
    const list = KAT.filter((k) => k.merek === merek);
    const grup = (kat) => list.filter((k) => k.kategori === kat).map((k) => `<option value="${k.id}">${esc(k.nama)}</option>`).join('');
    const p = grup('ponsel'), l = grup('laptop');
    fModel.innerHTML = '<option value="">— pilih model —</option>' + (p ? `<optgroup label="Ponsel">${p}</optgroup>` : '') + (l ? `<optgroup label="Laptop">${l}</optgroup>` : '');
    fModel.value = pilih || '';
  }
  function opsiVarian(k) {
    if (k.mode === 'none') return [['', 'Semua konfigurasi (taksiran tingkat seri)']];
    if (k.mode === 'storage') return k.storages.map((s) => [String(s), labelVarian(k, s)]);
    const ada = [...new Set(ROWS.filter((r) => r.model_id === k.id && r.varian).map((r) => r.varian))];
    return [...new Set(ada.concat(['6/128', '8/128', '8/256', '12/256', '12/512']))]
      .sort((a, b) => a.split('/')[1] - b.split('/')[1] || a.split('/')[0] - b.split('/')[0]).map((v) => [v, labelVarian(k, v)]);
  }
  function isiVarian(k, pilih) {
    if (!k) { fVarian.innerHTML = '<option value="">—</option>'; return; }
    const ops = opsiVarian(k);
    if (pilih && !ops.some((o) => o[0] === pilih)) ops.push([pilih, labelVarian(k, pilih)]);
    fVarian.innerHTML = (k.mode === 'none' ? '' : '<option value="">— pilih varian —</option>') + ops.map((o) => `<option value="${esc(o[0])}">${esc(o[1])}</option>`).join('');
    fVarian.value = pilih || '';
  }
  const setStatus = (id, jenis, teks) => { const el = $('#s' + id); el.className = 'st ' + jenis; el.textContent = teks; };
  const setKondisi = (k) => $$('.seg button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
  const kondisiNow = () => $('.seg button[aria-pressed=true]').dataset.k;
  const siap = () => { const k = BYID[fModel.value]; $('#btnTaksir').disabled = !(k && (k.mode === 'none' || fVarian.value)); };
  fMerek.addEventListener('change', () => { isiModel(fMerek.value); isiVarian(null); setStatus('Merek', 'ed', 'dikoreksi'); siap(); });
  fModel.addEventListener('change', () => { isiVarian(BYID[fModel.value]); setStatus('Model', 'ed', 'dikoreksi'); siap(); });
  fVarian.addEventListener('change', () => { setStatus('Varian', 'ed', 'dikoreksi'); siap(); });
  $$('.seg button').forEach((b) => b.addEventListener('click', () => { setKondisi(b.dataset.k); setStatus('Kondisi', 'ed', 'dikoreksi'); }));

  function specSekarang() {
    const k = BYID[fModel.value];
    if (!k) return null;
    const bh = +$('#fBh').value;
    return {
      model_id: k.id, varian: k.mode === 'none' ? '' : fVarian.value, kondisi: kondisiNow(),
      asal: $('#fAsal').value || undefined, bh: bh >= 1 && bh <= 100 ? bh : undefined,
      kelengkapan: $('#fLengkap').value || undefined, minus: $('#fMinus').checked || undefined,
      risiko: state.ex ? state.ex.risiko : [], harga: state.ex ? state.ex.harga : undefined, teks: state.ex ? state.ex.teks : ''
    };
  }
  const namaSpec = (s) => { const k = BYID[s.model_id]; return k.nama + (s.varian ? ' ' + labelVarian(k, s.varian) : '') + ' · ' + s.kondisi; };

  /* ---------------- F1: isi formulir dari hasil ekstraksi (lokal atau AI) */
  function terapkan(e, sumberAI) {
    state.ex = e;
    const k = BYID[e.model_id];
    const okTag = sumberAI ? 'dibaca AI' : 'terdeteksi';
    if (k) {
      fMerek.value = k.merek; isiModel(k.merek, k.id); isiVarian(k, e.varian && e.varian.indexOf('?') < 0 ? e.varian : '');
      setStatus('Merek', 'ok', okTag);
      setStatus('Model', e.cara === 'kemiripan' ? 'as' : 'ok', e.cara === 'kemiripan' ? 'mirip, cek lagi' : okTag);
      const asumsiVarian = (e.asumsi || []).some((a) => /RAM|satuan/.test(a));
      if (k.mode === 'none') setStatus('Varian', 'ok', 'tingkat seri');
      else if (e.varian && e.varian.indexOf('?') < 0) setStatus('Varian', asumsiVarian ? 'as' : 'ok', asumsiVarian ? 'diasumsikan' : okTag);
      else setStatus('Varian', 'no', 'tidak ditemukan');
    } else {
      fMerek.value = ''; isiModel(''); isiVarian(null);
      ['Merek', 'Model', 'Varian'].forEach((x) => setStatus(x, 'no', 'tidak ditemukan'));
    }
    setKondisi(e.kondisi); setStatus('Kondisi', e.kondisiDisebut ? 'ok' : 'as', e.kondisiDisebut ? okTag : 'diasumsikan');
    $('#fAsal').value = e.asal || ''; $('#fBh').value = e.bh || ''; $('#fLengkap').value = e.kelengkapan || ''; $('#fMinus').checked = !!e.minus;
    if (e.asal || e.bh || e.kelengkapan || e.minus) $('#detailUnit').open = true;
    const pills = [];
    if (k && k.mode === 'none' && (e.ram || e.storage)) pills.push(`Konfigurasi: ${e.ram ? 'RAM ' + e.ram + 'GB' : ''}${e.ram && e.storage ? ' · ' : ''}${e.storage ? 'SSD ' + e.storage + 'GB' : ''}`);
    if (e.harga) pills.push('Harga di iklan: ' + rp(e.harga));
    (e.risiko || []).forEach((r) => pills.push('Perhatikan: ' + r.teks));
    $('#extra').innerHTML = pills.map((p) => `<span class="pill">${esc(p)}</span>`).join('');
    const catatan = (e.asumsi || []).slice();
    if (!k) catatan.unshift('Barang belum dikenali. Pilih merek dan model secara manual (katalog berisi ' + KAT.length + ' model).');
    else if (k.mode !== 'none' && !(e.varian && e.varian.indexOf('?') < 0)) catatan.unshift('Varian (kapasitas) tidak terbaca. Pilih varian yang benar sebelum menaksir.');
    $('#catatanEks').textContent = catatan.length ? 'Catatan: ' + catatan.join('; ') + '.' : '';
    siap();
    if (!$('#btnTaksir').disabled) taksirSekarang();
    else $('#hasil').innerHTML = '<div class="empty"><div class="big">Rp —</div><p>Lengkapi data di langkah 2, lalu tekan <b>Taksir harga pasar</b>.</p></div>';
  }
  function ekstrakLokal() {
    const teks = $('#iklan').value.trim();
    if (!teks) { $('#catatanEks').textContent = 'Tempel dulu judul atau deskripsi iklan.'; $('#iklan').focus(); return; }
    terapkan(E.ekstrak(teks, KAT, ROWS), false);
  }

  /* ---------------- F2: taksiran */
  function penggaris(est, tawar, warnaPin, labelPin) {
    const pts = est.rows.map((r) => r.hargaDipakai);
    const ext = tawar ? [tawar] : [];
    const lo = Math.min(...pts, ...ext) * 0.97, hi = Math.max(...pts, ...ext) * 1.03, pos = (x) => ((x - lo) / (hi - lo)) * 100;
    const dots = est.rows.map((r) => `<span class="dot" style="left:${pos(r.hargaDipakai).toFixed(2)}%;opacity:${(0.35 + 0.65 * Math.min(1, r.bobot)).toFixed(2)}" title="${esc(rp(r.hargaDipakai))} · ${esc(r.sumber)}"></span>`).join('');
    const pin = tawar ? `<div class="pin" style="left:${pos(tawar).toFixed(2)}%;--pin:${warnaPin}"><span>${esc(labelPin)}</span></div>` : '';
    return `<div class="ruler" role="img" aria-label="Sebaran ${est.n} data harga ${rp(est.min)} sampai ${rp(est.max)}; rentang wajar ${rp(est.bawah)} sampai ${rp(est.atas)}${tawar ? '; harga tawaran ' + rp(tawar) : ''}">
      <div class="track"></div>
      <div class="band" style="left:${pos(est.bawah).toFixed(2)}%;width:${Math.max(0.8, pos(est.atas) - pos(est.bawah)).toFixed(2)}%"></div>
      ${dots}<div class="med" style="left:${pos(est.median).toFixed(2)}%"><span>median</span></div>${pin}
      <span class="lbl" style="left:0">Rp${esc(jt(lo / 0.97))} jt</span><span class="lbl" style="right:0">Rp${esc(jt(hi / 1.03))} jt</span></div>`;
  }
  function taksirSekarang() {
    const spec = specSekarang();
    if (!spec) return;
    const k = BYID[spec.model_id], est = E.taksir(spec, ROWS, KAT);
    state.spec = spec; state.est = est;
    const nama = k.nama + (spec.varian ? ' ' + labelVarian(k, spec.varian) : '');
    if (est.status !== 'ok') {
      $('#hasil').innerHTML = `<div class="empty"><div class="big">Data belum ada</div><p>Belum ada data harga <b>${esc(spec.kondisi)}</b> untuk <b>${esc(nama)}</b>, termasuk dari varian lain. Coba kondisi lain atau model terdekat.</p></div>`;
      return;
    }
    const lain = E.taksir(Object.assign({}, spec, { kondisi: spec.kondisi === 'bekas' ? 'baru' : 'bekas' }), ROWS, KAT);
    const info = [];
    if (est.cadangan) info.push(est.cadangan + '.');
    if (est.koreksiToko) info.push(est.koreksiToko + ' harga toko bekas dikoreksi −8% ke harga antarperorangan.');
    if (est.dibuang.length) info.push(est.dibuang.length + ' titik pencilan tidak dipakai.');
    const baris = est.rows.slice().sort((a, b) => a.hargaDipakai - b.hargaDipakai).map((r) => `<tr>
        <td>${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.sumber)}</a>` : esc(r.sumber)}${r.catatan ? `<br><small class="note">${esc(r.catatan)}</small>` : ''}</td>
        <td style="white-space:nowrap">${esc(tgl(r.tanggal))}</td><td>${esc(r.varian ? labelVarian(k, r.varian) : 'tidak disebut')}${r.disesuaikan ? ' <small class="note">(disesuaikan)</small>' : ''}</td>
        <td class="n">${Math.round(r.bobot * 100)}%</td><td class="n">${esc(rp(r.hargaDipakai))}${r.hargaDipakai !== r.harga ? `<br><small class="note">asli ${esc(rp(r.harga))}</small>` : ''}</td></tr>`).join('');
    $('#hasil').innerHTML = `<div class="tagcard">
        <div class="what">${esc(nama)} · ${esc(spec.kondisi)} <span class="yk" title="${esc(est.keyakinan.alasan.join(', '))}">Keyakinan ${esc(est.keyakinan.label)}</span></div>
        <div class="big">${esc(rpRange(est.bawah, est.atas))}</div>
        <div class="sub">rentang wajar pasar (kuartil berbobot 25–75%)</div>
        ${penggaris(est)}
        <div class="tri"><div><small>Terendah wajar</small><b>${esc(rpT(est.bawah))}</b></div><div><small>Median</small><b>${esc(rpT(est.median))}</b></div><div><small>Tertinggi wajar</small><b>${esc(rpT(est.atas))}</b></div></div>
        <div class="meta">${est.n} titik data · ${est.sumber.length} sumber · ${esc(bln(est.periode[0]) === bln(est.periode[1]) ? bln(est.periode[0]) : bln(est.periode[0]) + '–' + bln(est.periode[1]))} · ${est.dataBaru} data ≤ 60 hari · sebaran kuartil ${Math.round(est.sebaran * 100)}%</div>
        ${info.length ? `<div class="info">${esc(info.join(' '))}</div>` : ''}
      </div>
      <div class="other"><span>Pembanding harga <b>${spec.kondisi === 'bekas' ? 'baru' : 'bekas'}</b></span><b>${lain.status === 'ok' ? esc(rpRange(lain.bawah, lain.atas)) + ` <small class="note">(${lain.n} data)</small>` : 'belum ada data'}</b></div>
      <div class="lanjut"><a href="#mode-beli">Nilai harga tawaran →<small>Mode Beli: terlalu murah, wajar, atau kemahalan</small></a><a href="#mode-jual">Saran harga jual →<small>Mode Jual: harga pasang &amp; batas bawah</small></a></div>
      <details><summary>Data pembanding (${est.n} titik, bobot kebaruan)</summary>
        <div class="scroll"><table class="stack"><thead><tr><th>Sumber</th><th>Tanggal</th><th>Varian</th><th class="n">Bobot</th><th class="n">Harga dipakai</th></tr></thead><tbody>${baris}</tbody></table></div>
        <p class="note">Rentang dari satu sumber dicatat sebagai dua titik (batas bawah dan atas). Hasil adalah referensi, bukan harga pasti.</p></details>`;
    simpanRiwayat({ t: Date.now(), spec: { model_id: spec.model_id, varian: spec.varian, kondisi: spec.kondisi, asal: spec.asal, bh: spec.bh, kelengkapan: spec.kelengkapan, minus: spec.minus },
      teks: $('#iklan').value.slice(0, 300), bawah: est.bawah, atas: est.atas, median: est.median, keyakinan: est.keyakinan.label });
  }

  /* ---------------- contoh iklan */
  const CONTOH = [
    ['iPhone 13 (contoh lengkap)', 'Jual iPhone 13 128GB ex iBox, BH 87%, fullset, mulus no minus. Harga 6,8jt nego tipis, COD Jaksel'],
    ['Samsung A55 256GB', 'samsung A55 256gb second likenew resmi'],
    ['MacBook Air M1', 'Macbook Air M1 Gray 8/256 Ibox BH 82%'],
    ['Redmi Note 13 5G', 'Xiaomi Redmi Note 13 5G Ram 8/256'],
    ['iPhone 11 Pro Max', 'Iphone 11 pro max 256 inter'],
    ['Iklan mencurigakan', 'iPhone 15 Second Original iPhone 15 Bekas FULLSET MULUS 128GB. Stok 84. Transfer dulu, no COD. Rp7.177.500']
  ];
  $('#contoh').innerHTML = CONTOH.map((c, i) => `<button class="chip" type="button" data-i="${i}">${esc(c[0])}</button>`).join('');
  $('#contoh').addEventListener('click', (ev) => { const b = ev.target.closest('.chip'); if (!b) return; $('#iklan').value = CONTOH[+b.dataset.i][1]; ekstrakLokal(); });
  $('#btnEkstrak').addEventListener('click', ekstrakLokal);
  $('#btnTaksir').addEventListener('click', taksirSekarang);
  $('#iklan').addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey)) ekstrakLokal(); });
  $('#btnBersih').addEventListener('click', () => {
    $('#iklan').value = ''; $('#extra').innerHTML = ''; $('#catatanEks').textContent = '';
    fMerek.value = ''; isiModel(''); isiVarian(null); setKondisi('bekas');
    ['Merek', 'Model', 'Varian', 'Kondisi'].forEach((x) => setStatus(x, 'no', 'belum ada'));
    ['#fAsal', '#fBh', '#fLengkap'].forEach((s) => { $(s).value = ''; }); $('#fMinus').checked = false;
    state.ex = null; state.est = null; state.spec = null; hapusGambar();
    $('#hasil').innerHTML = '<div class="empty"><div class="big">Rp —</div><p>Hasil taksiran muncul di sini setelah barang dikenali.</p></div>';
    siap(); $('#iklan').focus();
  });
  ['#fAsal', '#fBh', '#fLengkap', '#fMinus'].forEach((s) => $(s).addEventListener('change', () => { if (state.est) taksirSekarang(); }));
  isiModel(''); isiVarian(null);

  /* ---------------- AI (Claude) untuk teks & tangkapan layar */
  let AI = null, AIgambar = false, gambar = null;
  const PROMPT_EKSTRAK = (sumber) => `Anda membantu aplikasi ByeMakelar membaca iklan jual beli ponsel atau laptop di Indonesia.
${sumber}
Kembalikan HANYA satu objek JSON dengan kunci:
"merek", "model" (nama model lengkap, mis. "iPhone 13 Pro Max", "Galaxy A55 5G", "Redmi Note 13 5G", "MacBook Air M1"),
"ram" (angka GB atau null), "penyimpanan" (angka GB atau null), "kondisi" ("baru" | "bekas" | null),
"kelengkapan" ("fullset" | "unit saja" | null), "asal_unit" ("resmi" | "inter" | "bc" | null),
"kesehatan_baterai" (angka 0-100 atau null), "harga" (angka rupiah tanpa titik, atau null),
"ringkasan_teks" (judul dan deskripsi barang dalam satu-dua kalimat, termasuk kata penting seperti "COD", "transfer dulu", "minus"; JANGAN sertakan nama orang, nomor telepon, alamat, atau tautan).
Isi null bila informasi tidak terlihat. Jangan menebak.`;
  async function tanyaJSON(prompt, opts) {
    if (typeof AI.json === 'function') return await AI.json(prompt, opts);
    const r = await AI(prompt, opts);
    const m = String((r && r.text) || '').match(/\{[\s\S]*\}/);
    if (!m) throw { code: 'format', message: 'Jawaban AI tidak berformat JSON' };
    return JSON.parse(m[0]);
  }
  function pesanGagalAI(err) {
    const c = err && err.code;
    if (c === 'not_granted') { AI = null; tampilkanAI(); return 'Izin AI tidak diberikan. Mode lokal tetap bisa dipakai.'; }
    if (c === 'rate_limited') return 'AI sedang sibuk (batas pemakaian). Coba lagi beberapa saat lagi, atau pakai mode lokal.';
    return 'AI tidak berhasil membaca iklan ini. Coba gambar yang lebih jelas atau tempel teksnya.';
  }
  async function ekstrakAI(denganGambar) {
    const tombol = denganGambar ? $('#btnAiGambar') : $('#btnAiTeks');
    const teks = $('#iklan').value.trim();
    if (!denganGambar && !teks) { $('#catatanEks').textContent = 'Tempel dulu teks iklannya.'; return; }
    tombol.disabled = true; const label = tombol.textContent; tombol.textContent = 'Membaca…';
    $('#catatanEks').textContent = 'AI sedang membaca iklan…';
    try {
      const sumber = denganGambar ? 'Baca tangkapan layar iklan yang terlampir.' : 'Baca teks iklan berikut:\n<<<\n' + teks.slice(0, 2000) + '\n>>>';
      const opts = { modelTier: 'default' };
      if (denganGambar) opts.images = [gambar];
      const obj = await tanyaJSON(PROMPT_EKSTRAK(sumber), opts);
      const e = E.dariJawabanAI(obj, KAT, ROWS);
      if (denganGambar && e.teks) $('#iklan').value = e.teks;
      terapkan(e, true);
      if (!e.model_id) $('#catatanEks').textContent = 'AI membaca: "' + [obj && obj.merek, obj && obj.model].filter(Boolean).join(' ') + '", tetapi model ini belum ada di katalog. Pilih model terdekat secara manual.';
    } catch (err) {
      $('#catatanEks').textContent = pesanGagalAI(err);
    } finally { tombol.disabled = false; tombol.textContent = label; }
  }
  function tampilkanAI() {
    const ada = !!AI;
    $('#btnAiTeks').hidden = !ada;
    $('#lblShot').hidden = !(ada && AIgambar);
    $('#btnAiGambar').hidden = !(ada && AIgambar && gambar);
    $('#aiChip').textContent = ada ? '· AI aktif' : '· mode lokal';
    $('#dropTeks').innerHTML = ada && AIgambar
      ? (gambar ? '<b>Gambar siap dibaca.</b> Gambar hanya dikirim ke AI untuk dibaca, tidak disimpan.' : '<b>Tangkapan layar iklan</b> — pilih, seret, atau tempel (Ctrl+V) gambar iklan. Nama dan nomor penjual tidak ikut dicatat.')
      : ada ? '<b>Tangkapan layar</b> — tampilan ini belum mengizinkan gambar untuk AI. Gunakan teks lalu <b>Kenali dengan AI</b>.'
        : '<b>Tangkapan layar iklan</b> — dibaca oleh AI. Fitur ini aktif saat ByeMakelar dibuka di Claude; di tempat lain gunakan teks.';
    $$('.aiJelas').forEach((b) => { b.hidden = !ada; });
  }
  async function kecilkan(file) {
    try {
      const bmp = await createImageBitmap(file);
      const s = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
      const c = document.createElement('canvas'); c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
      c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
      return await new Promise((res) => c.toBlob((b) => res(b || file), 'image/jpeg', 0.85));
    } catch (e) { return file; }
  }
  async function pakaiGambar(file) {
    if (!file || !/^image\//.test(file.type)) return;
    gambar = await kecilkan(file);
    const img = $('#pratinjau'); if (img.src) URL.revokeObjectURL(img.src);
    img.src = URL.createObjectURL(gambar); img.hidden = false; tampilkanAI();
  }
  function hapusGambar() { gambar = null; const img = $('#pratinjau'); if (img.src) URL.revokeObjectURL(img.src); img.removeAttribute('src'); img.hidden = true; tampilkanAI(); }
  $('#fileShot').addEventListener('change', (ev) => pakaiGambar(ev.target.files[0]));
  const drop = $('#drop');
  drop.addEventListener('dragover', (ev) => { if (AI && AIgambar) { ev.preventDefault(); drop.classList.add('aktif'); } });
  drop.addEventListener('dragleave', () => drop.classList.remove('aktif'));
  drop.addEventListener('drop', (ev) => { if (!(AI && AIgambar)) return; ev.preventDefault(); drop.classList.remove('aktif'); pakaiGambar(ev.dataTransfer.files[0]); });
  document.addEventListener('paste', (ev) => {
    if (!(AI && AIgambar) || location.hash.replace('#', '') && location.hash !== '#cek') return;
    const f = Array.from(ev.clipboardData ? ev.clipboardData.files : []).find((x) => /^image\//.test(x.type));
    if (f) { ev.preventDefault(); pakaiGambar(f); }
  });
  $('#btnAiGambar').addEventListener('click', () => ekstrakAI(true));
  $('#btnAiTeks').addEventListener('click', () => ekstrakAI(false));
  let cobaAIke = 0;
  async function cobaAI() {
    cobaAIke++;
    if (!(window.claude && typeof window.claude.use === 'function')) { if (cobaAIke < 4) setTimeout(cobaAI, 1200); return; }
    try {
      const s = await window.claude.use('sample');
      if (!s) return;
      AI = s;
      try { const lim = await s.limits(); AIgambar = !!(lim && lim.images); } catch (e) { AIgambar = false; }
      tampilkanAI();
    } catch (e) { /* tetap mode lokal */ }
  }
  setTimeout(cobaAI, 0);

  /* ---------------- F3: mode beli */
  const WARNA = { 'Terlalu Murah': ['murah', 'var(--murah)'], 'Wajar': ['wajar', 'var(--ok)'], 'Kemahalan': ['mahal', 'var(--mahal)'] };
  const TINGKAT = { tinggi: ['bad', 'tinggi'], sedang: ['mid', 'sedang'], rendah: ['mid', 'rendah'], info: ['ok', 'info'] };
  function tampilBeli() {
    const ada = state.spec && state.est && state.est.status === 'ok';
    $('#beliKosong').hidden = ada; $('#beliIsi').hidden = !ada;
    if (!ada) return;
    $('#beliBarang').textContent = namaSpec(state.spec);
    const inp = $('#hargaTawar');
    if (!inp.dataset.dariIklan || inp.dataset.dariIklan !== String(state.spec.harga || '')) {
      inp.value = state.spec.harga ? state.spec.harga.toLocaleString('id-ID') : ''; inp.dataset.dariIklan = String(state.spec.harga || '');
    }
    if (parseHarga(inp.value)) nilai(); else $('#beliHasil').innerHTML = '<div class="empty"><div class="big">Rp —</div><p>Masukkan harga tawaran penjual, lalu tekan <b>Nilai harga</b>.</p></div>';
  }
  function nilai() {
    const harga = parseHarga($('#hargaTawar').value);
    if (!harga) { $('#hargaTawar').focus(); return; }
    const spec = specSekarang() || state.spec, est = E.taksir(spec, ROWS, KAT);
    const n = E.nilaiTawaran(spec, harga, est, KAT);
    if (!n) return;
    const [cls, warna] = WARNA[n.label];
    const faktor = n.faktor.catatan.length ? n.faktor.catatan.map((c) => `<li>${esc(c[0])} <b>${c[1] > 0 ? '+' : '−'}${Math.round(Math.abs(c[1]) * 100)}%</b></li>`).join('') : '<li>Tidak ada penyesuaian (detail unit tidak diisi).</li>';
    const risiko = n.risiko.length ? n.risiko.map((r) => `<li><span class="badge ${TINGKAT[r.tingkat][0]}">${esc(TINGKAT[r.tingkat][1])}</span><span>${esc(r.teks)}</span></li>`).join('')
      : '<li><span class="badge ok">aman</span><span>Tidak ada tanda bahaya dari teks iklan. Tetap lakukan pengecekan langsung.</span></li>';
    $('#beliHasil').innerHTML = `<div class="vonis ${cls}">
        <div class="lbl">${esc(n.label)}</div>
        <div class="rasio">${esc(rp(harga))} = ${Math.round(n.rasio * 100)}% dari taksiran unit ${esc(rpT(n.acuanUnit))}</div>
        <p>${esc(n.alasan[0])}</p></div>
      <div class="card mini">${penggaris(est, harga, warna, 'tawaran')}
        <p class="note" style="margin-top:4px">Pita hitam = rentang wajar pasar ${esc(rpRange(est.bawah, est.atas))} · keyakinan ${esc(est.keyakinan.label)}</p></div>
      <div class="card" style="margin-top:14px"><h3>Indikasi risiko</h3><ul class="risk">${risiko}</ul>
        <h3 style="margin-top:16px">Penyesuaian untuk unit ini</h3><ul class="why">${faktor}</ul>
        <div class="row"><button class="btn ai aiJelas" id="btnJelas" ${AI ? '' : 'hidden'}>Jelaskan dengan AI</button></div>
        <div id="aiJelasan"></div></div>`;
    const b = $('#btnJelas');
    if (b) b.addEventListener('click', () => jelaskanAI(spec, harga, est, n));
  }
  async function jelaskanAI(spec, harga, est, n) {
    const b = $('#btnJelas'); b.disabled = true; b.textContent = 'Menulis penjelasan…';
    const prompt = `Jelaskan dalam 2-3 kalimat bahasa Indonesia yang ramah untuk pembeli awam mengapa harga tawaran berikut dinilai "${n.label}".
Data: barang ${namaSpec(spec)}; harga tawaran ${rp(harga)}; taksiran untuk unit ini ${rp(n.acuanUnit)}; rentang wajar pasar ${rp(est.bawah)}-${rp(est.atas)}; tingkat keyakinan ${est.keyakinan.label}; penyesuaian: ${n.faktor.catatan.map((c) => c[0]).join(', ') || 'tidak ada'}; tanda bahaya: ${n.risiko.map((r) => r.teks).join('; ') || 'tidak ada'}.
Aturan: pakai hanya angka di atas, jangan menuduh penjual menipu (gunakan kata "indikasi"), dan akhiri dengan satu saran langkah aman sebelum membayar.`;
    try {
      const r = await AI(prompt, { modelTier: 'quick' });
      const box = document.createElement('div'); box.className = 'aiout'; box.textContent = (r && r.text ? r.text : '').trim() || 'AI tidak memberi jawaban.';
      $('#aiJelasan').replaceChildren(box);
    } catch (err) { const p = document.createElement('p'); p.className = 'note'; p.textContent = pesanGagalAI(err); $('#aiJelasan').replaceChildren(p); }
    finally { b.disabled = false; b.textContent = 'Jelaskan dengan AI'; }
  }
  $('#btnNilai').addEventListener('click', nilai);
  $('#hargaTawar').addEventListener('keydown', (ev) => { if (ev.key === 'Enter') nilai(); });
  $('#hargaTawar').addEventListener('blur', (ev) => fmtInput(ev.target));

  /* ---------------- F4: mode jual */
  let tawaranMasuk = [];
  function tampilJual() {
    const ada = state.spec && state.est && state.est.status === 'ok';
    $('#jualKosong').hidden = ada; $('#jualIsi').hidden = !ada;
    if (!ada) return;
    const spec = specSekarang() || state.spec, est = E.taksir(spec, ROWS, KAT), s = E.saranJual(spec, est, KAT);
    state.saran = s;
    $('#jualBarang').textContent = namaSpec(spec);
    const faktor = s.faktor.catatan.length ? s.faktor.catatan.map((c) => `${c[0]} ${c[1] > 0 ? '+' : '−'}${Math.round(Math.abs(c[1]) * 100)}%`).join(' · ') : 'tanpa penyesuaian (detail unit belum diisi di langkah 2)';
    $('#jualHasil').innerHTML = `<div class="tags3">
        <div class="t3"><small>Harga pasang</small><b>${esc(rp(s.pasang))}</b><span>tulis di iklan, beri ruang nego</span></div>
        <div class="t3 dark"><small>Target</small><b>${esc(rp(s.target))}</b><span>harga wajar untuk unit Anda</span></div>
        <div class="t3"><small>Batas bawah</small><b>${esc(rp(s.batasBawah))}</b><span>jangan lepas di bawah ini</span></div></div>
      <p class="note">Dasar: rentang wajar pasar ${esc(rpRange(est.bawah, est.atas))} (${est.n} data, keyakinan ${esc(est.keyakinan.label)}). Penyesuaian unit: ${esc(faktor)}.${s.tradein ? ' Nilai tukar tambah (trade-in) yang tercatat sekitar ' + esc(rp(s.tradein.harga)) + ' — menjual ke perorangan umumnya lebih tinggi.' : ''}</p>`;
    const k = BYID[spec.model_id];
    $('#tplIklan').textContent = [
      `Dijual ${k.nama}${spec.varian ? ' ' + labelVarian(k, spec.varian) : ''} (${spec.kondisi})`,
      spec.asal ? '• Asal unit: ' + ASAL[spec.asal] : null,
      spec.bh ? '• Kesehatan baterai: ' + spec.bh + '%' : null,
      spec.kelengkapan ? '• Kelengkapan: ' + spec.kelengkapan : null,
      spec.minus ? '• Ada minus (jelaskan di sini)' : '• Kondisi normal, silakan cek langsung',
      `Harga: ${rp(s.pasang)} (nego wajar)`,
      'COD / bertemu di tempat ramai. Pembeli boleh cek unit dulu sebelum bayar.'
    ].filter(Boolean).join('\n');
    gambarTawaran();
  }
  function gambarTawaran() {
    const s = state.saran;
    $('#daftarTawar').innerHTML = tawaranMasuk.map((t, i) => {
      const n = E.nilaiTawaranPembeli(s, t);
      const cls = n.label === 'Bagus' ? 'ok' : n.label === 'Wajar' ? 'mid' : 'bad';
      return `<li><span><b>${esc(rp(t))}</b> <span class="badge ${cls}">${esc(n.label)}</span><br><small class="note">${esc(n.teks)}</small></span><button type="button" data-i="${i}" aria-label="Hapus tawaran ${esc(rp(t))}">hapus</button></li>`;
    }).join('') || '<li class="note">Belum ada tawaran.</li>';
  }
  function tambahTawaran() {
    const t = parseHarga($('#hargaPembeli').value);
    if (!t) { $('#hargaPembeli').focus(); return; }
    tawaranMasuk.unshift(t); tawaranMasuk = tawaranMasuk.slice(0, 8); $('#hargaPembeli').value = ''; gambarTawaran();
  }
  $('#btnTambahTawar').addEventListener('click', tambahTawaran);
  $('#hargaPembeli').addEventListener('keydown', (ev) => { if (ev.key === 'Enter') tambahTawaran(); });
  $('#daftarTawar').addEventListener('click', (ev) => { const b = ev.target.closest('button[data-i]'); if (!b) return; tawaranMasuk.splice(+b.dataset.i, 1); gambarTawaran(); });
  $('#btnSalinIklan').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('#tplIklan').textContent); $('#infoSalin').textContent = 'Tersalin.'; }
    catch (e) { $('#infoSalin').textContent = 'Blok teksnya lalu salin manual.'; }
  });
  $$('[data-demo]').forEach((b) => b.addEventListener('click', () => {
    const tujuan = b.dataset.demo === 'beli' ? '#mode-beli' : '#mode-jual';
    $('#iklan').value = CONTOH[b.dataset.demo === 'beli' ? 5 : 2][1]; ekstrakLokal();
    if (location.hash === tujuan) route(); else location.hash = tujuan;
  }));

  /* ---------------- riwayat (cache taksiran di peramban) */
  const KUNCI = 'byemakelar.riwayat.v1';
  const bacaRiwayat = () => { try { return JSON.parse(localStorage.getItem(KUNCI) || '[]'); } catch (e) { return []; } };
  function simpanRiwayat(item) {
    try {
      const r = bacaRiwayat().filter((x) => !(x.spec.model_id === item.spec.model_id && x.spec.varian === item.spec.varian && x.spec.kondisi === item.spec.kondisi));
      r.unshift(item); localStorage.setItem(KUNCI, JSON.stringify(r.slice(0, 10)));
    } catch (e) { /* penyimpanan tidak tersedia */ }
    $('#nRiwayat').textContent = bacaRiwayat().length;
  }
  function tampilRiwayat() {
    const r = bacaRiwayat();
    $('#nRiwayat').textContent = r.length;
    $('#tRiwayat tbody').innerHTML = r.length ? r.map((x, i) => {
      const k = BYID[x.spec.model_id]; if (!k) return '';
      return `<tr><td style="white-space:nowrap">${esc(new Date(x.t).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }))}</td>
        <td>${esc(namaSpec(x.spec))}</td><td class="n">${esc(rpRange(x.bawah, x.atas))}</td><td>${esc(x.keyakinan)}</td>
        <td><button class="chip" type="button" data-r="${i}">Buka</button></td></tr>`;
    }).join('') : '<tr><td colspan="5" class="note">Belum ada riwayat di peramban ini.</td></tr>';
  }
  $('#tRiwayat').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-r]'); if (!b) return;
    const x = bacaRiwayat()[+b.dataset.r], k = BYID[x.spec.model_id];
    $('#iklan').value = x.teks || '';
    state.ex = x.teks ? E.ekstrak(x.teks, KAT, ROWS) : null;
    fMerek.value = k.merek; isiModel(k.merek, k.id); isiVarian(k, x.spec.varian); setKondisi(x.spec.kondisi);
    $('#fAsal').value = x.spec.asal || ''; $('#fBh').value = x.spec.bh || ''; $('#fLengkap').value = x.spec.kelengkapan || ''; $('#fMinus').checked = !!x.spec.minus;
    ['Merek', 'Model', 'Varian', 'Kondisi'].forEach((f) => setStatus(f, 'ok', 'dari riwayat'));
    siap(); location.hash = '#cek'; taksirSekarang();
  });
  $('#btnHapusRiwayat').addEventListener('click', () => { try { localStorage.removeItem(KUNCI); } catch (e) { /* abaikan */ } tampilRiwayat(); });
  $('#nRiwayat').textContent = bacaRiwayat().length;

  /* ---------------- pengujian */
  let ujiSudah = false, teksSalin = '';
  function sebab(u) {
    const s = [], e = u.est;
    if (e.status !== 'ok') return ['belum ada data pembanding'];
    const umur = (Date.parse(D.versiData) - Date.parse(e.periode[1])) / 864e5;
    if (umur > 90) s.push('data pembanding terbaru ' + bln(e.periode[1]));
    if (e.n <= 2) s.push('hanya ' + e.n + ' titik data');
    const murah = D.acuan.find((a) => a.id === u.id).iklan.filter((x) => x.harga < 0.75 * e.median).length;
    if (murah) s.push(murah + ' iklan acuan < 75% median sistem');
    s.push(u.selisih < 0 ? 'taksiran lebih rendah dari iklan saat ini' : 'taksiran lebih tinggi dari iklan saat ini');
    return s;
  }
  function barisUji1(list) {
    return list.map((x) => {
      const h = x.hasil, k = BYID[h.model_id], kh = BYID[x.harap.model_id];
      const cek = (ok, v) => ok ? esc(v) : `<b style="color:var(--bad)">${esc(v || '—')}</b>`;
      return `<tr><td>${x.id}</td><td>${esc(x.teks)}</td><td>${esc(x.harap.merek)} · ${esc(kh.nama)} · ${esc(labelVarian(kh, x.harap.varian))}</td>
        <td>${cek(x.okMerek, h.merek)} · ${cek(x.okModel, k ? k.nama : '')} · ${cek(x.okVarian, k ? labelVarian(k, h.varian) : h.varian)}${(h.asumsi || []).length ? `<br><small class="note">${esc(h.asumsi.join('; '))}</small>` : ''}</td>
        <td><span class="badge ${x.lulus ? 'ok' : 'bad'}">${x.lulus ? 'Lulus' : 'Gagal'}</span></td></tr>`;
    }).join('');
  }
  function jalankanUji() {
    const t0 = performance.now();
    const u1b = E.ujiEkstraksi(D.ekstraksiB, KAT, ROWS), u1a = E.ujiEkstraksi(D.ekstraksiA, KAT, ROWS);
    const u2 = E.ujiTaksiran(D.acuan, ROWS, KAT), u3 = E.ujiPenilaian(ROWS, KAT);
    const l1b = u1b.filter((x) => x.lulus).length, l1a = u1a.filter((x) => x.lulus).length, l2 = u2.filter((x) => x.lulus).length, l3 = u3.filter((x) => x.lulus).length;
    const ok2 = u2.filter((x) => x.est.status === 'ok'), mape = ok2.reduce((s, x) => s + Math.abs(x.selisih), 0) / ok2.length;
    $('#ringkasUji').innerHTML = `
      <div class="card"><small class="note">Uji 1 · ekstraksi (set baru)</small><b>${l1b}/${u1b.length}</b><span class="badge ${l1b >= 8 ? 'ok' : 'bad'}">${l1b >= 8 ? 'Memenuhi target ≥ 8/10' : 'Belum memenuhi target'}</span><p class="note">Regresi set UTS: ${l1a}/${u1a.length}</p></div>
      <div class="card"><small class="note">Uji 2 · akurasi taksiran</small><b>${l2}/${u2.length}</b><span class="badge ${l2 >= 8 ? 'ok' : 'bad'}">${l2 >= 8 ? 'Memenuhi target' : 'Belum memenuhi target'}</span><p class="note">MAPE median ${(mape * 100).toFixed(1)}% · gagal: ${u2.filter((x) => !x.lulus).map((x) => x.id).join(', ') || 'tidak ada'}</p></div>
      <div class="card"><small class="note">Uji 3 · mode beli &amp; jual</small><b>${l3}/${u3.length}</b><span class="badge ${l3 === u3.length ? 'ok' : 'bad'}">${l3 === u3.length ? 'Semua skenario sesuai' : 'Ada skenario gagal'}</span><p class="note">3 barang × 5 skenario + 2 iklan nyata</p></div>`;
    const H = D.hasilUts;
    $('#tBanding tbody').innerHTML = `<tr><td>Uji 1 ekstraksi (set A)</td><td>${H.uji1.lulus}/${H.uji1.total}</td><td>${l1a}/${u1a.length}</td></tr>
      <tr><td>Uji 2 akurasi taksiran</td><td>${H.uji2.lulus}/${H.uji2.total} · MAPE ${(H.uji2.mape * 100).toFixed(1)}%</td><td>${l2}/${u2.length} · MAPE ${(mape * 100).toFixed(1)}%</td></tr>
      <tr><td>Uji 3 mode beli &amp; jual</td><td>belum ada fiturnya</td><td>${l3}/${u3.length}</td></tr>`;
    $('#tUji1 tbody').innerHTML = barisUji1(u1b);
    $('#tUji1a tbody').innerHTML = barisUji1(u1a);
    $('#tUji2 tbody').innerHTML = u2.map((x) => {
      const e = x.est, lama = H.uji2.detail[x.id];
      return `<tr><td>${x.id}</td><td>${esc(x.model)} ${esc(x.varian)}</td>
        <td class="n">${esc(rp(x.acuan))}<br><small class="note">${x.nIklan} iklan</small></td>
        <td class="n">${e.status === 'ok' ? esc(rpRange(e.bawah, e.atas)) + `<br><small class="note">${e.n} data</small>` : '—'}</td>
        <td class="n">${e.status === 'ok' ? esc(rp(e.median)) : '—'}</td>
        <td class="n">${e.status === 'ok' ? pct(x.selisih) : '—'}${lama && lama.selisih != null ? `<br><small class="note">v0.5: ${pct(lama.selisih)}</small>` : ''}</td>
        <td>${e.status === 'ok' ? esc(e.keyakinan.label) : '—'}</td>
        <td><span class="badge ${x.lulus ? 'ok' : 'bad'}">${x.lulus ? 'Lulus' : 'Gagal'}</span>${x.lulus ? '' : `<br><small class="note">${esc(sebab(x).join('; '))}</small>`}</td></tr>`;
    }).join('');
    $('#tUji3 tbody').innerHTML = u3.map((x) => `<tr><td>${x.id}</td><td>${esc(x.deskripsi)}</td><td>${esc(x.harap)}</td><td>${esc(x.hasil)}</td><td><span class="badge ${x.lulus ? 'ok' : 'bad'}">${x.lulus ? 'Lulus' : 'Gagal'}</span></td></tr>`).join('');
    $('#daftarAcuan').innerHTML = D.acuan.map((a) => `<p style="margin:14px 0 4px"><b>${a.id} · ${esc(BYID[a.model_id].nama)} ${esc(a.varian)}</b></p><ul class="why">` +
      a.iklan.map((i) => `<li>${esc(rp(i.harga))} — ${esc(i.judul)} · <a href="${esc(i.url)}" target="_blank" rel="noopener">${esc(i.url.replace(/^https:\/\/(www\.)?/, '').split('/')[0])}</a></li>`).join('') + '</ul>').join('');
    teksSalin = ['ByeMakelar v1.0 — hasil pengujian (' + new Date().toLocaleString('id-ID') + ')', '',
      'Uji 1 ekstraksi set B: ' + l1b + '/10; regresi set A: ' + l1a + '/10',
      ...u1b.map((x) => `${x.id}\t${x.lulus ? 'LULUS' : 'GAGAL'}\t${x.teks}\t-> ${x.hasil.merek} / ${x.hasil.model} / ${x.hasil.varian || '-'}`), '',
      'Uji 2 akurasi: ' + l2 + '/10; MAPE ' + (mape * 100).toFixed(1) + '%',
      ...u2.map((x) => `${x.id}\t${x.lulus ? 'LULUS' : 'GAGAL'}\t${x.model} ${x.varian}\tacuan ${rp(x.acuan)}\tmedian ${x.est.status === 'ok' ? rp(x.est.median) : '-'}\tselisih ${x.est.status === 'ok' ? pct(x.selisih) : '-'}`), '',
      'Uji 3 mode beli & jual: ' + l3 + '/' + u3.length, ...u3.map((x) => `${x.id}\t${x.lulus ? 'LULUS' : 'GAGAL'}\t${x.deskripsi}\tharap ${x.harap}\thasil ${x.hasil}`)].join('\n');
    $('#infoUji').textContent = 'Selesai dalam ' + Math.max(1, Math.round(performance.now() - t0)) + ' ms · mesin v' + E.VERSI;
    ujiSudah = true;
  }
  $('#btnUji').addEventListener('click', jalankanUji);
  $('#btnSalinUji').addEventListener('click', async () => {
    if (!ujiSudah) jalankanUji();
    try { await navigator.clipboard.writeText(teksSalin); $('#infoUji').textContent = 'Hasil disalin ke papan klip.'; }
    catch (e) { $('#infoUji').textContent = 'Tidak bisa menyalin otomatis di tampilan ini; blok teks tabel secara manual.'; }
  });

  /* ---------------- data & metode */
  (function () {
    const per = {};
    ROWS.forEach((r) => { per[r.kode_sumber] = (per[r.kode_sumber] || 0) + 1; });
    const tg = ROWS.map((r) => r.tanggal).sort();
    $('#ringkasData').innerHTML = `<div class="card"><small class="note">Titik harga</small><b>${ROWS.length}</b><span class="note">${ROWS.filter((r) => r.kondisi === 'bekas').length} bekas · ${ROWS.filter((r) => r.kondisi === 'baru').length} baru · ${new Set(ROWS.filter((r) => r.kode_sumber !== 'T').map((r) => r.url)).size} artikel/daftar harga + ${ROWS.filter((r) => r.kode_sumber === 'T').length} listing toko</span></div>
      <div class="card"><small class="note">Model dengan data</small><b>${new Set(ROWS.map((r) => r.model_id)).size}</b><span class="note">dari ${KAT.length} model di katalog · periode ${bln(tg[0])}–${bln(tg[tg.length - 1])}</span></div>`;
    $('#tSumber tbody').innerHTML = Object.keys(per).sort((a, b) => per[b] - per[a]).map((c) => {
      const s = D.sumber[c];
      return `<tr><td><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.judul)}</a><br><small class="note">${esc(s.nama)}</small></td><td style="white-space:nowrap">${esc(tgl(s.tanggal))}</td><td class="n">${per[c]}</td></tr>`;
    }).join('');
  })();

  route();
}
