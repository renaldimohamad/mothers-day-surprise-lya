# Mother's Day greeting card

Kartu ucapan digital satu layar dengan tombol pembuka dan reveal berurutan. Situs statis ini menggunakan HTML, CSS, dan JavaScript modules tanpa build step atau package tambahan.

## Jalankan lokal

Jalankan dari folder project dengan `python -m http.server 8000`, lalu buka `http://localhost:8000`. ES Modules perlu disajikan melalui HTTP, bukan dibuka sebagai `file://`.

## Ubah isi kartu

Edit `config.js`: `greeting`, `prayer`, `translation`, dan `signature` mengatur isi teks. Untuk foto asli, masukkan foto keluarga ke folder `images/`, lalu isi `photo.src` (misalnya `images/mama.jpg`), `photo.alt`, serta `photo.position` seperti `50% 40%`. Foto ditampilkan grayscale dan menggunakan crop cover dalam frame responsif; tidak ada foto atau wajah buatan yang disertakan. Path kosong akan menyembunyikan frame.

Musik opsional dapat ditambahkan di folder `music/`, lalu atur `music.src`, `title`, `artist`, dan `loop`. Gunakan MP3 yang kompatibel dan path relatif HTTPS setelah deploy. Elemen audio disiapkan sebelum interaksi dengan `preload="none"`, loop aktif, dan volume awal 0.3. Pada klik pembuka, `audio.play()` dipanggil langsung dalam call stack gestur yang sama sebelum reveal dimulai; kegagalan playback tidak menghentikan animasi. Kontrol Play/Pause tetap tersedia setelah reveal dan memberi opsi coba lagi jika Safari menolak playback atau file tidak tersedia.

## Animasi dan aksesibilitas

Urutan reveal adalah headline, ucapan, foto, doa, lalu signature. Klik pembuka hanya berlaku sekali. Mode `prefers-reduced-motion` menghilangkan durasi animasi. Layout menggunakan viewport dinamis dan safe-area insets pada ponsel.

## Vercel dan WhatsApp

Deploy sebagai situs statis tanpa build command. Sebelum share, perbarui `og:image`, title, dan description pada `<head>` `index.html` ke URL produksi publik. Crawler WhatsApp biasanya membaca HTML awal dan tidak menjalankan JavaScript. Pastikan gambar Open Graph tersedia melalui HTTPS.

Font Bodoni Moda, Manrope, dan Caveat dimuat dari Google Fonts dengan fallback sistem. Jika jaringan eksternal tidak tersedia, fallback tetap menjaga halaman dapat digunakan. Implementasi audio mengikuti pola user-activation Safari, tetapi belum diuji langsung di iPhone, Chrome iOS, atau WhatsApp in-app browser.
