# Bunpou N2 — Hafalan & Kuis

Aplikasi PWA untuk mempelajari 135 pola Bunpou JLPT N2 dari bagian bernomor 01–135 (halaman cetak 160–269 pada PDF sumber).

## Struktur
- `index.html` — halaman utama
- `data/bunpou.json` — 135 pola, dibagi menjadi 14 set (10 pola per set, set terakhir 5 pola)
- `data/quiz.json` — 135 soal latihan arti pola, dibagi per set
- `css/`, `js/` — tampilan dan logika aplikasi
- `manifest.json`, `sw.js`, `icon.svg`, `assets/` — dukungan PWA/offline

## Menjalankan
Buka melalui GitHub Pages atau server statis. Karena menggunakan `fetch()`, jangan membuka `index.html` langsung melalui `file://`.

## GitHub Pages
Settings → Pages → Deploy from a branch → `main` → `/ (root)`.

## Catatan materi
Daftar pola dan urutannya mengikuti bagian Bunpou bernomor 01–135 pada PDF. Arti/penjelasan diolah ringkas dalam bahasa Indonesia. Contoh pada versi ini adalah contoh latihan orisinal untuk mengidentifikasi pola, bukan reproduksi contoh asli buku; pola pembentukan rinci dan contoh kontekstual perlu disempurnakan pada pembaruan materi berikutnya. Soal kuis merupakan latihan orisinal pengenalan arti pola, bukan salinan soal buku.
