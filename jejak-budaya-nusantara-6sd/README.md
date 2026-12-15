# Jejak Budaya Nusantara

Media pembelajaran interaktif **IPAS Kelas 6 · Bab 4 · Sub Bab A: Jejak Budaya yang Sarat akan Nilai Luhur**.

## Isi folder

```
index.html            ← website guru (17 halaman: Pembuka, Inti, Penutup)
style.css             ← tampilan
script.js             ← interaksi + PENGATURAN (daftar siswa, Wayground)
assets/               ← gambar budaya
vendor/qrcode.js      ← pembuat kode QR (MIT, Kazuhiko Arase)
siswa/contoh-soal.html  ← web siswa: Contoh Soal Terbimbing (kirim ke WhatsApp guru)
siswa/latihan.html      ← web siswa: Latihan Mandiri (kirim ke WhatsApp guru)
```

## Cara deploy ke GitHub Pages

1. Buat repository baru di GitHub, misalnya `jejak-budaya`, dengan visibilitas **Public**.
2. Klik **Add file → Upload files**, lalu seret **semua isi folder ini** (termasuk folder `assets`, `siswa`, dan `vendor`). Klik **Commit changes**.
3. Buka **Settings → Pages**. Di bagian **Source**, pilih **Deploy from a branch**, pilih branch **main** dan folder **/ (root)**, lalu **Save**.
4. Tunggu 1–2 menit. Alamat website akan muncul di halaman itu, misalnya
   `https://namaanda.github.io/jejak-budaya/`

Web siswa otomatis ada di:
- `https://namaanda.github.io/jejak-budaya/siswa/contoh-soal.html`
- `https://namaanda.github.io/jejak-budaya/siswa/latihan.html`

Kode QR di halaman Contoh Soal dan Latihan otomatis mengarah ke alamat ini.

## Yang perlu dilengkapi

**Kode/link Wayground** — buka `script.js`, cari bagian `wayground` di paling atas:

```js
wayground: {
  link: 'https://wayground.com/join?gc=123456',
  kode: '123456'
}
```

**Logo Wayground** — simpan file logo sebagai `assets/wayground-logo.png`. Jika file belum ada, halaman Post Test menampilkan kotak kosong bertuliskan "Logo Wayground".

**Daftar siswa** — ubah di `script.js` bagian `siswa`. Tambahkan ` (P)` di belakang nama siswa perempuan agar ikonnya berjilbab.

**Nomor WhatsApp guru** — ada di `siswa/contoh-soal.html` dan `siswa/latihan.html`, cari baris `const WA = '6289630639863';`.

## Cara memakai di kelas

- Pindah halaman: tombol **Lanjut / Kembali**, atau tombol panah **← →** di keyboard.
- Tombol **☰** di kiri atas: lompat ke halaman mana pun.
- Tombol **layar penuh** di kanan atas untuk proyektor.
- **Panel Guru** di kanan atas: *Pemantik* (di halaman Ayo, Mengamati), *Acak Nama*, dan *Bintang*. Bintang tersimpan di perangkat guru sampai diulang.
