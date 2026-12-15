/* ===== Jejak Budaya Nusantara · script utama ===== */

/* ------------------------------------------------------------------
   PENGATURAN — ubah bagian ini saja jika ada perubahan data
------------------------------------------------------------------- */
const CONFIG = {
  // Daftar siswa. Tambahkan " (P)" di belakang nama siswa perempuan.
  siswa: ['Alfi (P)', 'Gebrina (P)', 'Rizkiyah (P)', 'Shabrina (P)', 'Shobrina (P)', 'Syifa (P)', 'Muzayanah (P)', 'Nahda (P)', 'Hani (P)', 'Fauzi'],

  // Post Test Wayground. Isi jika sudah ada, biarkan '' jika belum.
  wayground: {
    link: '',   // contoh: 'https://wayground.com/join?gc=123456'
    kode: ''    // contoh: '123456'
  }
};

const BUDAYA = [
  { nama: 'Rambu Solo', daerah: 'Tana Toraja, Sulawesi Selatan', img: 'assets/rambu-solo.jpg', yt: 'https://youtube.com/shorts/vYfTkqsD26E',
    desc: 'Upacara adat untuk menghormati anggota keluarga yang telah meninggal. Upacara ini dilakukan bersama keluarga besar dan warga desa, dan bisa berlangsung beberapa hari.',
    nilai: ['Menghormati keluarga yang telah tiada', 'Kebersamaan', 'Gotong royong'], faktor: 'Penghormatan terhadap leluhur' },
  { nama: 'Sekaten', daerah: 'Yogyakarta', img: 'assets/sekaten.jpg', yt: 'https://youtube.com/shorts/h4rd7Vh5-4E',
    desc: 'Perayaan untuk memperingati Maulid Nabi Muhammad SAW. Gamelan pusaka keraton dimainkan di halaman Masjid Gedhe, dan ada pasar malam yang ramai dikunjungi warga.',
    nilai: ['Religius', 'Kebersamaan', 'Bangga akan identitas daerah'], faktor: 'Sudah menjadi identitas daerah yang dikenal daerah lain' },
  { nama: 'Pasola', daerah: 'Sumba, Nusa Tenggara Timur', img: 'assets/pasola.jpg', yt: 'https://youtube.com/shorts/rlRi93KcJ4I',
    desc: 'Permainan ketangkasan para penunggang kuda yang saling melempar tongkat kayu tumpul. Pasola diadakan sebagai rangkaian upacara adat menjelang musim tanam.',
    nilai: ['Keberanian', 'Sportivitas', 'Rasa syukur', 'Persaudaraan'], faktor: 'Sudah menjadi identitas daerah yang dikenal daerah lain' },
  { nama: 'Ngaben', daerah: 'Bali', img: 'assets/ngaben.jpg', yt: 'https://youtube.com/shorts/wFvYxgaHtIU',
    desc: 'Upacara adat umat Hindu Bali untuk mengantar anggota keluarga yang telah meninggal. Upacara ini diiringi arak-arakan menara bade yang dihias indah dan dikerjakan bersama warga banjar.',
    nilai: ['Religius', 'Bakti kepada keluarga', 'Gotong royong'], faktor: 'Digunakan di masyarakat' },
  { nama: 'Malam Bainai', daerah: 'Minangkabau, Sumatera Barat', img: 'assets/malam-bainai.jpg', yt: 'https://youtube.com/shorts/G8eT0ce_50g',
    desc: 'Tradisi pada malam sebelum pernikahan. Kuku calon pengantin perempuan diberi inai (pewarna merah alami) oleh keluarga dan kerabat sebagai tanda doa restu.',
    nilai: ['Kasih sayang', 'Restu orang tua', 'Kekeluargaan'], faktor: 'Digunakan di masyarakat' },
  { nama: 'Bakar Batu', daerah: 'Papua', img: 'assets/bakar-batu.jpg', yt: 'https://youtube.com/shorts/zYnK2Cev8HI',
    desc: 'Tradisi memasak bersama memakai batu yang dipanaskan. Ubi, sayuran, dan lauk ditumpuk di dalam lubang tanah, lalu dinikmati bersama saat syukuran, menyambut tamu, atau berdamai.',
    nilai: ['Rasa syukur', 'Kebersamaan', 'Gotong royong', 'Perdamaian'], faktor: 'Digunakan di masyarakat' },
  { nama: 'Ulos', daerah: 'Batak, Sumatera Utara', img: 'assets/ulos.jpg', yt: 'https://youtube.com/shorts/NmS1M5PT89w',
    desc: 'Kain tenun khas Batak yang diberikan sebagai lambang kasih sayang dan doa restu, misalnya saat pernikahan atau kelahiran. Kini ulos juga dipakai dalam dunia mode.',
    nilai: ['Kasih sayang', 'Doa restu', 'Saling menghormati'], faktor: 'Mampu beradaptasi dengan perkembangan teknologi' },
  { nama: 'Noken', daerah: 'Papua', img: 'assets/noken.jpg', yt: 'https://youtube.com/shorts/VGOmCutpjew',
    desc: 'Tas rajut dari serat kulit kayu yang dibawa dengan tali di kepala, dipakai untuk membawa hasil kebun dan barang. Pada tahun 2012, UNESCO menetapkan noken sebagai warisan budaya takbenda yang perlu dilindungi.',
    nilai: ['Kerja keras', 'Kemandirian', 'Identitas masyarakat Papua'], faktor: 'Mampu beradaptasi dengan perkembangan teknologi' }
];

const PEMANTIK = {
  mengamati: [
    'Dari 8 budaya ini, mana yang pernah kamu lihat atau dengar sebelumnya?',
    'Mengapa tradisi seperti Bakar Batu atau halal bihalal masih terus dilakukan sampai sekarang?',
    'Kebaikan apa yang terkandung dalam tradisi tersebut?',
    'Adakah tradisi di daerah atau keluargamu yang mirip? Ceritakan!'
  ]
};

/* ------------------------------------------------------------------ */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const TINTS = ['coral-t', 'teal-t', 'sun-t'];
  const DOTS = ['#FF6B4A', '#12A4A0', '#FFC83D'];
  const STAR = (s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="#FFC83D" stroke="#C98A00" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>`;
  const store = {
    get(k, d) { try { const v = localStorage.getItem('jbn-' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('jbn-' + k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ===== Efek suara (dibuat langsung oleh browser, tanpa file) ===== */
  const SFX = (() => {
    let ctx = null, on = store.get('sound', true);
    const ac = () => {
      if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ctx = new A(); }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    };
    const tone = (f, d = 0.15, type = 'sine', vol = 0.18, t0 = 0, f2 = null) => {
      const c = ac(); if (!c || !on) return;
      const t = c.currentTime + t0;
      const o = c.createOscillator(), g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f, t);
      if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g).connect(c.destination);
      o.start(t); o.stop(t + d + 0.05);
    };
    const notes = (list, step, type, vol, d) => list.forEach((f, i) => tone(f, d || step * 2.2, type, vol, i * step));
    return {
      get on() { return on; },
      toggle() { on = !on; store.set('sound', on); if (on) this.pop(); return on; },
      pop() { tone(520, 0.09, 'sine', 0.2, 0, 880); },
      tick() { tone(1200, 0.04, 'square', 0.05); },
      slide() { tone(380, 0.16, 'triangle', 0.12, 0, 760); },
      flip() { tone(300, 0.12, 'triangle', 0.12, 0, 700); tone(900, 0.08, 'sine', 0.08, 0.08, 1300); },
      good() { notes([523, 659, 784, 1047], 0.08, 'triangle', 0.2, 0.25); },
      bad() { tone(330, 0.16, 'square', 0.07); tone(247, 0.24, 'square', 0.07, 0.14); },
      star() { notes([1047, 1319, 1568, 2093, 2637], 0.06, 'sine', 0.14, 0.3); },
      fanfare() { notes([392, 523, 659], 0.11, 'triangle', 0.2, 0.2); tone(784, 0.7, 'triangle', 0.22, 0.33); tone(1047, 0.7, 'sine', 0.1, 0.33); },
      ding() { tone(1319, 0.6, 'sine', 0.2); tone(1760, 0.5, 'sine', 0.08, 0.02); },
      bell() { [0, 0.45, 0.9].forEach(t => { tone(880, 0.9, 'sine', 0.22, t); tone(1320, 0.6, 'sine', 0.08, t); }); }
    };
  })();
  const sb = document.getElementById('soundBtn');
  const sbDraw = () => { sb.setAttribute('aria-pressed', SFX.on); sb.setAttribute('aria-label', SFX.on ? 'Matikan suara' : 'Nyalakan suara'); };
  sb.addEventListener('click', () => { SFX.toggle(); sbDraw(); });
  sbDraw();
  const bump = (el) => { if (!el) return; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); };

  const siswa = CONFIG.siswa.map(s => ({ nama: s.replace(/\(\s*[lp]\s*\)\s*$/i, '').trim(), putri: /\(\s*p\s*\)\s*$/i.test(s) }));

  /* ===== Skala panggung 16:9 ===== */
  const stage = $('#stage'), viewport = $('#viewport');
  const canZoom = CSS.supports && CSS.supports('zoom', '1');
  const fit = () => {
    const vw = document.documentElement.clientWidth - 32;
    const vh = window.innerHeight - 128 - 32;
    const s = Math.min(vw / 1280, vh / 720);
    const flow = vw / 1280 < 0.6;
    document.body.classList.toggle('flow', flow);
    if (flow) { stage.style.zoom = ''; stage.style.transform = ''; return; }
    // Diperkecil agar satu halaman pas di layar; jika isinya lebih panjang, halaman bisa digulir.
    if (canZoom) stage.style.zoom = s;
    else { stage.style.transform = `scale(${s})`; stage.style.marginBottom = `${(s - 1) * stage.offsetHeight}px`; }
  };
  window.addEventListener('resize', fit);

  /* ===== Navigasi slide ===== */
  const slides = $$('.slide');
  let cur = 0;
  const list = $('#slideList');
  let lastStage = '';
  list.innerHTML = slides.map((s, i) => {
    let g = '';
    if (s.dataset.stage !== lastStage) { lastStage = s.dataset.stage; g = `<li class="grp">${esc(lastStage)}</li>`; }
    return g + `<li><button data-i="${i}">${i + 1}. ${esc(s.dataset.title)}</button></li>`;
  }).join('');

  const go = (i, push = true) => {
    cur = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach((s, k) => s.classList.toggle('active', k === cur));
    const s = slides[cur];
    $('#stageName').textContent = s.dataset.stage;
    $('#slideName').textContent = s.dataset.title;
    $('#pageNo').textContent = (cur + 1) + ' / ' + slides.length;
    $('#progBar').style.width = ((cur + 1) / slides.length * 100) + '%';
    $('#prevBtn').disabled = cur === 0;
    $('#nextBtn').disabled = cur === slides.length - 1;
    $('#toolPemantik').hidden = !s.dataset.pemantik;
    $$('#slideList button').forEach(b => b.setAttribute('aria-current', +b.dataset.i === cur ? 'true' : 'false'));
    if (push && location.hash !== '#' + s.id) history.replaceState(null, '', '#' + s.id);
    window.scrollTo(0, 0);
  };
  const goSnd = (i) => { if (i >= 0 && i < slides.length && i !== cur) SFX.slide(); go(i); };
  $('#prevBtn').addEventListener('click', () => goSnd(cur - 1));
  $('#nextBtn').addEventListener('click', () => goSnd(cur + 1));
  list.addEventListener('click', e => {
    const b = e.target.closest('button[data-i]');
    if (b) { goSnd(+b.dataset.i); toggleDrawer(false); }
  });
  const toggleDrawer = (open) => {
    const d = $('#drawer');
    const o = open ?? d.hidden;
    d.hidden = !o;
    $('#menuBtn').setAttribute('aria-expanded', o);
  };
  $('#menuBtn').addEventListener('click', () => toggleDrawer());
  document.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea, select')) return;
    if (!$('#overlay').hidden) { if (e.key === 'Escape') closeDlg(); return; }
    if (e.key === 'ArrowRight' || e.key === 'PageDown') goSnd(cur + 1);
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') goSnd(cur - 1);
  });
  window.addEventListener('hashchange', () => {
    const i = slides.findIndex(s => '#' + s.id === location.hash);
    if (i >= 0 && i !== cur) go(i, false);
  });
  $('#fsBtn').addEventListener('click', () => {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen();
    } catch (e) {}
  });

  /* ===== Kartu buka (flip) ===== */
  document.addEventListener('click', e => {
    const f = e.target.closest('[data-flip]');
    if (f) { f.classList.toggle('open'); SFX.flip(); }
  });

  /* ===== Panel bertahap (MPA & Kuis) ===== */
  const makePanes = (slideId) => {
    const sl = $('#' + slideId);
    const panes = $$('.pane', sl), stepBtns = $$('.steps button', sl);
    let p = 0;
    const show = (i) => {
      p = Math.max(0, Math.min(panes.length - 1, i));
      panes.forEach((x, k) => x.classList.toggle('on', k === p));
      stepBtns.forEach((b, k) => { b.classList.toggle('on', k === p); b.classList.toggle('done', k < p); });
      $('[data-sub="prev"]', sl).style.visibility = p === 0 ? 'hidden' : 'visible';
      const nx = $('[data-sub="next"]', sl);
      nx.style.visibility = p === panes.length - 1 ? 'hidden' : 'visible';
      nx.textContent = (slideId === 'kuis' && p === panes.length - 2) ? 'Lihat Hasil' : 'Lanjut';
      if (sl.onPane) sl.onPane(p);
    };
    stepBtns.forEach((b, k) => b.addEventListener('click', () => { SFX.slide(); show(k); }));
    $('[data-sub="prev"]', sl).addEventListener('click', () => { SFX.slide(); show(p - 1); });
    $('[data-sub="next"]', sl).addEventListener('click', () => { SFX.slide(); show(p + 1); });
    show(0);
  };

  /* ===== Layar Sambutan ===== */
  $('#collage').innerHTML = BUDAYA.map((b, i) => `<figure><img src="${b.img}" alt="Ilustrasi ${esc(b.nama)}"><figcaption><i style="background:${DOTS[i % 3]}"></i>${esc(b.nama)} · ${esc(b.daerah.split(',')[0])}</figcaption></figure>`).join('');

  /* ===== Presensi ===== */
  const AV_P = '<svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><path d="M10 66 C10 52 19 45 32 45 C45 45 54 52 54 66 Z" fill="#E0573A"/><path d="M32 9 C20 9 14 18 14 29 C14 37 18 43 23 46 L32 50 L41 46 C46 43 50 37 50 29 C50 18 44 9 32 9 Z" fill="#FF6B4A"/><ellipse cx="32" cy="30" rx="10" ry="12" fill="#F2C29E"/></svg>';
  const AV_L = '<svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><path d="M10 66 C10 52 19 45 32 45 C45 45 54 52 54 66 Z" fill="#12A4A0"/><path d="M27 42 L32 50 L37 42 Z" fill="#FFFFFF"/><circle cx="32" cy="28" r="12" fill="#F2C29E"/><path d="M19.5 28 C19 18 25 13 32 13 C39 13 45 18 44.5 28 C42 22.5 37 21 32 21 C27 21 22 22.5 19.5 28 Z" fill="#3A2E2A"/></svg>';
  const BADGE = '<span class="badge"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1E2A47" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5 L10 17.5 L19 7"/></svg></span>';
  const grid = $('#presensiGrid');
  grid.innerHTML = siswa.map((s, i) => `<button class="student ${TINTS[i % 3]}" aria-pressed="false"><span class="av">${s.putri ? AV_P : AV_L}${BADGE}</span><span class="nm">${esc(s.nama)}</span><span class="st">Belum hadir</span></button>`).join('');
  $('#hadirTotal').textContent = siswa.length;
  const hadirUpdate = () => {
    const btns = $$('.student', grid);
    btns.forEach(b => { $('.st', b).textContent = b.getAttribute('aria-pressed') === 'true' ? '✓ HADIR' : 'Belum hadir'; });
    $('#hadirCount').textContent = btns.filter(b => b.getAttribute('aria-pressed') === 'true').length;
  };
  grid.addEventListener('click', e => {
    const b = e.target.closest('.student');
    if (!b) return;
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    hadirUpdate();
    bump(b);
    if (!on) SFX.pop();
    else if ($$('.student', grid).every(x => x.getAttribute('aria-pressed') === 'true')) SFX.fanfare();
    else SFX.ding();
  });
  $('#hadirReset').addEventListener('click', () => { $$('.student', grid).forEach(b => b.setAttribute('aria-pressed', 'false')); hadirUpdate(); });

  /* ===== Cek Kesiapan ===== */
  const readyBtns = $$('#readyCards .ready');
  const readyUpdate = () => {
    const n = readyBtns.filter(b => b.getAttribute('aria-pressed') === 'true').length;
    $('#readyBtn').disabled = n < 3;
    $('#readyInfo').textContent = n + ' dari 3 sudah dicentang';
    $('#readyInfo').hidden = n === 3;
    if (n < 3) $('#readyMsg').hidden = true;
  };
  readyBtns.forEach(b => b.addEventListener('click', () => {
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    readyUpdate();
    bump(b);
    SFX.pop();
  }));
  $('#readyBtn').addEventListener('click', () => { $('#readyMsg').hidden = false; bump($('#readyMsg')); SFX.fanfare(); });

  /* ===== MPA ===== */
  makePanes('mpa');
  $$('#mpaQuiz .opt').forEach(o => o.addEventListener('click', () => {
    $$('#mpaQuiz .opt').forEach(x => x.classList.remove('good', 'bad'));
    const ok = o.hasAttribute('data-ok');
    o.classList.add(ok ? 'good' : 'bad');
    bump(o);
    ok ? SFX.good() : SFX.bad();
    const fb = $('#mpaFb');
    fb.hidden = false;
    fb.textContent = o.dataset.fb;
    fb.className = 'note ' + (ok ? 'teal-t' : 'coral-t');
  }));

  /* ===== Kuis Pemanasan ===== */
  const KUIS = [
    { q: 'Manakah di bawah ini yang termasuk warisan budaya?', opts: ['Ponsel pintar', 'Rendang', 'Mobil listrik', 'Komputer'], ans: 1,
      ok: 'Hebat! Rendang adalah makanan khas Minangkabau yang diwariskan turun-temurun.',
      no: 'Belum tepat. Pilihan itu adalah teknologi modern, bukan warisan budaya yang diwariskan turun-temurun. Coba lagi!' },
    { q: 'Contoh tradisi kebersamaan yang masih dilakukan saat hari raya adalah …', opts: ['Halal bihalal', 'Bermain gim daring', 'Belanja daring', 'Menonton televisi'], ans: 0,
      ok: 'Tepat! Halal bihalal adalah tradisi saling bermaafan dan bersilaturahmi yang diwariskan turun-temurun.',
      no: 'Belum tepat. Kegiatan itu bukan tradisi yang diwariskan dari nenek moyang. Coba lagi!' }
  ];
  const kuisState = KUIS.map(() => ({ pick: null, conf: null }));
  $$('#kuisPanes .quiz').forEach(pane => {
    const qi = +pane.dataset.q, Q = KUIS[qi];
    pane.innerHTML = `<p class="qtext"><span>Soal ${qi + 1}.</span> ${esc(Q.q)}</p>
      <div class="choices">${Q.opts.map((t, i) => `<button class="choice" data-i="${i}"><b class="let">${'ABCD'[i]}</b>${esc(t)}</button>`).join('')}</div>
      <div class="conf">Seberapa yakin jawabanmu? <button data-c="yakin">Yakin</button><button data-c="ragu">Masih ragu</button></div>
      <div class="note" hidden></div>`;
    pane.addEventListener('click', e => {
      const ch = e.target.closest('.choice'), cf = e.target.closest('[data-c]');
      if (ch) {
        const i = +ch.dataset.i;
        kuisState[qi].pick = i;
        $$('.choice', pane).forEach(x => x.classList.remove('good', 'bad'));
        ch.classList.add(i === Q.ans ? 'good' : 'bad');
        bump(ch);
        i === Q.ans ? SFX.good() : SFX.bad();
        const n = $('.note', pane);
        n.hidden = false;
        n.textContent = i === Q.ans ? Q.ok : Q.no;
        n.className = 'note ' + (i === Q.ans ? 'teal-t' : 'coral-t');
      }
      if (cf) {
        kuisState[qi].conf = cf.dataset.c;
        SFX.pop();
        $$('[data-c]', pane).forEach(x => x.className = x === cf ? cf.dataset.c : '');
      }
      kuisResult();
    });
  });
  const kuisResult = () => {
    let score = 0;
    kuisState.forEach((st, i) => {
      const ok = st.pick === KUIS[i].ans;
      if (ok) score++;
      $('#res' + i).textContent = st.pick === null ? 'Belum dijawab' : (ok ? 'Jawaban tepat!' : 'Perlu kita pelajari bersama');
      $('#conf' + i).textContent = 'Keyakinan: ' + (st.conf === 'yakin' ? 'Yakin' : st.conf === 'ragu' ? 'Masih ragu' : 'belum dipilih');
    });
    $('#kuisScore').textContent = score;
  };
  makePanes('kuis');

  /* ===== Ayo, Mengamati ===== */
  const ytId = (u) => { const m = String(u).match(/(?:shorts\/|v=|youtu\.be\/|embed\/)([\w-]{6,})/); return m ? m[1] : ''; };
  const YT_ICON = '<svg width="30" height="22" viewBox="0 0 30 22" aria-hidden="true"><rect width="30" height="22" rx="6" fill="#FF0000"/><path d="M12 6.5 L20 11 L12 15.5 Z" fill="#FFFFFF"/></svg>';
  $('#budayaGrid').innerHTML = BUDAYA.map((b, i) => `<button class="bcard ${TINTS[i % 3]}" data-b="${i}"><img src="${b.img}" alt="Ilustrasi ${esc(b.nama)}"><span><b>${esc(b.nama)}</b><small>${esc(b.daerah)}</small></span></button>`).join('');
  const showBudaya = (i) => {
    const n = BUDAYA.length; i = (i + n) % n;
    const b = BUDAYA[i];
    openDlg({
      tag: b.daerah.toUpperCase(), title: b.nama, wide: true,
      html: `<div class="detail">
        <div class="left">
          <div class="media"><img src="${b.img}" alt="Ilustrasi ${esc(b.nama)}"></div>
          <div class="box sun-t"><p class="label" style="color:#7A4F00">MENGAPA MASIH DILESTARIKAN?</p><p class="sub" style="font-size:18px">${esc(b.faktor)}</p></div>
          <div class="row gap10 stretch"><button class="btn ghost" data-nav="-1">‹ Sebelumnya</button><button class="btn ghost" data-nav="1">Berikutnya ›</button></div>
        </div>
        <div class="right">
          <p class="body">${esc(b.desc)}</p>
          <p class="label teal">NILAI LUHUR</p>
          <button class="flip guessflip" data-flip><span class="front">Tebak dulu! Kebaikan apa yang ingin diajarkan lewat ${esc(b.nama)}?<i>Buka jawaban</i></span><span class="back vals">${b.nilai.map(v => `<span>${esc(v)}</span>`).join('')}</span></button>
          <div class="row gap12 wrap push">
            ${ytId(b.yt) ? `<button class="btn ytbtn" data-play>${YT_ICON}Tonton Video</button>` : ''}
            <button class="btn" style="background:#FFF4D1;border:2px solid #FFE08A" data-star>${STAR(22)}Beri Bintang</button>
          </div>
        </div>
      </div>`,
      onClick(e) {
        const nav = e.target.closest('[data-nav]');
        if (nav) { SFX.slide(); return showBudaya(i + +nav.dataset.nav); }
        if (e.target.closest('[data-play]')) {
          $('.media', dlgBody).innerHTML = `<iframe class="video" src="https://www.youtube.com/embed/${ytId(b.yt)}?autoplay=1&rel=0" title="Video ${esc(b.nama)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
          e.target.closest('[data-play]').outerHTML = `<a class="btn ghost" href="${esc(b.yt)}" target="_blank" rel="noopener">Buka di YouTube</a>`;
        }
        if (e.target.closest('[data-star]')) openBintang();
      }
    });
  };
  $('#budayaGrid').addEventListener('click', e => { const c = e.target.closest('[data-b]'); if (c) { SFX.pop(); showBudaya(+c.dataset.b); } });

  /* ===== Kenali Istilahnya ===== */
  const KONSEP = [
    ['Budaya', 'coral-t', 'edge-coral', '<path d="M3 21h18"/><path d="M5 21V10l7-6 7 6v11"/><path d="M10 21v-6h4v6"/>', 'Cara hidup sekelompok orang yang diwariskan kepada generasi berikutnya. Meliputi nilai, pengetahuan, norma, kepercayaan, hukum, adat istiadat, dan bahasa.'],
    ['Tradisi', 'teal-t', 'edge-teal', '<circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3 21v-3a5 5 0 0 1 10 0v3"/><path d="M13.5 21v-2a3.5 3.5 0 0 1 7 0v2"/>', 'Kebiasaan turun-temurun dari nenek moyang yang masih dijalankan masyarakat. Diwariskan lewat cerita, praktik, dan contoh dari generasi tua ke generasi muda.'],
    ['Filosofi', 'sun-t', 'edge-sun', '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>', 'Pemikiran yang mengajarkan kebaikan, kebijaksanaan, dan kepedulian. Setiap budaya dan tradisi menyimpan filosofi atau makna di baliknya.'],
    ['Kearifan Lokal', 'gray', 'edge-teal', '<path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/>', 'Nilai-nilai kebaikan yang terdapat dalam budaya dan tradisi yang diwariskan turun-temurun. Kearifan lokal dan budaya membentuk identitas suatu daerah.']
  ];
  const ic = (d, s = 28) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  $('#konsepCards').innerHTML = KONSEP.map(([t, bg, edge, d, def]) => {
    const top = `<span class="ic"><i>${ic(d)}</i><b>${t}</b></span>`;
    return `<button class="flip card term" data-flip><span class="front ${bg}">${top}<b style="margin-top:auto;font-size:20px">Apa artinya ${t.toLowerCase()}?</b><em style="margin-top:0">Ketuk untuk membuka</em></span><span class="back ${bg} ${edge}">${top}${def}</span></button>`;
  }).join('');
  const BENTUK = [
    ['Pakaian adat', 'Ulos, kebaya', '<path d="M8 3 L3.5 6.5 L6 10.5 L8 9.5 V21 H16 V9.5 L18 10.5 L20.5 6.5 L16 3 L14 5 H10 Z"/>'],
    ['Upacara adat', 'Ngaben, Rambu Solo', '<path d="M12 3v4"/><path d="M6 21l2-10h8l2 10"/><path d="M8 11l4-4 4 4"/>'],
    ['Makanan khas', 'Rendang, papeda', '<path d="M3 12 H21 A9 8 0 0 1 3 12 Z"/><path d="M9 4 C8 6 10 7 9 9"/><path d="M15 4 C14 6 16 7 15 9"/>'],
    ['Permainan tradisional', 'Congklak, gasing', '<path d="M4 9 H20 A3 3 0 0 1 20 15 H4 A3 3 0 0 1 4 9 Z"/><circle cx="8" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="16" cy="12" r="1"/>'],
    ['Pantangan adat', 'Larangan adat di daerah', '<circle cx="12" cy="12" r="8"/><path d="M6.5 6.5l11 11"/>'],
    ['Tradisi kebersamaan', 'Halal bihalal', '<path d="M7 11l3-3 2 2 2-2 3 3"/><path d="M4 13l5 5 3-2 3 2 5-5"/>'],
    ['Gotong royong', 'Bakar Batu, kerja bakti', '<circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="7" r="2.5"/><path d="M3 20v-3a4 4 0 0 1 8 0v3"/><path d="M13 20v-3a4 4 0 0 1 8 0v3"/>']
  ];
  $('#bentukGrid').innerHTML = BENTUK.map(([n, ex, d], i) => `<div class="bentuk ${TINTS[i % 3]}"><i>${ic(d, 24)}</i><b>${n}</b><small>${ex}</small></div>`).join('');

  /* ===== Jeda ===== */
  const MOVES = [
    ['Rentangkan tangan ke atas', 'Tarik napas dalam, tahan 3 hitungan', '<path d="M12 7v8"/><path d="M12 15l-3 6M12 15l3 6"/><path d="M12 9L7 3M12 9l5-6"/>', 'coral-t'],
    ['Putar bahu', '5 kali ke depan, 5 kali ke belakang', '<circle cx="12" cy="6" r="2.5"/><path d="M6 21v-6a6 6 0 0 1 12 0v6"/><path d="M3 12a9 9 0 0 1 3-5M21 12a9 9 0 0 0-3-5"/>', 'teal-t'],
    ['Minum air putih', 'Jangan lupa membaca basmalah', '<path d="M10 2h4"/><path d="M10 2v3L8 8v12a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V8l-2-3V2"/><path d="M8 12h8"/>', 'sun-t'],
    ['Istirahatkan mata', 'Lihat benda jauh selama 20 detik', '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', 'gray']
  ];
  $('#moveGrid').innerHTML = MOVES.map(([t, s, d, bg]) => `<div class="move ${bg}"><i>${ic(d, 36)}</i><b>${t}</b><span>${s}</span></div>`).join('');
  let left = 300, running = false;
  const clockDraw = () => {
    const m = Math.floor(left / 60), s = left % 60;
    $('#clock').textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    $('#clock').classList.toggle('done', left === 0);
    $('#clockStatus').textContent = left === 0 ? 'Waktu jeda selesai. Ayo kembali belajar!' : running ? 'Jeda sedang berjalan…' : 'Tekan Mulai untuk memulai jeda';
    $('#clockToggle').textContent = running ? 'Jeda' : 'Mulai';
  };
  setInterval(() => {
    if (!running) return;
    left = Math.max(0, left - 1);
    if (left <= 3 && left > 0) SFX.tick();
    if (left === 0) { running = false; SFX.bell(); }
    clockDraw();
  }, 1000);
  $('#clockToggle').addEventListener('click', () => { if (left === 0) left = 300; running = !running; SFX.pop(); clockDraw(); });
  $('#clockReset').addEventListener('click', () => { left = 300; running = false; SFX.pop(); clockDraw(); });
  clockDraw();

  /* ===== Latihan (layar kelas) ===== */
  const LEVELS = [
    ['1', 'Kenali jenisnya', 'Pasangkan Ulos, Rambu Solo, dan Bakar Batu dengan jenisnya.', 'Tanyakan pada dirimu: benda ini dipakai, dimakan, dimainkan, atau dilakukan bersama dalam sebuah acara?', 'coral-t', '#FF6B4A'],
    ['2', 'Ayo, membaca', 'Baca teks, lalu pilih pernyataan yang tepat tentang budaya dan tradisi.', 'Budaya itu luas: seluruh cara hidup. Tradisi lebih khusus: kebiasaan yang diwariskan dan masih dilakukan.', 'teal-t', '#12A4A0'],
    ['3', 'Bijak menyikapi tradisi', 'Pilih sikap yang paling tepat saat melihat upacara keyakinan lain.', 'Ingat tiga langkah: hormati budayanya, ambil nilai baiknya, lalu saring dengan syariat.', 'sun-t', '#FFC83D']
  ];
  $('#levelCards').innerHTML = LEVELS.map(([n, t, d, h, bg, c]) => `<div class="level ${bg}" style="border-top-color:${c}"><span class="pill" style="background:#fff">Level ${n}</span><h2>${t}</h2><p>${d}</p><button class="flip line" data-flip><span class="front">Tampilkan petunjuk</span><span class="back small" style="background:#fff"><span><b>Petunjuk:</b> ${h}</span></span></button></div>`).join('');

  /* ===== Kode QR ===== */
  const makeQR = (el, url) => {
    if (typeof qrcode === 'undefined') { el.textContent = 'Kode QR tidak dapat dimuat.'; return; }
    const q = qrcode(0, 'M');
    q.addData(url);
    q.make();
    el.innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
    const svg = el.querySelector('svg');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Kode QR ke ' + url);
    svg.querySelectorAll('path').forEach(p => p.setAttribute('fill', '#1E2A47'));
  };
  $$('[data-qr]').forEach(el => makeQR(el, new URL(el.dataset.qr, location.href).href));

  /* ===== Post Test ===== */
  const logo = $('#wgLogo'), logoImg = $('img', logo);
  const logoCheck = () => logo.classList.toggle('empty', !(logoImg.complete && logoImg.naturalWidth));
  logoImg.addEventListener('error', () => logo.classList.add('empty'));
  logoImg.addEventListener('load', logoCheck);
  logoCheck();
  const wg = CONFIG.wayground, join = $('#wgJoin');
  if (wg.link || wg.kode) {
    join.innerHTML = (wg.link ? `<div class="qr" id="wgQr"></div>` : '') +
      `<div class="col gap12">${wg.kode ? `<div class="join"><small>KODE</small><b>${esc(wg.kode)}</b></div>` : ''}${wg.link ? `<a class="btn coral" href="${esc(wg.link)}" target="_blank" rel="noopener">Kerjakan Post Test</a>` : ''}</div>`;
    if (wg.link) makeQR($('#wgQr'), wg.link);
  }

  /* ===== Refleksi ===== */
  const REFLEKSI = ['Apa hal baru yang kamu pelajari hari ini?', 'Sebutkan satu tradisi di daerahmu yang masih dipertahankan. Apa nilai luhurnya?', 'Bagian mana yang masih membuatmu bingung?'];
  let rStep = 1;
  const rDraw = () => {
    $('#refleksiList').innerHTML = REFLEKSI.slice(0, rStep).map((q, i) => `<li><span class="dot">${i + 1}</span>${esc(q)}</li>`).join('');
    $('#refleksiNext').hidden = rStep >= REFLEKSI.length;
  };
  $('#refleksiNext').addEventListener('click', () => { rStep++; SFX.flip(); rDraw(); });
  rDraw();
  const MOODS = [
    ['Senang sekali', '#FFE08A', '<circle cx="12" cy="12" r="9"/><path d="M7.5 13.5a5 5 0 0 0 9 0z" fill="currentColor"/><path d="M8.5 9.5h.01M15.5 9.5h.01" stroke-width="3"/>'],
    ['Senang', '#DDF3F2', '<circle cx="12" cy="12" r="9"/><path d="M8 14a5 5 0 0 0 8 0"/><path d="M8.5 9.5h.01M15.5 9.5h.01" stroke-width="3"/>'],
    ['Biasa saja', '#EEF0F5', '<circle cx="12" cy="12" r="9"/><path d="M8 15h8"/><path d="M8.5 9.5h.01M15.5 9.5h.01" stroke-width="3"/>'],
    ['Masih bingung', '#FFE9E3', '<circle cx="12" cy="12" r="9"/><path d="M8 16a5 5 0 0 1 8 0"/><path d="M8.5 9.5h.01M15.5 9.5h.01" stroke-width="3"/>']
  ];
  let mood = MOODS.map(() => 0);
  const mDraw = () => {
    $('#moodRow').innerHTML = MOODS.map(([t, bg, d], i) => `<button class="mood" style="background:${bg}" data-m="${i}">${ic(d, 56)}<b>${t}</b><em>${mood[i]}</em></button>`).join('');
  };
  $('#moodRow').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) { mood[+b.dataset.m]++; mDraw(); bump($(`[data-m="${b.dataset.m}"]`)); b.dataset.m === '3' ? SFX.pop() : SFX.good(); } });
  $('#moodReset').addEventListener('click', () => { mood = MOODS.map(() => 0); mDraw(); });
  mDraw();

  /* ===== Dialog ===== */
  const overlay = $('#overlay'), dialog = $('#dialog'), dlgBody = $('#dlgBody');
  let dlgClick = null, lastFocus = null;
  const openDlg = ({ tag, title, html, onClick, wide }) => {
    if (overlay.hidden) lastFocus = document.activeElement;
    $('#dlgTag').textContent = tag || '';
    $('#dlgTitle').textContent = title;
    dlgBody.innerHTML = html;
    dialog.classList.toggle('narrow', !wide);
    dlgClick = onClick || null;
    overlay.hidden = false;
    $('#dlgClose').focus();
  };
  const closeDlg = () => {
    overlay.hidden = true;
    dlgBody.innerHTML = '';
    if (lastFocus) lastFocus.focus();
  };
  $('#dlgClose').addEventListener('click', closeDlg);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeDlg(); });
  dlgBody.addEventListener('click', e => { if (dlgClick) dlgClick(e); });

  /* ===== Panel guru ===== */
  // Pemantik
  $('#toolPemantik').addEventListener('click', () => {
    const qs = PEMANTIK[slides[cur].dataset.pemantik] || [];
    let n = 1;
    const draw = () => openDlg({
      tag: 'PANEL GURU · FASILITATOR', title: 'Pertanyaan Pemantik',
      html: `<ol class="plist">${qs.slice(0, n).map((q, i) => `<li><span class="dot">${i + 1}</span>${esc(q)}</li>`).join('')}</ol>
        <div class="row between"><span class="muted">${n} dari ${qs.length} pertanyaan</span>${n < qs.length ? '<button class="btn teal" data-more>Pertanyaan berikutnya</button>' : '<button class="btn ghost" data-again>Mulai dari awal</button>'}</div>`,
      onClick(e) { if (e.target.closest('[data-more]')) { n++; SFX.flip(); draw(); } if (e.target.closest('[data-again]')) { n = 1; draw(); } }
    });
    draw();
  });

  // Acak nama (dengan animasi mengacak)
  let picked = -1, spinT = null;
  const openAcak = () => {
    clearInterval(spinT);
    let r;
    do { r = Math.floor(Math.random() * siswa.length); } while (siswa.length > 1 && r === picked);
    picked = r;
    openDlg({
      tag: 'PANEL GURU · FASILITATOR', title: 'Siapa yang menjawab?',
      html: `<div class="picked spin" id="pickName">…</div>
        <div class="row gap12 centerx"><button class="btn coral" data-again>Acak lagi</button><button class="btn" style="background:#FFF4D1;border:2px solid #FFE08A" data-star>${STAR(22)}Beri Bintang</button></div>`,
      onClick(e) { if (e.target.closest('[data-again]')) openAcak(); if (e.target.closest('[data-star]')) giveStar(picked); }
    });
    let n = 0;
    spinT = setInterval(() => {
      const el = document.getElementById('pickName');
      if (!el) return clearInterval(spinT);
      n++;
      if (n < 14) { el.textContent = siswa[Math.floor(Math.random() * siswa.length)].nama; SFX.tick(); }
      else { clearInterval(spinT); el.textContent = siswa[picked].nama; el.classList.remove('spin'); bump(el); SFX.ding(); }
    }, 80);
  };
  $('#toolAcak').addEventListener('click', openAcak);

  // Bintang
  let stars = store.get('stars', {});
  const PUJIAN = ['Hebat, {n}! Berani berbagi!', 'Keren, {n}! Pengamatanmu teliti!', 'MasyaAllah, {n}! Terus semangat!', 'Bagus sekali, {n}! Jawabanmu tepat!'];
  const starTotal = () => { $('#starTotal').textContent = Object.values(stars).reduce((a, b) => a + b, 0); };
  let toastT;
  const toast = (msg) => {
    const t = $('#toast');
    t.innerHTML = STAR(24) + esc(msg);
    t.hidden = false;
    clearTimeout(toastT);
    toastT = setTimeout(() => { t.hidden = true; }, 3000);
  };
  const giveStar = (i) => {
    const k = siswa[i].nama;
    stars[k] = (stars[k] || 0) + 1;
    store.set('stars', stars);
    starTotal();
    SFX.star();
    bump($('#toolBintang'));
    toast(PUJIAN[Math.floor(Math.random() * PUJIAN.length)].replace('{n}', siswa[i].nama));
    if (!overlay.hidden && $('.stars', dlgBody)) drawBintang();
  };
  const drawBintang = () => openDlg({
    tag: 'PANEL GURU · MOTIVATOR', title: 'Bintang Apresiasi', wide: true,
    html: `<p class="muted">Klik nama siswa yang berani berbagi, teliti, atau mau membantu teman.</p>
      <div class="stars">${siswa.map((s, i) => `<button class="${stars[s.nama] ? 'has' : ''}" data-s="${i}"><b>${esc(s.nama)}</b><span>${STAR()}${stars[s.nama] || 0}</span></button>`).join('')}</div>
      <div class="row between"><span class="muted">Bintang tersimpan di perangkat ini sampai diulang.</span><button class="btn ghost small-btn" data-clear>Ulangi bintang</button></div>`,
    onClick(e) {
      const b = e.target.closest('[data-s]');
      if (b) giveStar(+b.dataset.s);
      if (e.target.closest('[data-clear]')) { stars = {}; store.set('stars', stars); starTotal(); drawBintang(); }
    }
  });
  const openBintang = () => { SFX.pop(); drawBintang(); };
  $('#toolBintang').addEventListener('click', openBintang);
  starTotal();

  /* ===== Mulai ===== */
  const start = slides.findIndex(s => '#' + s.id === location.hash);
  go(start >= 0 ? start : 0, false);
  fit();
}
