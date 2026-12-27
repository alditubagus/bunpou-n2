# Bunpou N2 — Belajar & Kuis

Aplikasi belajar tata bahasa JLPT N2 berbasis HTML, CSS, dan JavaScript murni. Tidak membutuhkan Node.js atau proses build.

## Isi folder

- `index.html` — halaman utama.
- `css/style.css` — tampilan responsif.
- `js/` — logika hafalan, kuis, dan penyimpanan progres.
- `data/bunpou.json` — data pola Bunpou.
- `data/quiz.json` — soal latihan orisinal.
- `manifest.json`, `sw.js`, `icon.svg`, `assets/` — dukungan PWA dan offline.

## Menjalankan

1. Unggah seluruh isi folder ini ke root repository GitHub.
2. Buka **Settings → Pages**.
3. Pada **Build and deployment**, pilih **Deploy from a branch**.
4. Pilih branch `main` dan folder `/ (root)`, lalu Save.
5. Buka alamat GitHub Pages yang diberikan GitHub. Service worker/PWA memerlukan HTTPS (GitHub Pages sudah mendukung HTTPS).

Untuk uji lokal, jalankan server lokal sederhana dari folder proyek, misalnya `python -m http.server 8000`, lalu buka `http://localhost:8000`. Jangan membuka `index.html` langsung dengan `file://`, karena pemuatan JSON dan service worker memerlukan server.

## Mengubah / menambah materi

Tambahkan objek baru ke array `items` di `data/bunpou.json`. Setiap materi menggunakan properti:

`id`, `group`, `pattern`, `meaning`, `explanation`, `formation`, `example`, `furigana`, `translation`, `page`.

Tambahkan soal ke array `questions` di `data/quiz.json`. Properti soal: `id`, `group`, `question`, `furigana`, `translation`, `choices`, `answer` (indeks jawaban benar dimulai dari 0), dan `explanation`.

## Status materi

ZIP awal ini berisi kerangka aplikasi yang berfungsi beserta beberapa materi dan soal contoh orisinal untuk menguji fitur. **Data di dalamnya belum merupakan ekstraksi lengkap halaman 160–269 buku.** Lengkapi data materi dan kuis sebelum menganggap seluruh cakupan buku sudah tersedia.

Progres hafalan dan skor terbaik disimpan di `localStorage` browser pada perangkat masing-masing.
