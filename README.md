# STTC Path

**Peta belajar mahasiswa Informatika Sekolah Tinggi Teknologi Cipasung.**

STTC Path adalah aplikasi web yang membantu mahasiswa Informatika STT Cipasung mengetahui **mulai belajar dari mana** dan **apa yang dipelajari selanjutnya**. Mahasiswa memilih jalur belajar sesuai minat, lalu mengikuti topik yang tersusun berurutan dari dasar sampai lanjutan.

Proyek ini dibuat sebagai Tugas Besar (UAS) mata kuliah **Komunikasi Antar Personal (KAP)**, Program Studi Informatika, Sekolah Tinggi Teknologi Cipasung, Tahun Akademik 2026/2027, dengan dosen pengampu **Ibu Resta Maolina Maora, S.Kom.**

🌐 **Coba aplikasinya:** https://sttcpath.infinityfreeapp.com
(akun demo: `sinta@sttc.ac.id` / `sttcpath123`)

---

## Kelompok 6

| Nama | NIM | Peran |
|---|---|---|
| Hisyam Amnan Nur Jaman | 10224037 | Product Manager |
| Indah Putri Kirana | 10225042 | System Analyst |
| Sidqul Wafa | 10224031 | UI/UX Designer |
| Moch Rizky Ilahi P | 10224021 | Fullstack Developer |

---

## Latar belakang singkat

Hasil wawancara dengan mahasiswa Informatika STT Cipasung menunjukkan bahwa banyak mahasiswa bingung menentukan urutan belajar mandiri karena bidang keahlian dan sumber belajarnya sangat banyak dan tersebar. Mahasiswa juga kesulitan menjaga konsistensi belajar. STTC Path dibuat untuk menjawab masalah tersebut.

## Fitur utama

- **Daftar dan masuk** menggunakan email kampus atau NIM.
- **6 jalur belajar**: Web Developer, UI/UX Designer, Data Analyst, Mobile Developer, AI & Machine Learning, serta Jaringan & Keamanan, dengan total **35 topik**.
- **Peta belajar** berurutan dengan status topik: selesai, sedang dipelajari, dan terkunci.
- **Label tingkat kesulitan** (Mudah, Sedang, Sulit, Sangat sulit) dan perkiraan durasi pada setiap topik.
- **Materi dan tautan sumber belajar** pada setiap topik.
- **Kuis 3 soal** per topik. Topik berikutnya terbuka jika minimal 2 jawaban benar.
- **Diskusi per topik** dan **diskusi umum** (3 kanal), dengan fitur balas, edit, dan hapus pesan sendiri.
- **Progres belajar**: persentase per jalur, riwayat nilai kuis, grafik menit belajar 7 hari, dan *streak* hari belajar.
- **Tema terang dan gelap**, serta tampilan yang menyesuaikan layar HP.

## Hasil pengujian

| Pengujian | Hasil |
|---|---|
| Black-box (45 kasus uji) | 100% berhasil |
| System Usability Scale (12 responden) | Skor 82,5 (Acceptable, grade B) |
| User Acceptance Testing (5 narasumber) | 85,6% (sangat baik) |

## Teknologi

- **Front-end:** HTML, CSS, JavaScript
- **Back-end:** PHP 8 (REST API)
- **Basis data:** MariaDB / MySQL
- **Server lokal:** XAMPP (Apache)
- **Metode pengembangan:** Waterfall

## Cara menjalankan

Versi daring sudah dipasang di hosting gratis InfinityFree: https://sttcpath.infinityfreeapp.com. Langkah di bawah ini untuk menjalankan aplikasi di laptop sendiri dengan XAMPP. Untuk memasang di hosting, buat database lewat panel hosting, import `database/sttc_path_hosting.sql`, unggah isi folder (`index.html`, `api`, `assets`, `halaman`) ke `htdocs`, lalu sesuaikan `api/config.php` dengan data MySQL hosting. Jangan push `config.php` yang berisi password hosting ke GitHub.

1. Pasang **XAMPP**, lalu salin folder `sttc-path` ke `C:\xampp\htdocs\`.
2. Buka **XAMPP Control Panel**, lalu nyalakan **Apache** dan **MySQL**.
3. Pertama kali saja: buka **localhost/phpmyadmin** → tab **Import** → pilih `database/sttc_path.sql` → **Import**.
4. Buka browser: **localhost/sttc-path**

> Jangan buka lewat Live Server atau double-click, karena backend PHP hanya berjalan lewat Apache XAMPP.

Akun contoh untuk mencoba: `sinta@sttc.ac.id` atau NIM `10226001`, kata sandi `sttcpath123`.

## Isi folder

```
sttc-path/
├── index.html              Kerangka tampilan (latar, menu atas, rel samping)
├── halaman/                Isi tiap halaman (masuk, daftar, beranda, jalur, peta, topik, diskusi, progres)
├── assets/
│   ├── css/style.css       Warna, efek kaca, animasi, tema gelap, versi HP
│   ├── js/app.js           Logika tampilan + memanggil backend (fungsi api dan refresh)
│   ├── js/dc-runtime.js    Mesin tampilan (React). Tidak perlu diubah.
│   └── img/logo.svg
├── api/                    BACKEND (PHP)
│   ├── config.php          Pengaturan koneksi database
│   ├── db.php              Fungsi bantu bersama
│   ├── auth.php            Daftar, masuk (email/NIM), keluar, simpan tema
│   ├── data.php            Semua data untuk tampilan (jalur, progres, diskusi, dll.)
│   ├── progres.php         Mulai jalur, jalur aktif, menit belajar, tandai selesai
│   ├── kuis.php            Memeriksa jawaban kuis di server
│   └── diskusi.php         Kirim, balas, edit, hapus pesan
└── database/
    ├── sttc_path.sql       Struktur 11 tabel + data awal
    └── update_konten.sql   Pembaruan tautan materi dan soal kuis
```

## Alur data

Tampilan (browser) → `api/*.php` → database MySQL `sttc_path` → kembali ke tampilan dalam format JSON.

---

## Hak Cipta

**© 2026 Kelompok 6: Hisyam Amnan Nur Jaman, Indah Putri Kirana, Sidqul Wafa, dan Moch Rizky Ilahi P.**
**Program Studi Informatika, Sekolah Tinggi Teknologi Cipasung. Seluruh hak dilindungi.**

Aplikasi STTC Path, termasuk kode program, desain antarmuka, logo, struktur basis data, dan isi materi, merupakan hasil kerja Kelompok 6. Repositori ini dibuka untuk keperluan penilaian akademik dan pembelajaran. Tanpa izin tertulis dari Kelompok 6, siapa pun **tidak diperbolehkan** menyalin, mengubah, menyebarkan, atau mengakui sebagian maupun seluruh isi proyek ini sebagai karya sendiri. Jika mengutip atau merujuk proyek ini, cantumkan nama Kelompok 6 dan tautan repositori ini.

Pengecualian: file `assets/js/dc-runtime.js` memuat pustaka pihak ketiga (React) yang mengikuti lisensinya sendiri.

Keterangan lengkap ada di file [LICENSE](LICENSE).
