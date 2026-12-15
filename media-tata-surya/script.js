/* ===== Misi Mini Astronaut (IPAS Kelas 6) — script.js ===== */
{
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- penyimpanan ringan ---------- */
const KEY = 'misi-mini-astronaut-kelas6';
const store = {
  load(){ try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch(e){ return {}; } },
  save(){ try { localStorage.setItem(KEY, JSON.stringify({names:S.names, badges:S.badges, kelas:S.kelas})); } catch(e){} }
};
const saved = store.load();
const DEFAULT_NAMES = ['Shabrina Nida Karimah','Gebrina Assyarifah R.','Rizkiyah Khairun Ni\'mah','Syifa Sabrina','Shobrina Almadini','Alfina Bakti Pertiwi','Muzayanatussalamah','Nahda Zakiyah Qolbie','Wahdini Hanifah'];
const S = {
  i: 0,
  names: Array.isArray(saved.names) && saved.names.length ? saved.names : DEFAULT_NAMES.slice(),
  badges: saved.badges || {},
  kelas: saved.kelas || 'Kelas 6',
  hadir: new Set(), muted: false, guru: false, guruCtx: null
};

/* ---------- suara (Web Audio, tanpa file) ---------- */
let AC = null;
function tone(f, d = .15, type = 'sine', g = .12, when = 0){
  if (S.muted) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const t = AC.currentTime + when, o = AC.createOscillator(), v = AC.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.001, t + d);
    o.connect(v).connect(AC.destination); o.start(t); o.stop(t + d + .02);
  } catch(e){}
}
const sfx = {
  ok(){ tone(660,.12,'sine',.14); tone(990,.2,'sine',.12,.1); },
  no(){ tone(300,.18,'triangle',.1); tone(240,.22,'triangle',.08,.12); },
  tap(){ tone(520,.07,'sine',.07); },
  star(){ [784,988,1175].forEach((f,k)=>tone(f,.18,'sine',.1,k*.08)); },
  done(){ [523,659,784,1047].forEach((f,k)=>tone(f,.25,'triangle',.11,k*.11)); },
  whoosh(){ [200,260,330,420,540].forEach((f,k)=>tone(f,.25,'sawtooth',.03,k*.06)); },
  off(){ [440,330,220,150].forEach((f,k)=>tone(f,.25,'square',.05,k*.12)); },
  tick(){ tone(880,.05,'square',.04); }
};

/* ---------- gambar SVG (kartun sederhana, tanpa wajah) ---------- */
let gid = 0;
const SVG = {
  sun(s){ const id='g'+(gid++); let rays='';
    for(let k=0;k<12;k++) rays+=`<rect x="47" y="2" width="6" height="14" rx="3" fill="#FFC93C" transform="rotate(${k*30} 50 50)"/>`;
    return `<svg width="${s}" height="${s}" viewBox="0 0 100 100"><defs><radialGradient id="${id}"><stop offset="0" stop-color="#FFF3B0"/><stop offset=".6" stop-color="#FFC93C"/><stop offset="1" stop-color="#FF9F5A"/></radialGradient></defs>${rays}<circle cx="50" cy="50" r="34" fill="url(#${id})"/></svg>`; },
  sunsmall(){ return SVG.sun('100%'); },
  planet(c, s, o = {}){
    const ring = o.ring ? `<ellipse cx="50" cy="50" rx="48" ry="12" fill="none" stroke="#f5e2b0" stroke-width="5" transform="rotate(-18 50 50)"/>` : '';
    const bands = o.bands ? `<path d="M17 40h66M14 52h72M18 64h64" stroke="#b97a45" stroke-width="5" stroke-linecap="round" opacity=".7"/>` : '';
    const spot = o.spot ? `<ellipse cx="60" cy="58" rx="9" ry="5" fill="#1f3f8f"/>` : '';
    const r = o.ring ? 28 : 36;
    return `<svg width="${s}" height="${s}" viewBox="0 0 100 100"><circle cx="50" cy="50" r="${r}" fill="${c}"/>${o.ring?'':bands}${spot}<circle cx="${50-r*.35}" cy="${50-r*.35}" r="${r*.25}" fill="#fff" opacity=".25"/>${ring}</svg>`; },
  earth(s){ return `<svg width="${s}" height="${s}" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#3f8fe0"/><path d="M28 30c10-6 20 2 16 10s-14 6-18 14-12-14 2-24zM58 52c10-4 20 4 14 14s-18 8-20 0 0-12 6-14zM60 18c6 0 12 4 8 8s-12-2-8-8z" fill="#4cd787"/><circle cx="36" cy="36" r="8" fill="#fff" opacity=".2"/></svg>`; },
  moon(s){ return `<svg width="${s}" height="${s}" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#dfe5f0"/><circle cx="36" cy="40" r="8" fill="#b9c3d6"/><circle cx="62" cy="62" r="10" fill="#b9c3d6"/><circle cx="62" cy="32" r="5" fill="#b9c3d6"/></svg>`; },
  asteroid(s){ return `<svg width="${s}" height="${s}" viewBox="0 0 100 100"><path d="M22 34 40 16 66 20 84 40 80 66 58 84 30 78 14 56Z" fill="#B08968"/><circle cx="44" cy="40" r="7" fill="#8a6a4f"/><circle cx="62" cy="60" r="9" fill="#8a6a4f"/><circle cx="34" cy="62" r="5" fill="#8a6a4f"/></svg>`; },
  comet(s){ const id='g'+(gid++); return `<svg width="${s}" height="${s*.45}" viewBox="0 0 220 100"><defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="#3DD6C6" stop-opacity=".9"/><stop offset="1" stop-color="#3DD6C6" stop-opacity="0"/></linearGradient></defs><path d="M30 50 L215 12 L215 88 Z" fill="url(#${id})"/><path d="M30 50 L200 35 L200 65Z" fill="#fff" opacity=".35"/><circle cx="32" cy="50" r="22" fill="#e9fffb"/><circle cx="32" cy="50" r="14" fill="#9be9df"/></svg>`; },
  meteoroid(s){ return `<svg width="${s}" height="${s}" viewBox="0 0 100 100"><path d="M26 30 50 16 76 28 84 56 64 82 34 80 16 58Z" fill="#9b84d6"/><circle cx="46" cy="44" r="8" fill="#7d66b8"/><circle cx="62" cy="64" r="6" fill="#7d66b8"/></svg>`; },
  satellite(s = '100%'){ return `<svg width="${s}" height="${s}" viewBox="0 0 100 100"><rect x="4" y="38" width="30" height="24" rx="3" fill="#4a7bd9" stroke="#bcd3ff" stroke-width="2"/><path d="M14 38v24M24 38v24M4 50h30" stroke="#bcd3ff" stroke-width="1.5"/><rect x="66" y="38" width="30" height="24" rx="3" fill="#4a7bd9" stroke="#bcd3ff" stroke-width="2"/><path d="M76 38v24M86 38v24M66 50h30" stroke="#bcd3ff" stroke-width="1.5"/><rect x="34" y="47" width="32" height="6" fill="#c9d3e6"/><rect x="38" y="32" width="24" height="36" rx="5" fill="#FFC93C"/><path d="M50 32V20" stroke="#c9d3e6" stroke-width="3"/><circle cx="50" cy="18" r="5" fill="#FF7EB6"/></svg>`; },
  sputnik(){ return `<svg viewBox="0 0 120 100" width="100%"><path d="M48 58 6 96M56 62 30 98M66 62 92 98M72 58 114 96" stroke="#c9d3e6" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="44" r="30" fill="#d7dde9"/><circle cx="50" cy="34" r="9" fill="#fff" opacity=".6"/></svg>`; },
  cloud(){ return `<svg viewBox="0 0 120 90" width="100%"><circle cx="40" cy="50" r="24" fill="#8fa3d6" opacity=".8"/><circle cx="66" cy="38" r="28" fill="#a9b8e6" opacity=".85"/><circle cx="88" cy="54" r="20" fill="#7d90c8" opacity=".8"/><circle cx="58" cy="60" r="22" fill="#b9c6f0" opacity=".7"/></svg>`; },
  orbits(){ return `<svg viewBox="0 0 120 90" width="100%"><ellipse cx="60" cy="45" rx="56" ry="38" fill="none" stroke="#ffffff40" stroke-dasharray="4 4"/><ellipse cx="60" cy="45" rx="36" ry="24" fill="none" stroke="#ffffff40" stroke-dasharray="4 4"/><circle cx="60" cy="45" r="13" fill="#FFC93C"/><circle cx="96" cy="45" r="6" fill="#3f8fe0"/><circle cx="12" cy="52" r="9" fill="#d9a066"/><circle cx="60" cy="7" r="5" fill="#e0714a"/></svg>`; },
  rocket(){ return `<svg viewBox="0 0 120 200" width="100%"><path d="M60 8C88 36 96 78 92 128H28C24 78 32 36 60 8Z" fill="#F4F7FF"/><path d="M60 8C72 20 80 36 84 52H36C40 36 48 20 60 8Z" fill="#FF7EB6"/><circle cx="60" cy="84" r="16" fill="#3DD6C6" stroke="#2c4272" stroke-width="6"/><path d="M28 104 6 140 30 136ZM92 104l22 36-24-4Z" fill="#FF9F5A"/><rect x="44" y="128" width="32" height="10" rx="3" fill="#B9C6E6"/><path d="M46 140c4 26 10 40 14 52 4-12 10-26 14-52Z" fill="#FFC93C"/><path d="M52 140c3 16 6 26 8 34 2-8 5-18 8-34Z" fill="#fff3c2"/></svg>`; },
  robi(){ return `<svg viewBox="0 0 100 120" width="100%"><path d="M50 4v12" stroke="#B9C6E6" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="5" r="5" fill="#FF7EB6"/><rect x="14" y="16" width="72" height="54" rx="24" fill="#F4F7FF"/><rect x="24" y="28" width="52" height="30" rx="15" fill="#1B2A4A"/><circle cx="40" cy="43" r="6" fill="#3DD6C6"/><circle cx="60" cy="43" r="6" fill="#3DD6C6"/><rect x="8" y="34" width="8" height="18" rx="4" fill="#FFC93C"/><rect x="84" y="34" width="8" height="18" rx="4" fill="#FFC93C"/><rect x="26" y="72" width="48" height="36" rx="14" fill="#F4F7FF"/><circle cx="50" cy="88" r="8" fill="#FFC93C"/><rect x="12" y="78" width="12" height="22" rx="6" fill="#B9C6E6"/><rect x="76" y="78" width="12" height="22" rx="6" fill="#B9C6E6"/></svg>`; },
  badge(){ return `<svg viewBox="0 0 120 140" width="100%"><path d="M38 86 26 136 50 124 60 140 66 92ZM82 86l12 50-24-12-10 16-6-48Z" fill="#FF7EB6"/><circle cx="60" cy="58" r="52" fill="#FFC93C"/><circle cx="60" cy="58" r="42" fill="#2E3F6E"/><path d="M60 26 69 48 92 48 73 62 80 85 60 71 40 85 47 62 28 48 51 48Z" fill="#FFC93C"/></svg>`; }
};
$$('[data-svg]').forEach(el => { el.innerHTML = SVG[el.dataset.svg](); });

/* ---------- anggota tata surya ---------- */
const CAT = {
  matahari:{name:'Matahari', color:'var(--c-matahari)', svg:()=>SVG.sun(36)},
  planet:{name:'Planet', color:'var(--c-planet)', svg:()=>SVG.planet('#6EC6FF',36)},
  satelit:{name:'Satelit Alami', color:'var(--c-satelit)', svg:()=>SVG.moon(36)},
  asteroid:{name:'Asteroid', color:'var(--c-asteroid)', svg:()=>SVG.asteroid(36)},
  komet:{name:'Komet', color:'var(--c-komet)', svg:()=>SVG.comet(54)},
  meteoroid:{name:'Meteoroid', color:'var(--c-meteoroid)', svg:()=>SVG.meteoroid(36)}
};
const CAT_KEYS = Object.keys(CAT);

/* ---------- tahap, catatan guru, kata Robi ---------- */
const STAGES = ['Pembuka','Konsep','Jeda','Contoh Soal','Latihan','Post Test','Penutup'];
const screens = $$('.screen');
const GURU = {
  welcome:{M:'Sapa hangat: "Assalamu\'alaikum, Mini Astronaut! Senang sekali bertemu kalian."', T:'Klik tulisan "Kelas 6" untuk mengganti nama kelas.'},
  kru:{M:'Panggil nama satu per satu dan klik kartunya. Sapa dengan nama: "Halo, Syifa! Siap jadi astronaut?"', T:'Klik "Edit nama" untuk mengganti, menambah, atau menghapus nama.'},
  cek:{F:'Minta siswa memberi reaksi 👍 untuk tiap perlengkapan, lalu klik kartunya.', M:'"Wah, kru kita sudah siap semua. Hebat!"'},
  doa:{T:'Pimpin doa bersama. Biarkan layar tenang.'},
  mpa:{T:'Klik "Nyalakan bintang" untuk tiap poin, lalu baca bersama.', M:'"Matahari, planet, dan Bulan yang akan kita jelajahi hari ini juga ciptaan Allah."'},
  pemanasan:{F:'Kaitkan dulu: "Siapa yang pernah melihat bintang jatuh? Siapa yang pernah memakai aplikasi peta di HP?" Bacakan 2 soal, siswa menjawab di chat lalu menulis "yakin" atau "ragu". Catat jumlahnya dengan tombol + / −. Jangan buka jawabannya.', M:'"Menandai soal yang ragu bukan tanda gagal, justru langkah cerdas untuk tahu bagian mana yang perlu kita pelajari bersama."'},
  misi:{F:'Ajak siswa membacakan misi. Sepakati aturan: "Setuju, kru?"', M:'"Hari ini kalian pasti bisa jadi Mini Astronaut Tata Surya!"'},
  babak1:{M:'Hitung mundur bersama: "3… 2… 1… meluncur!"'},
  terbentuk:{F:'Tanyakan dulu: "Mengapa planet tidak terlempar jauh dari Matahari?" Dengarkan dugaan, lalu buka langkah satu per satu. Setelah langkah 3: "Jadi, apa yang menjaga planet tetap berputar mengelilingi Matahari?" (gravitasi)', M:'"Tugas kalian sebagai Mini Astronaut: membongkar rahasia keenam anggota ini di peta!"'},
  peta:{F:'Urutan: Matahari → Merkurius → Venus → Bumi → Bulan → Mars → asteroid → Jupiter → Saturnus → Uranus → Neptunus → komet → meteoroid. Klik benda, bacakan pertanyaan, tunggu tebakan, baru buka petunjuk. Klik label zona untuk menyimpulkan planet dalam dan planet luar.', M:'Puji pengamatan yang spesifik: "Bagus, kamu memperhatikan ukurannya!" Beri ⭐ untuk tebakan berani.', T:'Saat benda diklik, catatan guru ini berganti menjadi naskah untuk benda tersebut.'},
  meteor:{F:'Putar video (0:15–0:20), boleh diulang. Tanya: "Apa sebenarnya yang kita lihat?" Sebelum menggeser slider ke tiap posisi, tanya dulu: "Kalau batu ini masuk atmosfer, apa yang terjadi?" Beri kesempatan pertama pada siswa yang tadi ragu.', M:'"Tadi banyak yang ragu, sekarang kalian bisa menjelaskannya. Itu namanya belajar!"', T:'Saat berbagi layar di Teams, aktifkan "Sertakan suara komputer" (Include computer sound) agar suara video terdengar.'},
  satelit:{F:'Buka Sputnik dulu, lalu tiap jenis satelit: bacakan pertanyaannya, tunggu tebakan siswa, baru buka.', M:'"Saat kalian video call dengan keluarga jauh, satelit sedang bekerja untuk kalian!"'},
  lkpd:{F:'Bacakan satu kartu: "Kartu ini cocok untuk baris mana?" Seret kartu sesuai jawaban siswa, bukan jawaban guru. Guru hanya merangkum temuan siswa.', M:'Jika ditolak: "Belum tepat, tidak apa-apa! Ingat lagi waktu kita menjelajah peta." Jika diterima, puji alasannya. Beri ⭐ 💪 untuk yang berhasil setelah mencoba lagi.', T:'Kartu bisa diseret, atau diketuk lalu ketuk barisnya.'},
  senam:{M:'Ikut bergerak di depan kamera dan jaga suasana ceria.', F:'Pertanyaan ringan: "Saat berputar di tempat, kalian meniru rotasi atau revolusi?"'},
  contoh1:{F:'Langkah 1–2: guru berpikir keras ("Saya lihat kata \'berekor\'. Ini petunjuk penting…") sambil mengklik kata kunci di tabel. Langkah 3–4: siswa yang melengkapi (pakai 🎯 Pilih).', M:'"Kesalahan membaca data seperti ini juga sering terjadi di tes masuk SMP. Bagus kita temukan sekarang!" Puji ketelitian siswa.'},
  contoh2:{F:'Klik "Matikan Satelit!" untuk membuka kasus. Modelkan langkah 1–2, siswa melengkapi langkah 3–4. Tutup dengan "Nyalakan kembali".', M:'"Kamu teliti sekali menghubungkan sebab dan akibatnya!"'},
  latihan:{F:'Bagikan tautan web di chat Teams (tambahkan #layar-17). Siswa mengerjakan mandiri ±10 menit sesuai level pilihan. Pantau chat dan beri petunjuk bertahap kepada siswa yang menandai ragu.', M:'Kirim pesan semangat pribadi lewat chat Teams. "Mencoba Level 3 itu keren, walaupun belum sempurna!"'},
  breakout:{F:'Buka ruang breakout Teams sesuai pasangan di layar, mulai timer 7 menit. Berpindah antar ruang dan beri petunjuk bertahap tanpa memberi jawaban. Setelah kembali, minta 1–2 pasangan berbagi (±3 menit).', M:'Kirim pesan semangat ke tiap ruang. Puji kerja sama: "Kalian saling melengkapi alasan, keren!"', T:'Di Teams: Ruang breakout → buat ruang sesuai jumlah pasangan → atur peserta secara manual.'},
  posttest:{F:'Bagikan tautan ZEP QUIZ di chat Teams. Setelah selesai, lihat hasil di ZEP QUIZ dan bahas soal yang paling banyak keliru: minta siswa yang keliru menceritakan alasannya, siswa lain menjelaskan. Tutup dengan Cek Kuis Pemanasan.', M:'"Post test ini cermin perkembangan kalian sejak kuis pemanasan." "Terima kasih sudah berani berbagi alasanmu!"', T:'Tempel tautan ZEP QUIZ di kotak "Tautan ZEP QUIZ" (tersimpan di browser ini).'},
  rangkuman:{F:'Bacakan pertanyaan di bilah kuning, biarkan siswa menjawab dulu (chat Teams atau 🎯 Pilih), baru klik "Tampilkan". Untuk Benar atau Mitos, siswa memilih dulu di chat.', M:'Apresiasi kemajuan dengan contoh spesifik: "Tadi masih ragu soal bintang jatuh, sekarang sudah bisa menjelaskan meteor."'},
  exit:{M:'Bacakan beberapa tiket keluar dari chat Teams. Hargai siswa yang jujur "masih bingung".', T:'Ajak siswa menetapkan target kecil yang nyata untuk malam ini.'},
  lencana:{M:'Sebutkan perkembangan siswa: "Tadi kamu awalnya ragu, sekarang berani menjelaskan!" Pesan aksi: "Nanti malam, coba amati langit!"'},
  'doa-tutup':{T:'Pimpin doa penutup majelis, lalu tutup dengan salam.'}
};
const ROBI = {
  welcome:'Halo! Aku Robi. Siap menjelajah langit?', kru:'Ayo cek, siapa saja kru kita hari ini!', cek:'Perlengkapan lengkap, misi lancar!',
  pemanasan:'Ragu itu wajar. Kita cek lagi di akhir!', misi:'Ini misi kita hari ini!', babak1:'3… 2… 1… Meluncur! 🚀',
  terbentuk:'Dari awan gas menjadi tata surya!', peta:'Klik satu benda. Tebak dulu ya!', meteor:'Perhatikan cahayanya baik-baik!',
  satelit:'Satelit ada di sekitar kita!', lkpd:'Ayo susun temuan kita!', senam:'Ayo bergerak, kru!', contoh1:'Bedah soalnya pelan-pelan!',
  contoh2:'Oh tidak, pulaunya tanpa satelit!', latihan:'Pilih level yang menantang!', breakout:'Diskusi berpasangan, saling bantu!', posttest:'Jujur, teliti, dan tenang!',
  rangkuman:'Lihat, sudah banyak yang kita temukan!', exit:'Tulis tiket keluarmu di chat!', lencana:'Hore! Kalian hebat, Mini Astronaut!'
};

/* ---------- navigasi ---------- */
$('#stages').innerHTML = STAGES.map(s => `<li>${s}</li>`).join('');
const onEnter = {}, onLeave = {};
function go(n, quiet){
  n = Math.max(0, Math.min(screens.length - 1, n));
  const prevId = screens[S.i].dataset.id;
  screens[S.i].classList.remove('active');
  if (onLeave[prevId] && n !== S.i) onLeave[prevId]();
  S.i = n; S.guruCtx = null;
  const sc = screens[n], id = sc.dataset.id, st = +sc.dataset.stage;
  sc.classList.add('active'); sc.scrollTop = 0;
  $$('#stages li').forEach((li,k) => { li.classList.toggle('on', k === st); li.classList.toggle('done', k < st); });
  $('#counter').textContent = `${n+1} / ${screens.length}`;
  $('#bar').style.width = ((n+1) / screens.length * 100) + '%';
  $('#prev').disabled = n === 0;
  $('#next').textContent = n === screens.length - 1 ? 'Selesai ✓' : 'Lanjut →';
  robiSay(ROBI[id] || '');
  renderGuru();
  if (!quiet) sfx.tap();
  if (onEnter[id]) onEnter[id]();
  try { history.replaceState(null, '', '#layar-' + (n+1)); } catch(e){}
}
$('#prev').onclick = () => go(S.i - 1);
$('#next').onclick = () => go(S.i + 1);
$$('[data-go="next"]').forEach(b => b.onclick = () => go(S.i + 1));

/* ---------- Robi ---------- */
const robi = $('#robi');
function robiSay(t){ $('#robi-bubble').textContent = t; robi.classList.remove('hop'); void robi.offsetWidth; if (t) robi.classList.add('hop'); }
$('.robi-body').onclick = () => robi.classList.toggle('quiet');

/* ---------- Mode Guru ---------- */
function renderGuru(){
  const g = S.guruCtx || GURU[screens[S.i].dataset.id] || {};
  const title = S.guruCtx && S.guruCtx.title ? ` · ${esc(S.guruCtx.title)}` : '';
  const lines = [['F','g-f','Fasilitator'],['M','g-m','Motivator'],['T','g-t','Teknis']]
    .filter(([k]) => g[k]).map(([k,c,t]) => `<p class="g-line ${c}"><b>${k}</b> <small>${t}</small><br>${esc(g[k])}</p>`).join('');
  $('#guru-body').innerHTML = `<p class="note">Layar ${S.i+1}${title}</p>` + (lines || '<p class="g-line">Tidak ada catatan.</p>');
}
function toggleGuru(){ S.guru = !S.guru; $('#guru').hidden = !S.guru; $('#btn-guru').classList.toggle('on', S.guru); }
$('#btn-guru').onclick = toggleGuru; $('#guru-x').onclick = toggleGuru;

/* ---------- alat atas ---------- */
$('#btn-mute').onclick = () => { S.muted = !S.muted; $('#btn-mute').textContent = S.muted ? '🔇' : '🔊'; };
$('#btn-full').onclick = () => { try { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(()=>{}); else document.exitFullscreen(); } catch(e){} };
let toastT;
function toast(t){ const el = $('#toast'); el.textContent = t; el.hidden = false; el.style.animation='none'; void el.offsetWidth; el.style.animation=''; clearTimeout(toastT); toastT = setTimeout(() => el.hidden = true, 2200); }

/* ---------- Pilih Mini Astronaut ---------- */
let pickT;
function pick(){
  const pool = S.hadir.size ? S.names.filter((_,k) => S.hadir.has(k)) : S.names.slice();
  if (!pool.length) return;
  $('#pick-modal').hidden = false;
  const el = $('#pick-name'); el.classList.remove('final');
  let n = 0; clearInterval(pickT);
  pickT = setInterval(() => {
    el.textContent = pool[Math.floor(Math.random() * pool.length)]; tone(400 + n*25, .05, 'sine', .05);
    if (++n > 16){ clearInterval(pickT); el.classList.add('final'); sfx.star(); }
  }, 80);
}
$('#btn-pick').onclick = pick; $('#pick-again').onclick = pick;

/* ---------- Bintang Usaha ---------- */
const BADGES = [['berani','🙋','Berani Mencoba'],['pantang','💪','Pantang Menyerah'],['jelas','💬','Penjelasan Hebat']];
function badgeStr(name){ const b = S.badges[name] || {}; return BADGES.map(([k,ic]) => b[k] ? `${ic}${b[k] > 1 ? '×' + b[k] : ''}` : '').join(' '); }
function renderUsaha(){
  $('#usaha-list').innerHTML = S.names.map((nm,k) => `<div class="u-row"><div class="u-name">${esc(nm)}<br><small>${badgeStr(nm) || '&nbsp;'}</small></div><div class="u-btns">${BADGES.map(([b,ic,t]) => `<button data-n="${k}" data-b="${b}" title="${t}">${ic}</button>`).join('')}</div></div>`).join('');
}
$('#usaha-list').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const nm = S.names[+b.dataset.n], kind = BADGES.find(x => x[0] === b.dataset.b);
  S.badges[nm] = S.badges[nm] || {}; S.badges[nm][kind[0]] = (S.badges[nm][kind[0]] || 0) + 1;
  store.save(); renderUsaha(); renderKru(); sfx.star();
  toast(`${kind[1]} ${nm.split(' ')[0]} mendapat "${kind[2]}"!`);
};
$('#usaha-reset').onclick = () => { S.badges = {}; store.save(); renderUsaha(); renderKru(); };
function toggleUsaha(){ const d = $('#usaha'); d.hidden = !d.hidden; $('#btn-usaha').classList.toggle('on', !d.hidden); if (!d.hidden) renderUsaha(); }
$('#btn-usaha').onclick = toggleUsaha;
$$('[data-close]').forEach(b => b.onclick = () => { b.closest('.modal, .drawer').hidden = true; $('#btn-usaha').classList.remove('on'); });

/* reveal umum: tombol [data-reveal] membuka .answer di sebelahnya */
document.addEventListener('click', e => {
  const r = e.target.closest('[data-reveal]'); if (!r || r.onclick) return;
  r.hidden = true; const a = r.parentElement.querySelector('.answer'); if (a) a.hidden = false; sfx.ok();
});

/* =================== 1–5 PEMBUKA =================== */
$('#today').textContent = new Date().toLocaleDateString('id-ID', {weekday:'long', day:'numeric', month:'long', year:'numeric'});
const kelasEl = $('#kelas'); kelasEl.textContent = S.kelas;
kelasEl.addEventListener('blur', () => { S.kelas = kelasEl.textContent.trim() || 'Kelas 6'; store.save(); });

let editing = false;
function renderKru(){
  const grid = $('#kru-grid'); grid.classList.toggle('editing', editing);
  const tag = editing ? 'div' : 'button';
  grid.innerHTML = S.names.map((nm,k) => `<${tag} class="kru ${S.hadir.has(k) ? 'on' : ''}" data-k="${k}">
      <span class="nm" ${editing ? 'contenteditable="true" spellcheck="false"' : ''}>${esc(nm)}</span>
      <span class="st">${S.hadir.has(k) ? 'Siap Meluncur ✓' : 'Belum hadir'}</span>
      <span class="bdg">${badgeStr(nm)}</span>
      ${editing ? '<button class="del" data-del="'+k+'">✕ hapus</button>' : ''}
    </${tag}>`).join('') + (editing ? '<button class="kru add" id="add-kru"><span class="nm">＋ Tambah nama</span></button>' : '');
  $('#kru-count').textContent = `${S.hadir.size} dari ${S.names.length} kru sudah hadir`;
}
$('#kru-grid').addEventListener('click', e => {
  if (e.target.closest('#add-kru')){ S.names.push('Nama baru'); store.save(); renderKru(); return; }
  const del = e.target.closest('[data-del]');
  if (del){ S.names.splice(+del.dataset.del, 1); S.hadir = new Set(); store.save(); renderKru(); return; }
  if (editing) return;
  const c = e.target.closest('.kru'); if (!c) return;
  const k = +c.dataset.k;
  if (S.hadir.has(k)) S.hadir.delete(k); else { S.hadir.add(k); sfx.ok(); }
  renderKru();
  if (S.hadir.size === S.names.length){ sfx.done(); robiSay('Semua kru sudah hadir! 🚀'); }
});
$('#kru-grid').addEventListener('keydown', e => { if (editing && e.key === 'Enter'){ e.preventDefault(); e.target.blur(); } });
$('#kru-grid').addEventListener('focusout', e => {
  if (!editing || !e.target.classList.contains('nm')) return;
  const k = +e.target.closest('.kru').dataset.k, v = e.target.textContent.trim();
  if (v && !isNaN(k)){ S.names[k] = v; store.save(); }
});
$('#edit-names').onclick = () => { editing = !editing; $('#edit-names').textContent = editing ? '✓ Selesai edit' : '✏️ Edit nama'; renderKru(); };
renderKru();

const CHECKS = [['📷','Kamera'],['🎤','Mikrofon dimatikan'],['📒','Buku / LKPD'],['✏️','Alat tulis'],['🪑','Duduk yang nyaman']];
$('#check-grid').innerHTML = CHECKS.map(([ic,t]) => `<button class="check"><span class="ic">${ic}</span>${t}<span class="tick">✓</span></button>`).join('');
$('#check-grid').onclick = e => {
  const c = e.target.closest('.check'); if (!c) return;
  c.classList.toggle('on'); if (c.classList.contains('on')) sfx.ok();
  const all = $$('.check').every(x => x.classList.contains('on'));
  $('#ready').hidden = !all; if (all){ sfx.done(); robiSay('Kru siap meluncur! 🚀'); }
};

let mpaN = 0;
$('#mpa-next').onclick = () => {
  if (mpaN >= 3){ mpaN = 0; $$('.mstar').forEach(s => s.classList.remove('on')); $$('.mpa-points li').forEach(l => l.classList.remove('on')); $('#mpa-sky').classList.remove('linked'); $('#mpa-next').textContent = 'Nyalakan bintang ✨'; return; }
  $$('.mstar')[mpaN].classList.add('on'); $$('.mpa-points li')[mpaN].classList.add('on'); mpaN++; sfx.star();
  if (mpaN === 3){ $('#mpa-sky').classList.add('linked'); $('#mpa-next').textContent = '↺ Ulangi'; }
};
$('#mpa-sky').onclick = e => { const s = e.target.closest('.mstar'); if (s && +s.dataset.i === mpaN) $('#mpa-next').click(); };

/* =================== 6. KUIS PEMANASAN =================== */
const WARM = [
  {q:'Ani melihat cahaya melesat cepat di langit malam lalu hilang. Kakaknya bilang itu "bintang jatuh". Benda langit apakah itu sebenarnya?', o:['Bintang','Meteor','Komet','Satelit buatan'], a:1,
   why:'"Bintang jatuh" adalah meteor: meteoroid yang terbakar saat memasuki atmosfer Bumi dan membentuk garis cahaya terang.'},
  {q:'Ayah memakai aplikasi peta digital di ponsel untuk mencari jalan. Aplikasi tersebut dibantu oleh satelit …', o:['Alami','Cuaca','Navigasi','Komunikasi'], a:2,
   why:'Satelit navigasi memungkinkan kita mengakses peta digital secara tepat dan presisi.'}
];
const warmTally = WARM.map(() => ({yakin:0, ragu:0}));
function warmCard(w, k, reveal){
  return `<div class="wq"><span class="level lv-${k ? 'menengah' : 'dasar'}">Soal ${k+1} · TP ${k+1}</span><p class="qtext">${esc(w.q)}</p>
    <div class="wopts">${w.o.map((o,j) => `<div class="${reveal && j === w.a ? 'right' : ''}"><b>${'ABCD'[j]}</b>${esc(o)}</div>`).join('')}</div>
    ${reveal ? `<p class="why">${esc(w.why)}</p>` : ''}
    <div class="tally" data-k="${k}">
      <span class="tal yakin">😎 Yakin ${reveal ? '' : '<button data-t="yakin" data-d="-1">−</button>'}<span class="n">${warmTally[k].yakin}</span>${reveal ? '' : '<button data-t="yakin" data-d="1">+</button>'}</span>
      <span class="tal ragu">🤔 Masih ragu ${reveal ? '' : '<button data-t="ragu" data-d="-1">−</button>'}<span class="n">${warmTally[k].ragu}</span>${reveal ? '' : '<button data-t="ragu" data-d="1">+</button>'}</span>
    </div></div>`;
}
function renderWarm(){ $('#warm').innerHTML = WARM.map((w,k) => warmCard(w,k,false)).join(''); }
$('#warm').onclick = e => {
  const b = e.target.closest('[data-t]'); if (!b) return;
  const k = +b.closest('.tally').dataset.k, t = b.dataset.t;
  warmTally[k][t] = Math.max(0, warmTally[k][t] + +b.dataset.d); sfx.tap(); renderWarm();
};
renderWarm();

/* =================== 9. TERBENTUKNYA TATA SURYA =================== */
let formN = 0;
$('#family').innerHTML = CAT_KEYS.map((k,n) => `<div class="fam" data-k="${k}" style="animation-delay:${n*.08}s">${CAT[k].svg()}<span class="fn">${CAT[k].name}</span><span class="fq">Rahasia: ?</span></div>`).join('');
$('#form-next').onclick = () => {
  if (formN < 3){ $$('.fstep')[formN].classList.add('on'); formN++; sfx.star();
    if (formN === 3) $('#form-next').textContent = 'Siapa saja anggotanya? 👀'; return; }
  $('#fam-wrap').hidden = false; $('#form-next').hidden = true; sfx.done();
  setTimeout(() => $('#fam-wrap').scrollIntoView({behavior:'smooth', block:'end'}), 60);
};

/* =================== 10. PETA TATA SURYA =================== */
const MAP = [
  {k:'matahari', name:'Matahari', x:3, y:50, svg:SVG.sun(250), nolabel:true,
   q:'Matahari itu planet atau bintang? Tulis di chat!',
   a:'Matahari adalah <b>bintang</b>: gas panas yang memancarkan cahaya sendiri. Matahari menjadi <b>pusat tata surya</b>, dan gravitasinya menjaga planet tetap di orbitnya.',
   g:{F:'"Matahari ini planet atau bintang? Tulis di chat!" Setelah dibuka: "Tadi kita belajar kenapa planet tidak terlempar jauh. Siapa yang ingat?" (gravitasi)', M:'Jika jawaban beragam: "Bagus, berarti kalian berpikir! Ayo kita buktikan." Puji siswa yang mengaitkan dengan gravitasi ⭐ 💬'}},
  {k:'planet', name:'Merkurius', x:13, y:52, svg:SVG.planet('#c98b5e',24),
   q:'Merkurius paling dekat dengan Matahari. Menurutmu, ia planet terbesar atau terkecil?',
   a:'Planet <b>terkecil</b> dan <b>terdekat</b> dengan Matahari. Ukurannya mirip Bulan. Suhu di satu sisi 420°C, di sisi lain −180°C. Tidak punya satelit alami. Satu kali revolusi hanya <b>88 hari</b>.',
   g:{F:'Setelah dibuka: "Satu sisi sangat panas, sisi lain sangat dingin. Kenapa bisa begitu?" Petunjuk: "Sisi mana yang terkena cahaya Matahari?"', M:'"Pemikiran yang hebat!" ⭐ 💬'}},
  {k:'planet', name:'Venus', x:19.5, y:52, svg:SVG.planet('#e8a46a',32),
   q:'Merkurius paling dekat dengan Matahari. Jadi, planet terpanas pasti Merkurius. Setuju atau tidak?',
   a:'Ukurannya sedikit lebih kecil dari Bumi. Suhunya <b>lebih panas daripada Merkurius</b> karena lapisan <b>karbondioksida yang tebal</b>. Tidak punya satelit alami.',
   g:{F:'Setelah dibuka: "Lapisan karbondioksida itu seperti selimut tebal. Apa yang terjadi kalau kita memakai selimut tebal di siang hari?"', M:'"Yang tadi menjawab setuju, tidak apa-apa. Banyak orang dewasa juga terkecoh di sini. Sekarang kalian tahu alasannya."'}},
  {k:'planet', name:'Bumi', x:26.5, y:52, svg:SVG.earth(36),
   q:'Ini rumah kita. Apa yang membuat Bumi istimewa dibanding planet lain?',
   a:'Planet batuan yang menyediakan <b>air, udara, dan suhu yang mendukung kehidupan</b>. Jari-jarinya sekitar 6.371 km. Punya <b>1 satelit alami: Bulan</b>.',
   g:{F:'"Apa yang membuat Bumi istimewa dibanding planet lain?"', M:'"Betul semua! Kalian sudah tahu banyak tentang rumah sendiri."'}},
  {k:'satelit', name:'Bulan', x:30.2, y:34, svg:SVG.moon(18),
   q:'Bulan mengelilingi apa: Matahari atau Bumi?',
   a:'Bulan adalah <b>satelit alami</b>. Satelit alami mengelilingi <b>planet</b>, bukan langsung Matahari. Bulan tidak memancarkan cahaya sendiri, melainkan <b>memantulkan cahaya Matahari</b>.',
   g:{F:'Setelah dibuka: "Jadi apa bedanya Bulan dengan Bumi? Siapa yang bisa menjelaskan?" (pakai 🎯 Pilih)', M:'"Jelas sekali penjelasanmu!" ⭐ 💬'}},
  {k:'planet', name:'Mars', x:34.5, y:52, svg:SVG.planet('#e0714a',28),
   q:'Lihat warnanya. Apa julukan planet ini?',
   a:'Disebut <b>planet merah</b> karena bebatuan dan tanahnya berwarna kemerahan. Punya <b>2 satelit alami</b>. Waktu rotasinya mirip dengan Bumi.',
   g:{F:'Lanjutkan dengan klik label zona "Planet Dalam": "Dari yang sudah kita lihat, apa kesamaan keempat planet ini?"', M:'"Kalian menyimpulkannya sendiri!"'}},
  {k:'asteroid', name:'Sabuk asteroid', x:43.3, y:30, svg:SVG.asteroid(32),
   q:'Di antara Mars dan Jupiter ada banyak batu kecil berkumpul. Ini planet atau bukan?',
   a:'<b>Asteroid</b> terbentuk dari <b>sisa-sisa pembentuk tata surya</b>. Ukurannya lebih kecil daripada planet, sehingga sering disebut <b>planet minor</b>; ada yang sekecil debu. Sebagian besar membentuk <b>sabuk asteroid</b> di antara Mars dan Jupiter.',
   g:{F:'"Sabuk asteroid ini menjadi batas antara planet dalam dan planet luar. Ayo kita seberangi!"', M:'Hargai tebakan: "Alasanmu masuk akal!"'}},
  {k:'planet', name:'Jupiter', x:54, y:50, svg:SVG.planet('#d9a066',90,{bands:true}),
   q:'Planet terbesar ini terbuat dari batu seperti Bumi, atau dari bahan lain?',
   a:'Planet <b>terbesar</b>, berada di luar sabuk asteroid, tersusun dari <b>gas hidrogen</b>. Satelit alaminya <b>lebih dari 100</b>.',
   g:{F:'Setelah dibuka: "Bumi hanya punya satu satelit. Kenapa planet besar bisa punya banyak satelit?" Petunjuk: "Apa yang menjaga benda tetap di orbit?"', M:'"Luar biasa, kamu menghubungkannya dengan gravitasi!" ⭐ 💬'}},
  {k:'planet', name:'Saturnus', x:66, y:50, svg:SVG.planet('#c9a0dc',86,{ring:true}),
   q:'Apa yang membuat planet ini paling mudah dikenali?',
   a:'Planet <b>terbesar kedua</b>. Tersusun dari gas hidrogen dan helium. Dikelilingi <b>banyak cincin tipis dari batuan dan es</b>. Satelit alaminya <b>lebih dari 280</b>, terbanyak di tata surya.',
   note:'Di buku tertulis 18 dan 82. Ilmuwan terus menemukan satelit baru, sehingga jumlahnya bertambah!',
   g:{F:'"Ada yang membawa buku? Di buku tertulis berapa satelit Saturnus?"', M:'"Saat buku ditulis memang segitu. Ilmu pengetahuan terus berkembang. Siapa tahu nanti kalian yang menemukan satelit berikutnya!"'}},
  {k:'planet', name:'Uranus', x:78, y:52, svg:SVG.planet('#8fe3e8',48),
   q:'Ada yang aneh dengan cara planet ini berputar. Coba tebak!',
   a:'Planet gas besar. Permukaannya diselimuti <b>awan hijau-biru</b> dari kristal metana kecil. Rotasinya <b>menyamping</b>. Satelit alaminya sekitar 29.',
   g:{F:'"Siapa yang bisa memperagakan dengan tangan, bagaimana Uranus berputar?" (pakai 🎯 Pilih)', M:'"Peragaan yang keren!" ⭐ 🙋'}},
  {k:'planet', name:'Neptunus', x:89, y:52, svg:SVG.planet('#4a7bd9',46,{spot:true}),
   q:'Lihat warna dan ukurannya. Mirip planet mana?',
   a:'Ukuran dan warnanya mirip Uranus, sehingga disebut <b>kembar</b>. Punya <b>bintik gelap raksasa</b>. Planet <b>terjauh</b> dari Matahari: satu kali revolusi hampir <b>165 tahun</b>.',
   g:{F:'"Merkurius hanya butuh 88 hari. Kenapa Neptunus butuh hampir 165 tahun?" Lalu klik label zona "Planet Luar".', M:'"Analisis yang sangat baik!" ⭐ 💬'}},
  {k:'komet', name:'Komet', x:62, y:14, svg:SVG.comet(130),
   q:'Benda ini seperti punya ekor. Menurutmu, ekornya terbuat dari apa?',
   a:'Benda langit kecil dari <b>es dan debu</b> (seperti bola salju yang kotor) yang mengorbit Matahari dari jarak jauh. Kepalanya inti batu berdiameter beberapa kilometer. Saat mendekati Matahari, es, debu, dan gasnya <b>terlontar akibat radiasi Matahari</b> sehingga tampak berekor; ekornya bisa mencapai jutaan kilometer. Komet Halley terlihat dari Bumi <b>76 tahun sekali</b>.',
   g:{F:'Setelah dibuka: "Komet Halley terakhir terlihat tahun 1986. Kapan kira-kira muncul lagi? Ayo hitung!"', M:'Untuk tebakan "api": "Tebakan yang berani!" ⭐ 🙋 "Nanti saat Halley muncul lagi, kalian sudah dewasa. Ingat pelajaran hari ini ya!"'}},
  {k:'meteoroid', name:'Meteoroid', x:21, y:15, svg:SVG.meteoroid(22),
   q:'Ingat soal kuis pemanasan tentang "bintang jatuh"? Apa hubungannya dengan batu kecil ini?',
   a:'Batu-batu kecil ini disebut <b>meteoroid</b>. Rahasia lengkapnya kita buktikan bersama lewat video di layar berikutnya!',
   g:{F:'Jangan jelaskan dulu. Lanjut ke layar 11.', M:'"Yang tadi menandai ragu, tahan dulu jawabannya. Kita buktikan bersama lewat video!"'}}
];
const ZONES = {
  in:{title:'Planet Dalam', q:'Merkurius, Venus, Bumi, dan Mars disebut planet dalam. Dari yang sudah kita lihat, apa kesamaan keempatnya?',
      a:'Empat planet terdekat dengan Matahari disebut <b>planet dalam</b>. Ukurannya <b>relatif kecil</b> dan <b>tersusun dari batuan</b>, sehingga disebut juga <b>planet bebatuan</b>.',
      g:{F:'"Apa kesamaan keempat planet ini?" Biarkan siswa menyimpulkan sebelum dibuka.', M:'"Tepat! Kalian menyimpulkannya sendiri!"'}},
  out:{title:'Planet Luar', q:'Jupiter, Saturnus, Uranus, dan Neptunus disebut planet luar. Apa kesamaan keempatnya?',
      a:'Empat planet berikutnya disebut <b>planet luar</b>. Ukurannya <b>relatif besar</b> dan <b>tersusun dari gas</b>, sehingga disebut juga <b>planet gas raksasa</b>.',
      g:{F:'"Bandingkan dengan planet dalam. Apa bedanya?"', M:'"Kalian sudah bisa membedakan planet dalam dan planet luar dengan kata-kata sendiri!"'}}
};
let belt = '';
for (let k = 0; k < 30; k++){ const x = 40.6 + Math.random()*5.6, y = 8 + Math.random()*84, s = 4 + Math.random()*7;
  belt += `<span style="position:absolute;left:${x}%;top:${y}%;width:${s}px;height:${s}px;border-radius:40%;background:#8a6a4f;opacity:.85"></span>`; }
$('#map').innerHTML = `<button class="mzone in" data-z="in"><span class="zl">Planet Dalam · planet bebatuan</span></button><button class="mzone out" data-z="out"><span class="zl">Planet Luar · planet gas raksasa</span></button>` + belt +
  MAP.map((m,k) => `<button class="body-btn" data-k="${k}" style="left:${m.x}%;top:${m.y}%" aria-label="${m.name}">${m.svg}${m.nolabel ? '' : `<span class="lbl">${m.name}</span>`}</button>`).join('');
const found = new Set(), pfound = new Set();
function showInfo(title, q, a, note, after){
  $('#info').innerHTML = `<p class="qcard-title">${esc(title)}</p><p class="q">${esc(q)}</p><button class="ghost" id="info-open">Buka Petunjuk 🔍</button><p class="answer" hidden>${a}</p>${note ? `<p class="info-note" hidden>📚 ${esc(note)}</p>` : ''}`;
  $('#info-open').onclick = () => { $('#info-open').hidden = true; $('#info .answer').hidden = false; const n = $('#info .info-note'); if (n) n.hidden = false; sfx.ok(); if (after) after(); };
}
$('#map').onclick = e => {
  const z = e.target.closest('.mzone');
  const b = e.target.closest('.body-btn');
  if (b){
    const m = MAP[+b.dataset.k]; sfx.tap();
    $$('.body-btn').forEach(x => x.classList.remove('sel')); b.classList.add('sel');
    S.guruCtx = {...m.g, title:m.name}; renderGuru();
    showInfo(`Kamu memilih: ${m.name}`, m.q, m.a, m.note, () => {
      b.classList.add('found');
      if (m.k === 'planet'){ pfound.add(m.name); $('#pfound').textContent = `${pfound.size} dari 8 planet`; }
      if (!found.has(m.k)){
        found.add(m.k); const fc = $(`.fam[data-k="${m.k}"]`); if (fc){ fc.classList.add('found'); $('.fq', fc).textContent = 'Ditemukan ✓'; }
        $('#found').textContent = `${found.size} dari 6 anggota`;
        if (found.size === 6){ sfx.done(); robiSay('Semua anggota tata surya ditemukan! 🎉'); }
      }
    });
    return;
  }
  if (z){
    const Z = ZONES[z.dataset.z]; sfx.tap();
    S.guruCtx = {...Z.g, title:Z.title}; renderGuru();
    showInfo(`Kesimpulan: ${Z.title}`, Z.q, Z.a);
  }
};

/* =================== 11. VIDEO + METEOROID =================== */
const YT = 'https://www.youtube-nocookie.com/embed/NuoD5nUW6_U?start=15&end=20&rel=0&modestbranding=1&playsinline=1';
let ytOn = false;
onEnter.meteor = () => { if (!ytOn){ $('#yt').src = YT; ytOn = true; } };
onLeave.meteor = () => { $('#yt').src = 'about:blank'; ytOn = false; };
$('#yt-replay').onclick = () => { $('#yt').src = YT + '&autoplay=1&t=' + Date.now(); sfx.tap(); };
const range = $('#meteor-range'), rock = $('#rock');
const MSTATE = [
  ['Meteoroid','Partikel kecil dari bebatuan atau debu yang masih berada di luar angkasa.','var(--lav)'],
  ['Meteor','Meteoroid terbakar saat memasuki atmosfer Bumi dan membuat sebaris cahaya panjang yang terang. Inilah "bintang jatuh"!','var(--orange)'],
  ['Meteorit','Bagian yang tidak habis terbakar dan mendarat di permukaan Bumi. Kawah meteorit yang terkenal ada di Arizona, Amerika.','#d6b08a']
];
function meteorUpdate(){
  const v = +range.value; rock.style.top = (8 + v * .82) + '%';
  const st = v < 45 ? 0 : v < 85 ? 1 : 2;
  rock.classList.toggle('burn', st === 1); rock.classList.toggle('land', st === 2);
  const nm = $('#mname');
  if (nm.textContent !== MSTATE[st][0] || !$('#mdesc').textContent){ nm.textContent = MSTATE[st][0]; nm.style.color = MSTATE[st][2]; $('#mdesc').textContent = MSTATE[st][1]; sfx.tap(); }
}
range.oninput = meteorUpdate; meteorUpdate();

/* =================== 12. SATELIT BUATAN =================== */
const TYPES = [
  {ic:'📡', n:'Satelit Komunikasi', q:'Bagaimana kita bisa menonton siaran TV dari negara lain, menelepon, atau video call?',
   a:'Diluncurkan untuk telekomunikasi menggunakan radio pada frekuensi gelombang mikro. Berkat satelit ini kita dapat menikmati <b>siaran televisi dari banyak negara atau kota</b>, serta berkomunikasi lewat <b>jaringan telepon dan internet</b>.'},
  {ic:'🧭', n:'Satelit Navigasi', q:'Siapa yang pernah memakai aplikasi peta di HP? Kira-kira dibantu satelit apa?',
   a:'Memungkinkan kita mengakses <b>peta dunia secara digital</b> dengan tepat dan presisi. Sangat membantu <b>pengantar barang</b> dan <b>pengemudi layanan kendaraan berbasis aplikasi</b>.'},
  {ic:'🌧️', n:'Satelit Cuaca', q:'Bagaimana prakiraan cuaca bisa tahu awan sedang bergerak ke kota kita?',
   a:'Membantu manusia mendapat <b>gambaran cuaca di Bumi</b>, misalnya <b>pergerakan awan</b>.'}
];
$('#types').innerHTML = TYPES.map((t,k) => `<div class="type" data-k="${k}"><div class="th"><span>${t.ic}</span>${t.n}</div><p class="q">${esc(t.q)}</p><button class="ghost small" data-open>Buka 🔍</button><p class="answer" hidden>${t.a}</p></div>`).join('');
$('#types').onclick = e => {
  const b = e.target.closest('[data-open]'); if (!b) return;
  const c = b.closest('.type'); b.hidden = true; $('.answer', c).hidden = false; c.classList.add('open'); sfx.star();
  if ($$('.type.open').length === 3) robiSay('Tiga jenis satelit sudah kita kenal!');
};

/* =================== 13. LKPD TEMUANKU (seret dan lepas) =================== */
const LKPD = [
  {k:'matahari', n:'Matahari', ic:()=>SVG.sun(26), c:'Bintang; memancarkan cahaya sendiri; pusat tata surya', grp:'benda langit'},
  {k:'pdalam', n:'Planet Dalam', ic:()=>SVG.planet('#e0714a',26), c:'Ukuran relatif kecil; tersusun dari batuan (planet bebatuan)', grp:'benda langit'},
  {k:'pluar', n:'Planet Luar', ic:()=>SVG.planet('#d9a066',26,{bands:true}), c:'Ukuran relatif besar; tersusun dari gas (planet gas raksasa)', grp:'benda langit'},
  {k:'satelit', n:'Satelit Alami', ic:()=>SVG.moon(26), c:'Mengelilingi planet; memantulkan cahaya Matahari', grp:'benda langit'},
  {k:'asteroid', n:'Asteroid', ic:()=>SVG.asteroid(26), c:'Sisa pembentuk tata surya; planet minor; di antara Mars dan Jupiter', grp:'benda langit'},
  {k:'komet', n:'Komet', ic:()=>SVG.comet(38), c:'Tersusun dari es dan debu; tampak berekor saat mendekati Matahari', grp:'benda langit'},
  {k:'meteoroid', n:'Meteoroid', ic:()=>SVG.meteoroid(26), c:'Partikel batuan/debu di luar angkasa; terbakar di atmosfer menjadi meteor', grp:'benda langit'},
  {k:'kom', n:'Satelit Komunikasi', ic:()=>'<span style="font-size:22px">📡</span>', c:'Siaran TV dari banyak negara, telepon, dan internet', grp:'satelit buatan'},
  {k:'nav', n:'Satelit Navigasi', ic:()=>'<span style="font-size:22px">🧭</span>', c:'Peta digital; membantu pengantar barang dan ojek online', grp:'satelit buatan'},
  {k:'cuaca', n:'Satelit Cuaca', ic:()=>'<span style="font-size:22px">🌧️</span>', c:'Gambaran cuaca di Bumi, misalnya pergerakan awan', grp:'satelit buatan'}
];
const placed = new Set(), fails = {};
let selCard = null;
function renderLkpd(){
  $('#lkpd').innerHTML = LKPD.map(r => `<div class="lrow"><div class="lname">${r.ic()}${r.n}</div><div class="drop ${placed.has(r.k) ? 'filled' : ''}" data-k="${r.k}">${placed.has(r.k) ? esc(r.c) : 'Letakkan kartu di sini'}</div></div>`).join('');
  $('#pool').innerHTML = poolOrder.filter(k => !placed.has(k)).map(k => { const r = LKPD.find(x => x.k === k); return `<button class="lcard ${selCard === k ? 'sel' : ''}" data-k="${k}">${esc(r.c)}</button>`; }).join('') ||
    '<div class="banner">LKPD lengkap! Salin ke bukumu ya ✍️</div>';
  $('#lkpd-count').textContent = `${placed.size} dari ${LKPD.length}`;
}
let poolOrder = shuffle(LKPD.map(r => r.k));
function tryPlace(cardK, dropEl){
  if (!dropEl || placed.has(dropEl.dataset.k)) return;
  if (cardK === dropEl.dataset.k){
    placed.add(cardK); selCard = null; sfx.ok(); $('#lkpd-hint-text').textContent = '';
    renderLkpd();
    if (placed.size === LKPD.length){ sfx.done(); robiSay('LKPD Temuanku lengkap! 🎉'); }
  } else {
    fails[cardK] = (fails[cardK] || 0) + 1; sfx.no();
    dropEl.classList.remove('no'); void dropEl.offsetWidth; dropEl.classList.add('no');
    const c = $(`.lcard[data-k="${cardK}"]`); if (c){ c.classList.remove('no'); void c.offsetWidth; c.classList.add('no'); }
    if (fails[cardK] >= 2) toast('💡 Kartu ini sudah 2 kali ditolak. Coba pakai petunjuk!');
  }
}
$('#lkpd').onclick = e => { const d = e.target.closest('.drop'); if (d && selCard) tryPlace(selCard, d); };
$('#lkpd-hint').onclick = () => {
  const k = selCard || poolOrder.find(x => !placed.has(x)); if (!k) return;
  const r = LKPD.find(x => x.k === k); const lvl = (fails['h' + k] = (fails['h' + k] || 0) + 1);
  $('#lkpd-hint-text').textContent = lvl === 1 ? `"${r.c.slice(0, 28)}…" termasuk kelompok ${r.grp}.` : `Barisnya diawali huruf "${r.n[0]}".`;
  sfx.tap();
};
let ldrag = null;
$('#pool').addEventListener('pointerdown', e => {
  const c = e.target.closest('.lcard'); if (!c) return;
  ldrag = {el:c, k:c.dataset.k, x:e.clientX, y:e.clientY, moved:false}; c.setPointerCapture(e.pointerId);
});
$('#pool').addEventListener('pointermove', e => {
  if (!ldrag) return;
  const dx = e.clientX - ldrag.x, dy = e.clientY - ldrag.y;
  if (Math.abs(dx) + Math.abs(dy) > 6){ ldrag.moved = true; ldrag.el.classList.add('drag'); }
  if (!ldrag.moved) return;
  ldrag.el.style.transform = `translate(${dx}px,${dy}px)`;
  $$('.drop').forEach(d => d.classList.remove('hover')); const d = dropAt(e.clientX, e.clientY); if (d) d.classList.add('hover');
});
$('#pool').addEventListener('pointerup', e => {
  if (!ldrag) return;
  const L = ldrag; ldrag = null; L.el.classList.remove('drag'); L.el.style.transform = '';
  $$('.drop').forEach(d => d.classList.remove('hover'));
  if (L.moved){ const d = dropAt(e.clientX, e.clientY); if (d) tryPlace(L.k, d); }
  else { selCard = selCard === L.k ? null : L.k; sfx.tap(); renderLkpd(); }
});
$('#pool').addEventListener('pointercancel', () => { if (ldrag){ ldrag.el.classList.remove('drag'); ldrag.el.style.transform = ''; ldrag = null; } });
function dropAt(x, y){ return $$('.drop').find(d => { const r = d.getBoundingClientRect(); return !d.classList.contains('filled') && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; }); }
renderLkpd();

/* =================== 14. SENAM TATA SURYA =================== */
const MOVES = [['🌍','Rotasi','Berputar pelan di tempat'],['☀️','Revolusi','Berjalan mengelilingi kursi'],['☄️','Komet','Rentangkan tangan seperti ekor komet'],['👀','Istirahat Mata','Lihat benda jauh selama 20 detik'],['💧','Minum Air','Minum dan duduk kembali']];
const MOVE_SEC = 60;
$('#moves').innerHTML = MOVES.map(([i,t,d]) => `<div class="move"><span class="mi">${i}</span><span class="mt">${t}</span><span class="md">${d}</span><span class="bar2"><i></i></span></div>`).join('');
let sLeft = MOVES.length * MOVE_SEC, sRun = null;
function senamShow(){
  $('#senam-time').textContent = String(Math.floor(sLeft/60)).padStart(2,'0') + ':' + String(sLeft%60).padStart(2,'0');
  const used = MOVES.length * MOVE_SEC - sLeft, cur = Math.min(MOVES.length - 1, Math.floor(used / MOVE_SEC));
  $$('.move').forEach((m,k) => {
    m.classList.toggle('on', sRun !== null && k === cur && sLeft > 0);
    m.classList.toggle('done', k < cur || sLeft === 0);
    $('i', m).style.width = (k < cur || sLeft === 0 ? 100 : k === cur ? (used % MOVE_SEC) / MOVE_SEC * 100 : 0) + '%';
  });
}
$('#senam-start').onclick = () => {
  if (sRun){ clearInterval(sRun); sRun = null; $('#senam-start').textContent = '▶ Lanjut'; senamShow(); return; }
  if (sLeft <= 0) sLeft = MOVES.length * MOVE_SEC;
  $('#senam-start').textContent = '⏸ Jeda';
  sRun = setInterval(() => {
    sLeft--; if ((MOVES.length * MOVE_SEC - sLeft) % MOVE_SEC === 0 && sLeft > 0){ sfx.star(); robiSay('Gerakan berikutnya: ' + MOVES[Math.floor((MOVES.length * MOVE_SEC - sLeft) / MOVE_SEC)][1] + '!'); }
    if (sLeft <= 0){ clearInterval(sRun); sRun = null; sfx.done(); $('#senam-start').textContent = '▶ Mulai'; robiSay('Segar lagi? Ayo lanjut belajar!'); }
    senamShow();
  }, 1000);
  senamShow();
};
$('#senam-reset').onclick = () => { clearInterval(sRun); sRun = null; sLeft = MOVES.length * MOVE_SEC; $('#senam-start').textContent = '▶ Mulai'; senamShow(); };
senamShow();

/* =================== 15–16. CONTOH SOAL (bedah soal) =================== */
const kw = t => t.replace(/\[([^\]]+)\]/g, '<span class="kw">$1</span>');
function bedah(el, steps, onDone){
  let open = 0;
  el.innerHTML = steps.map((s,k) => `<div class="bstep" data-k="${k}"><div class="bh"><span class="bn">${k+1}</span>${s.t}<span class="bwho">${s.who}</span></div><p class="bq">${s.q}</p>${k === 0 ? '<button class="ghost small bbtn">Buka langkah ▸</button>' : ''}<div class="bb" hidden>${s.a}</div></div>`).join('');
  el.addEventListener('click', e => {
    const b = e.target.closest('.bbtn'); if (!b) return;
    const st = b.closest('.bstep'); b.remove(); $('.bb', st).hidden = false; st.classList.add('open'); open++; sfx.ok();
    if (steps[open - 1].on) steps[open - 1].on();
    const nx = $$('.bstep', el)[open];
    if (nx) nx.insertAdjacentHTML('beforeend', '<button class="ghost small bbtn">Buka langkah ▸</button>');
    else if (onDone) onDone();
  });
}
const EX1 = [
  ['X','Terbentuk dari [sisa-sisa pembentuk tata surya], ukurannya [lebih kecil daripada planet], dan banyak ditemukan [di antara Mars dan Jupiter].','Asteroid'],
  ['Y','Tersusun dari [es dan debu] serta [tampak berekor] saat [mendekati Matahari].','Komet'],
  ['Z','Partikel batuan yang [terbakar saat memasuki atmosfer] Bumi dan membentuk [garis cahaya terang].','Meteor']
];
$('#ex1-data').innerHTML = `<div class="drow head"><div>Benda</div><div>Data pengamatan</div><div>Jawaban</div></div>` + EX1.map(([k,t]) => `<div class="drow"><div class="dk">${k}</div><div>${kw(esc(t))}</div><div class="da" data-ans="${k}">?</div></div>`).join('');
$('#ex1-data').addEventListener('click', e => { const k = e.target.closest('.kw'); if (k){ k.classList.toggle('on'); sfx.tap(); } });
bedah($('#ex1-steps'), [
  {t:'Baca dan tandai kata kunci', who:'Guru memodelkan', q:'"Kata mana yang paling penting di setiap baris?" Klik kata di tabel untuk menandainya.',
   a:'Kata kunci: <b>sisa pembentuk tata surya, lebih kecil dari planet, di antara Mars dan Jupiter</b> · <b>es dan debu, berekor</b> · <b>terbakar di atmosfer, garis cahaya terang</b>.',
   on:() => $$('#ex1-data .kw').forEach(k => k.classList.add('on'))},
  {t:'Hubungkan dengan ciri', who:'Guru + siswa', q:'"Ciri-ciri ini cocok dengan anggota tata surya yang mana?"',
   a:'Sisa pembentuk tata surya + di antara Mars dan Jupiter → ciri <b>asteroid</b>. Es dan debu + berekor → ciri <b>komet</b>. Terbakar di atmosfer + garis cahaya → yang terjadi pada <b>meteoroid</b> saat masuk atmosfer.'},
  {t:'Jawab', who:'Siswa', q:'"Siapa yang bisa menuliskan jawaban X, Y, dan Z di chat?"',
   a:'<b>X = asteroid, Y = komet, Z = meteor.</b>',
   on:() => EX1.forEach(([k,,a]) => { $(`[data-ans="${k}"]`).textContent = a; })},
  {t:'Cek jebakan', who:'Siswa', q:'"Z terbakar di atmosfer. Saat masih di luar angkasa, namanya apa? Kalau sampai di permukaan Bumi?"',
   a:'Saat masih di luar angkasa disebut <b>meteoroid</b>; jika sampai di permukaan Bumi disebut <b>meteorit</b>. Jawabannya <b>meteor</b> karena datanya menyebut "terbakar saat memasuki atmosfer". Hati-hati: Y juga kecil seperti asteroid, pembedanya <b>es, debu, dan ekor</b>.'}
], () => { sfx.done(); robiSay('Soal berhasil dibedah!'); });

const EX2 = [
  ['a','Nelayan perlu mengetahui [pergerakan awan] sebelum melaut.','Satelit cuaca'],
  ['b','Sekolah di pulau itu membutuhkan [internet] untuk belajar.','Satelit komunikasi'],
  ['c','Kurir paket [tidak dapat menemukan alamat] rumah.','Satelit navigasi']
];
$('#ex2-data').innerHTML = `<div class="drow head"><div>Kasus</div><div>Masalah di pulau</div><div>Jawaban</div></div>` + EX2.map(([k,t]) => `<div class="drow"><div class="dk">${k}</div><div>${kw(esc(t))}</div><div class="da" data-ans2="${k}">?</div></div>`).join('');
$('#ex2-data').addEventListener('click', e => { const k = e.target.closest('.kw'); if (k){ k.classList.toggle('on'); sfx.tap(); } });
function orbitHTML(n){ return `<div class="earth">${SVG.earth('100%')}</div><div class="ring">${Array.from({length:n}, () => `<span class="s">${SVG.satellite(40)}</span>`).join('')}</div>`; }
$('#orbit-ex').innerHTML = orbitHTML(4);
$('#orbit-ex').classList.add('orbit');
let exOff = false;
$('#off-btn').onclick = () => {
  const sec = $('[data-id="contoh2"]');
  if (!exOff){ exOff = true; sfx.off(); $('#orbit-ex').classList.add('off'); $$('#orbit-ex .s').forEach(s => s.classList.add('dead')); sec.classList.add('dim');
    $('#off-btn').textContent = 'Nyalakan kembali 🛰️'; robiSay('Gawat! Pulau ini kehilangan satelit!'); }
  else { exOff = false; sfx.done(); $('#orbit-ex').classList.remove('off'); $$('#orbit-ex .s').forEach(s => s.classList.remove('dead')); sec.classList.remove('dim');
    $('#off-btn').textContent = 'Matikan Satelit!'; robiSay('Satelit menyala, pulau terhubung lagi!'); }
};
bedah($('#ex2-steps'), [
  {t:'Baca dan tandai kata kunci', who:'Guru memodelkan', q:'"Apa kebutuhan utama di setiap kasus?" Klik kata di tabel.',
   a:'Kata kunci: <b>pergerakan awan</b> · <b>internet</b> · <b>menemukan alamat</b>.', on:() => $$('#ex2-data .kw').forEach(k => k.classList.add('on'))},
  {t:'Hubungkan dengan manfaat', who:'Guru + siswa', q:'"Satelit mana yang manfaatnya cocok dengan kebutuhan itu?"',
   a:'Pergerakan awan → gambaran cuaca. Internet → telekomunikasi (telepon, internet, siaran TV). Menemukan alamat → peta digital.'},
  {t:'Jawab', who:'Siswa', q:'"Tulis jawaban a, b, dan c di chat beserta manfaatnya!"',
   a:'(a) <b>Satelit cuaca</b>: memberi gambaran cuaca agar nelayan aman melaut. (b) <b>Satelit komunikasi</b>: menyediakan jaringan internet. (c) <b>Satelit navigasi</b>: peta digital untuk menemukan alamat.',
   on:() => EX2.forEach(([k,,a]) => { $(`[data-ans2="${k}"]`).textContent = a; })},
  {t:'Cek jebakan', who:'Siswa', q:'"Kurir juga memakai HP untuk menelepon. Jadi apakah jawabannya satelit komunikasi?"',
   a:'Bukan. Kebutuhan kurir adalah <b>menemukan alamat</b> lewat peta digital, jadi yang paling berperan adalah <b>satelit navigasi</b>. Fokus pada kata kunci kebutuhannya!'}
], () => { sfx.done(); robiSay('Hebat! Ayo nyalakan kembali satelitnya!'); });

/* =================== 17. LEMBAR KERJA 3 LEVEL =================== */
const RIDDLES = [
  {c:['Aku sebuah planet.','Aku tersusun dari gas hidrogen dan helium.','Aku dikelilingi banyak cincin tipis dari batuan dan es.'], o:['Jupiter','Saturnus','Uranus','Mars'], a:1},
  {c:['Orang menyebutku "bintang berekor", padahal aku bukan bintang.','Aku tersusun dari es dan debu.','Aku tampak berekor saat mendekati Matahari.'], o:['Meteor','Komet','Asteroid','Bulan'], a:1},
  {c:['Aku tidak memancarkan cahaya sendiri.','Aku mengelilingi planet, bukan langsung Matahari.','Bumi hanya punya satu sepertiku.'], o:['Mars','Satelit alami (Bulan)','Asteroid','Satelit buatan'], a:1},
  {c:['Aku termasuk planet dalam.','Suhuku lebih panas daripada Merkurius.','Penyebabnya lapisan karbondioksida yang tebal.'], o:['Bumi','Merkurius','Venus','Mars'], a:2}
];
const JODOH_SAT = [['kom','📡','Komunikasi'],['nav','🧭','Navigasi'],['cuaca','🌧️','Cuaca']];
const JODOH_PPL = [
  {ic:'🛵', who:'Pengemudi ojek online', need:'Mencari rute ke rumah penumpang', a:'nav'},
  {ic:'🎣', who:'Nelayan', need:'Mengetahui pergerakan awan sebelum melaut', a:'cuaca'},
  {ic:'📺', who:'Keluarga Dina', need:'Menonton siaran pertandingan dari negara lain', a:'kom'},
  {ic:'📦', who:'Pengantar barang', need:'Menemukan alamat pembeli dengan peta digital', a:'nav'},
  {ic:'👩‍🏫', who:'Bu Guru', need:'Mengajar lewat internet dan video call', a:'kom'},
  {ic:'🌦️', who:'Petugas prakiraan cuaca', need:'Membuat gambaran cuaca untuk besok', a:'cuaca'}
];
const HOTS = [
  {q:'Rudi berkata, "Bulan dan satelit cuaca itu sama saja." Setujukah kamu? Jelaskan persamaan dan perbedaannya!',
   h:['Apa yang dikelilingi oleh keduanya?','Siapa yang membuat masing-masing?','Apa manfaat satelit cuaca bagi manusia?'],
   a:'<b>Tidak setuju.</b> Persamaannya: keduanya mengorbit Bumi. Perbedaannya: Bulan adalah <b>satelit alami</b> yang terbentuk secara alami dan memantulkan cahaya Matahari, sedangkan satelit cuaca adalah <b>satelit buatan</b> yang dibuat dan diluncurkan manusia untuk memberi gambaran cuaca, misalnya pergerakan awan.'},
  {q:'Merkurius adalah planet yang paling dekat dengan Matahari, tetapi Venus lebih panas. Jelaskan mengapa!',
   h:['Apa yang menyelimuti Venus?','Bayangkan memakai selimut tebal di siang hari.','Lapisan itu menahan panas agar tidak keluar.'],
   a:'Venus diselimuti <b>lapisan karbondioksida yang tebal</b>. Lapisan ini menahan panas Matahari seperti selimut, sehingga suhu Venus lebih tinggi daripada Merkurius, walaupun Merkurius lebih dekat dengan Matahari.'}
];
let lv = 0, selSat = null;
const jMatched = new Set(), rDone = {}, rClues = RIDDLES.map(() => 1), ragu = new Set(), hHint = HOTS.map(() => 0);
const raguBtn = id => `<button class="ragu ${ragu.has(id) ? 'on' : ''}" data-ragu="${id}">🤔 ${ragu.has(id) ? 'Ditandai ragu' : 'Tandai ragu'}</button>`;
function renderLevel(){
  $('#lv-tabs').innerHTML = ['Level 1 · Dasar','Level 2 · Menengah','Level 3 · Tantangan (HOTS)'].map((t,k) => `<button class="tab ${k === lv ? 'on' : ''}" data-lv="${k}">${t}</button>`).join('');
  const body = $('#lv-body');
  if (lv === 0){
    body.innerHTML = `<p class="lead">Tebak Siapa Aku? Buka petunjuk satu per satu, lalu pilih jawabanmu.</p><div class="lv-wrap">` + RIDDLES.map((r,k) => `<div class="riddle" data-r="${k}">
      <div><h3>Siapa Aku? #${k+1}</h3><ol class="clues">${r.c.map((c,j) => `<li class="${j < rClues[k] ? '' : 'hide'}">${j < rClues[k] ? esc(c) : '?'}</li>`).join('')}</ol>
      <div class="rtools">${rClues[k] < 3 ? '<button class="ghost small" data-clue>Petunjuk berikutnya</button>' : ''}${raguBtn('r' + k)}</div></div>
      <div class="ropts">${r.o.map((o,j) => `<button class="ropt ${rDone[k] === j ? 'right' : ''}" data-o="${j}">${esc(o)}</button>`).join('')}</div></div>`).join('') + '</div>';
  } else if (lv === 1){
    body.innerHTML = `<p class="lead">Pilih satelit di kiri, lalu klik orang yang membutuhkannya. Satu satelit bisa dipakai lebih dari sekali.</p>
      <div class="jgrid"><div class="sat-list">${JODOH_SAT.map(([k,ic,n]) => `<button class="sat ${selSat === k ? 'sel' : ''}" data-s="${k}"><span>${ic}</span>Satelit ${n}</button>`).join('')}</div>
      <div class="people6">${JODOH_PPL.map((p,k) => { const ok = jMatched.has(k), s = JODOH_SAT.find(x => x[0] === p.a);
        return `<button class="person ${ok ? 'ok' : ''}" data-p="${k}"><span class="who"><span>${p.ic}</span>${p.who}</span><span class="need">${esc(p.need)}</span><span class="slot">${ok ? s[1] + ' Satelit ' + s[2] + ' ✓' : 'Satelit apa?'}</span></button>`; }).join('')}</div></div>
      <div class="rtools">${raguBtn('jodoh')}</div>`;
  } else {
    body.innerHTML = `<p class="lead">Tulis jawabanmu di buku, lalu bagikan di diskusi kelas.</p><div class="lv-wrap">` + HOTS.map((h,k) => `<div class="hots" data-h="${k}"><p class="qtext">${k+1}. ${esc(h.q)}</p>
      ${hHint[k] ? `<p class="hint-text"><b>${'💡'.repeat(hHint[k])}</b> ${esc(h.h[hHint[k]-1])}</p>` : ''}
      <div class="rtools">${hHint[k] < 3 ? `<button class="ghost small" data-hint>💡 Petunjuk ${hHint[k]+1}</button>` : ''}${raguBtn('h' + k)}<button class="ghost small" data-ex>Contoh jawaban (untuk diskusi)</button></div>
      <p class="answer" hidden>${h.a}</p></div>`).join('') + '</div>';
  }
}
$('#lv-tabs').onclick = e => { const t = e.target.closest('[data-lv]'); if (t){ lv = +t.dataset.lv; sfx.tap(); renderLevel(); } };
$('#lv-body').onclick = e => {
  const rg = e.target.closest('[data-ragu]');
  if (rg){ const id = rg.dataset.ragu; ragu.has(id) ? ragu.delete(id) : ragu.add(id); sfx.tap(); renderLevel(); return; }
  if (lv === 0){
    const r = e.target.closest('.riddle'); if (!r) return; const k = +r.dataset.r;
    if (e.target.closest('[data-clue]')){ rClues[k] = Math.min(3, rClues[k] + 1); sfx.tap(); renderLevel(); return; }
    const o = e.target.closest('.ropt'); if (!o || rDone[k] !== undefined) return;
    if (+o.dataset.o === RIDDLES[k].a){ rDone[k] = RIDDLES[k].a; rClues[k] = 3; sfx.ok(); renderLevel(); }
    else { sfx.no(); o.classList.remove('wrong'); void o.offsetWidth; o.classList.add('wrong'); }
  } else if (lv === 1){
    const s = e.target.closest('.sat'); if (s){ selSat = s.dataset.s; sfx.tap(); renderLevel(); return; }
    const p = e.target.closest('.person'); if (!p) return; const k = +p.dataset.p;
    if (jMatched.has(k)) return;
    if (!selSat){ toast('Pilih satelitnya dulu di sebelah kiri 👈'); return; }
    if (selSat === JODOH_PPL[k].a){ jMatched.add(k); sfx.ok(); renderLevel(); if (jMatched.size === JODOH_PPL.length){ sfx.done(); robiSay('Level 2 selesai! Coba Level 3?'); } }
    else { sfx.no(); p.classList.remove('no'); void p.offsetWidth; p.classList.add('no'); }
  } else {
    const h = e.target.closest('.hots'); if (!h) return; const k = +h.dataset.h;
    if (e.target.closest('[data-hint]')){ hHint[k] = Math.min(3, hHint[k] + 1); sfx.tap(); renderLevel(); return; }
    if (e.target.closest('[data-ex]')){ const a = $('.answer', h); a.hidden = !a.hidden; sfx.ok(); }
  }
};
renderLevel();
let latLeft = 600, latRun = null;
const latShow = () => { $('#lat-time').textContent = String(Math.floor(latLeft/60)).padStart(2,'0') + ':' + String(latLeft%60).padStart(2,'0'); };
$('#lat-start').onclick = () => {
  if (latRun){ clearInterval(latRun); latRun = null; $('#lat-start').textContent = '▶ Lanjut'; return; }
  $('#lat-start').textContent = '⏸ Jeda';
  latRun = setInterval(() => { latLeft--; latShow();
    if (latLeft <= 0){ clearInterval(latRun); latRun = null; sfx.done(); $('#lat-start').textContent = '▶ Mulai'; robiSay('Waktu habis! Ayo masuk ruang diskusi.'); } }, 1000);
};
$('#lat-reset').onclick = () => { clearInterval(latRun); latRun = null; latLeft = 600; latShow(); $('#lat-start').textContent = '▶ Mulai'; };
latShow();

/* =================== 18. RUANG DISKUSI BERPASANGAN =================== */
function makePairs(shuf){
  let idx = S.hadir.size ? [...S.hadir].sort((x,y) => x - y) : S.names.map((_,k) => k);
  if (shuf) idx = shuffle(idx);
  const groups = []; for (let k = 0; k < idx.length; k += 2) groups.push(idx.slice(k, k + 2));
  if (groups.length > 1 && groups[groups.length - 1].length === 1) groups[groups.length - 2].push(groups.pop()[0]);
  $('#pairs').innerHTML = groups.map((g,k) => `<div class="pair"><h4>Ruang ${k+1}${g.length === 3 ? ' (trio)' : ''}</h4><ul>${g.map(i => `<li>${esc(S.names[i])}</li>`).join('')}</ul></div>`).join('');
}
$('#pairs-shuffle').onclick = () => { makePairs(true); sfx.tap(); };
onEnter.breakout = () => { if (!$('#pairs').innerHTML) makePairs(false); };
$('#bo-q').innerHTML = HOTS.map((q,k) => `<div><b>Soal Level 3 nomor ${k+1}:</b> ${esc(q.q)}</div>`).join('');
let boLeft = 420, boRun = null;
const boShow = () => { $('#bo-time').textContent = String(Math.floor(boLeft/60)).padStart(2,'0') + ':' + String(boLeft%60).padStart(2,'0'); };
$('#bo-start').onclick = () => {
  if (boRun){ clearInterval(boRun); boRun = null; $('#bo-start').textContent = '▶ Lanjut'; return; }
  $('#bo-start').textContent = '⏸ Jeda';
  boRun = setInterval(() => { boLeft--; boShow(); if (boLeft <= 0){ clearInterval(boRun); boRun = null; sfx.done(); $('#bo-start').textContent = '▶ Mulai'; robiSay('Waktu habis! Kembali ke ruang utama.'); } }, 1000);
};
$('#bo-reset').onclick = () => { clearInterval(boRun); boRun = null; boLeft = 420; boShow(); $('#bo-start').textContent = '▶ Mulai'; };
boShow();

/* =================== 19. POST TEST (ZEP QUIZ + pembahasan) =================== */
const PT = [
  {tag:'TP 1 · Dasar', q:'Planet yang berukuran relatif kecil dan tersusun dari batuan disebut …', o:['planet luar','planet dalam','planet gas raksasa','planet minor'], a:1,
   why:'Merkurius, Venus, Bumi, dan Mars adalah planet dalam: ukurannya relatif kecil dan tersusun dari batuan. Planet minor adalah sebutan untuk asteroid.'},
  {tag:'TP 1 · Menengah', q:'Benda langit dari es dan debu yang tampak berekor saat mendekati Matahari karena terkena radiasi Matahari adalah …', o:['meteor','asteroid','komet','meteorit'], a:2,
   why:'Komet tersusun dari es dan debu. Saat mendekati Matahari, es, debu, dan gasnya terlontar akibat radiasi Matahari sehingga tampak berekor.'},
  {tag:'TP 1 · HOTS', q:'Benda P terbentuk dari sisa-sisa pembentuk tata surya, ukurannya lebih kecil dari planet, dan banyak ditemukan di antara Mars dan Jupiter. Benda P adalah …', o:['meteoroid','komet','satelit alami','asteroid'], a:3,
   why:'Kata kuncinya "sisa pembentuk tata surya" dan "di antara Mars dan Jupiter": ciri asteroid yang membentuk sabuk asteroid.'},
  {tag:'TP 2 · Menengah', q:'Seorang kurir menemukan alamat pelanggan dengan aplikasi peta digital di ponselnya. Satelit yang paling berperan adalah satelit …', o:['komunikasi','navigasi','cuaca','alami'], a:1,
   why:'Satelit navigasi memungkinkan kita mengakses peta digital secara tepat dan presisi, sehingga membantu pengantar barang.'},
  {tag:'TP 2 · HOTS', q:'Pak Darto, seorang nelayan, selalu memeriksa pergerakan awan sebelum melaut. Jika satelit cuaca rusak, dampak yang paling mungkin dialaminya adalah …', o:['tidak bisa menonton siaran TV','tidak mengetahui gambaran cuaca sehingga berisiko terjebak badai','tidak bisa menemukan alamat','tidak bisa menelepon keluarga'], a:1,
   why:'Satelit cuaca memberi gambaran cuaca, misalnya pergerakan awan. Tanpa satelit ini, nelayan sulit mengetahui datangnya badai. Pilihan lain adalah manfaat satelit komunikasi dan navigasi.'}
];
const ZKEY = 'misi-mini-astronaut-zep';
function zepSet(v){
  const go = $('#zep-go'), ok = /^https?:\/\//.test(v);
  go.href = ok ? v : '#'; go.classList.toggle('off', !ok);
  $('#zep-note').textContent = ok ? 'Bagikan tautan ini juga di kolom chat Teams.' : 'Tempel tautan ZEP QUIZ di kotak sebelah kanan terlebih dahulu.';
}
let zepSaved = ''; try { zepSaved = localStorage.getItem(ZKEY) || ''; } catch(e){}
$('#zep-link').value = zepSaved; zepSet(zepSaved);
$('#zep-link').addEventListener('input', e => { const v = e.target.value.trim(); zepSet(v); try { localStorage.setItem(ZKEY, v); } catch(err){} });
$('#zep-copy').onclick = () => { const v = $('#zep-link').value.trim(); if (!v) return toast('Tautan masih kosong');
  try { navigator.clipboard.writeText(v).then(() => toast('Tautan disalin! Tempel di chat Teams.')).catch(() => toast('Salin manual dari kotak tautan')); } catch(e){ toast('Salin manual dari kotak tautan'); } };
let ptI = 0; const ptOpen = new Set();
function renderPT(){
  $('#pt-tabs').innerHTML = PT.map((_,k) => `<button class="tab ${k === ptI ? 'on' : ''}" data-q="${k}">Soal ${k+1}</button>`).join('') + `<button class="tab ${ptI === PT.length ? 'on' : ''}" data-q="${PT.length}">🔓 Cek Kuis Pemanasan</button>`;
  const box = $('#pt');
  if (ptI === PT.length){
    box.innerHTML = `<div class="pt-end"><p class="qtext">Siapa yang tadi ragu, sekarang sudah yakin?</p><div class="compare">${WARM.map((w,k) => warmCard(w,k,true)).join('')}</div></div>`;
    robiSay('Lihat, kalian berkembang dalam satu pelajaran!'); return;
  }
  const it = PT[ptI], open = ptOpen.has(ptI);
  box.innerHTML = `<div><span class="level ${it.tag.includes('HOTS') ? 'lv-tantangan' : it.tag.includes('Dasar') ? 'lv-dasar' : 'lv-menengah'}">${it.tag}</span>
      <p class="qtext">${esc(it.q)}</p>
      <div class="ptopts">${it.o.map((o,j) => `<div class="ptopt ${open && j === it.a ? 'right' : ''}"><b>${'ABCD'[j]}</b>${esc(o)}</div>`).join('')}</div></div>
    <div class="side">
      <p class="note">Tanyakan dulu: "Siapa yang menjawab berbeda? Apa alasanmu?"</p>
      ${open ? `<p class="why">✓ Jawaban: ${'ABCD'[it.a]}. ${esc(it.why)}</p><button class="primary" id="pt-next">${ptI === PT.length - 1 ? 'Cek kuis pemanasan 🔓' : 'Soal berikutnya →'}</button>` : '<button class="primary" id="pt-open">Buka jawaban 🔍</button>'}
    </div>`;
  const o = $('#pt-open'); if (o) o.onclick = () => { ptOpen.add(ptI); sfx.star(); renderPT(); };
  const n = $('#pt-next'); if (n) n.onclick = () => { ptI++; sfx.tap(); renderPT(); if (ptI === PT.length) sfx.done(); };
}
$('#pt-tabs').onclick = e => { const t = e.target.closest('[data-q]'); if (t){ ptI = +t.dataset.q; sfx.tap(); renderPT(); } };
renderPT();

/* =================== 19. RANGKUMAN & MITOS =================== */
const RK = [
  {sec:1, q:'Siapa yang bisa menyebutkan ciri utama Matahari?', k:'matahari', n:'Matahari', t:'<b>Bintang</b>: gas panas yang memancarkan cahaya sendiri. <b>Pusat tata surya</b>; gravitasinya menjaga planet tetap di orbit.'},
  {sec:1, q:'Apa ciri utama planet?', k:'planet', n:'Planet', t:'Ada <b>8 planet</b> yang mengelilingi Matahari pada orbitnya masing-masing. <b>Tidak memancarkan cahaya sendiri</b>.'},
  {sec:1, q:'Apa yang membedakan satelit alami dengan planet?', k:'satelit', n:'Satelit Alami', t:'<b>Mengelilingi planet</b>, bukan langsung Matahari. <b>Memantulkan cahaya Matahari</b>. Contoh: Bulan, satelit Bumi.'},
  {sec:1, q:'Asteroid terbentuk dari apa, dan di mana banyak ditemukan?', k:'asteroid', n:'Asteroid', t:'Terbentuk dari <b>sisa pembentuk tata surya</b>. Lebih kecil dari planet (<b>planet minor</b>). Sebagian besar di <b>sabuk asteroid</b> antara Mars dan Jupiter.'},
  {sec:1, q:'Mengapa komet tampak berekor?', k:'komet', n:'Komet', t:'Tersusun dari <b>es dan debu</b>, mengorbit Matahari dari jarak jauh. <b>Tampak berekor</b> saat mendekati Matahari karena es, debu, dan gasnya terlontar akibat radiasi Matahari.'},
  {sec:1, q:'Apa beda meteoroid, meteor, dan meteorit?', k:'meteoroid', n:'Meteoroid → Meteor → Meteorit', t:'<b>Meteoroid</b>: partikel batuan/debu di luar angkasa. <b>Meteor</b>: terbakar di atmosfer ("bintang jatuh"). <b>Meteorit</b>: sisa yang mendarat di Bumi.'},
  {sec:2, q:'Apa perbedaan planet dalam dan planet luar?'},
  {sec:3, q:'Apa itu satelit buatan, dan apa saja jenisnya menurut fungsinya?'}
];
const RK_SEC = {1:'1. Anggota Tata Surya dan Ciri Utamanya', 2:'2. Perbedaan Planet Dalam dan Planet Luar', 3:'3. Satelit Buatan dan Manfaatnya'};
let rkN = 0;
function rkItem(r){
  if (r.sec === 1) return `<div class="rk"><div class="rh">${CAT[r.k].svg()}${r.n}</div><p>${r.t}</p></div>`;
  if (r.sec === 2) return `<div class="rk-table">
      <div class="lb"></div><div class="th in">Planet Dalam</div><div class="th out">Planet Luar</div>
      <div class="lb">Anggota</div><div>Merkurius, Venus, Bumi, Mars</div><div>Jupiter, Saturnus, Uranus, Neptunus</div>
      <div class="lb">Letak</div><div>Lebih dekat ke Matahari, sebelum sabuk asteroid</div><div>Lebih jauh dari Matahari, setelah sabuk asteroid</div>
      <div class="lb">Ukuran</div><div>Relatif kecil</div><div>Relatif besar</div>
      <div class="lb">Tersusun dari</div><div>Batuan</div><div>Gas</div>
      <div class="lb">Sebutan lain</div><div><b>Planet bebatuan</b></div><div><b>Planet gas raksasa</b></div></div>`;
  return `<div class="rk-sat"><div class="rk"><div class="rh">🛰️ Satelit Buatan</div><p>Benda <b>buatan manusia</b> yang diluncurkan dengan roket untuk <b>mengorbit Bumi</b>. Yang pertama: <b>Sputnik 1</b> (1957).</p></div>
    <div class="rk"><div class="rh">📡 Komunikasi</div><p>Siaran TV dari banyak negara, telepon, dan internet.</p></div>
    <div class="rk"><div class="rh">🧭 Navigasi</div><p>Peta digital yang tepat dan presisi; membantu pengantar barang dan ojek online.</p></div>
    <div class="rk"><div class="rh">🌧️ Cuaca</div><p>Gambaran cuaca di Bumi, misalnya pergerakan awan.</p></div></div>`;
}
function renderRK(){
  const shown = RK.slice(0, rkN); let html = '';
  [1,2,3].forEach(sec => {
    const items = shown.filter(r => r.sec === sec); if (!items.length) return;
    html += `<div class="rk-sec" data-sec="${sec}"><h3>${RK_SEC[sec]}</h3>${sec === 1 ? `<div class="rk-grid">${items.map(rkItem).join('')}</div>` : items.map(rkItem).join('')}</div>`;
  });
  $('#rk').innerHTML = html;
  const nx = RK[rkN];
  $('#rk-q').innerHTML = nx ? `<small>Tanyakan dulu (${rkN+1}/${RK.length}):</small>${esc(nx.q)}` : '<small>Rangkuman lengkap!</small>Lanjut ke Benar atau Mitos di bawah.';
  $('#rk-next').hidden = !nx;
}
$('#rk-next').onclick = () => {
  if (rkN >= RK.length) return; rkN++; sfx.star(); renderRK();
  const secs = $$('#rk .rk-sec'); const last = secs[secs.length - 1];
  const target = RK[rkN-1].sec === 1 ? $$('.rk', last).pop() : last;
  if (target) setTimeout(() => target.scrollIntoView({behavior:'smooth', block:'nearest'}), 50);
  if (rkN === RK.length){ sfx.done(); robiSay('Rangkuman lengkap! Sekarang cek mitos atau fakta.'); }
};
$('#rk-reset').onclick = () => { rkN = 0; renderRK(); };
renderRK();
const MYTH = [
  {t:'"Bintang jatuh" adalah bintang.', a:false, why:'Mitos! "Bintang jatuh" adalah meteor, yaitu meteoroid yang terbakar di atmosfer Bumi.'},
  {t:'Merkurius paling panas karena paling dekat dengan Matahari.', a:false, why:'Mitos! Venus lebih panas karena lapisan karbondioksida yang tebal.'},
  {t:'Satelit buatan dibuat dan diluncurkan oleh manusia.', a:true, why:'Benar! Satelit buatan pertama adalah Sputnik 1 (1957).'}
];
$('#myths').innerHTML = MYTH.map((m,k) => `<div class="myth" data-k="${k}"><p>${esc(m.t)}</p><div class="mb"><button data-v="1">✓ Benar</button><button data-v="0">✗ Mitos</button></div></div>`).join('');
$('#myths').onclick = e => {
  const b = e.target.closest('[data-v]'); if (!b) return;
  const row = b.closest('.myth'), m = MYTH[+row.dataset.k]; if (row.querySelector('.why')) return;
  const ok = (b.dataset.v === '1') === m.a; ok ? sfx.ok() : sfx.no();
  row.classList.add(ok ? 'ok' : 'no');
  row.insertAdjacentHTML('beforeend', `<p class="why">${esc(m.why)}</p>`);
};

/* =================== 21. LENCANA =================== */
onEnter.lencana = () => {
  $('#crew-badges').innerHTML = S.names.map(n => `<div>${esc(n.split(' ')[0])} ${badgeStr(n)}</div>`).join('');
  const box = $('#confetti'); box.innerHTML = '';
  const cols = ['#FFC93C','#3DD6C6','#FF7EB6','#4CD787','#B9A6FF','#FF9F5A'];
  for (let k = 0; k < 70; k++){
    const i = document.createElement('i');
    i.style.left = Math.random()*100 + '%'; i.style.background = cols[k % cols.length];
    i.style.animationDuration = (2.5 + Math.random()*2.5) + 's'; i.style.animationDelay = Math.random() + 's';
    box.appendChild(i);
  }
  sfx.done();
};
onEnter.babak1 = () => sfx.whoosh();

/* ---------- keyboard ---------- */
document.addEventListener('keydown', e => {
  const t = e.target;
  if (t.isContentEditable || (t.tagName === 'INPUT' && t.type !== 'range') || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (k === 'arrowright' || k === 'pagedown'){ e.preventDefault(); go(S.i + 1); }
  else if (k === 'arrowleft' || k === 'pageup'){ e.preventDefault(); go(S.i - 1); }
  else if (k === 'g') toggleGuru();
  else if (k === 'p') pick();
  else if (k === 'b') toggleUsaha();
  else if (k === 'm') $('#btn-mute').click();
  else if (k === 'f') $('#btn-full').click();
  else if (k === 'escape'){ $('#pick-modal').hidden = true; $('#usaha').hidden = true; $('#btn-usaha').classList.remove('on'); }
});

/* ---------- mulai ---------- */
const startAt = parseInt((location.hash.match(/layar-(\d+)/) || [])[1], 10);
screens[0].classList.add('active');
go(startAt ? startAt - 1 : 0, true);
}
