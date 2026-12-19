-- =====================================================================
-- DATABASE STTC PATH
-- ---------------------------------------------------------------------
-- Cara pakai: buka phpMyAdmin -> tab Import -> pilih file ini -> Import.
-- File ini membuat database sttc_path beserta 11 tabel sesuai ERD
-- (Bab II subbab 2.4) dan mengisi data awal.
--
-- Akun demo untuk mencoba:  sinta@sttc.ac.id  /  sttcpath123
-- =====================================================================

DROP DATABASE IF EXISTS sttc_path;
CREATE DATABASE sttc_path CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sttc_path;

-- 1. users : akun mahasiswa
CREATE TABLE users (
  id_user       INT(11) NOT NULL AUTO_INCREMENT,
  nama          VARCHAR(100) NOT NULL,
  nim           VARCHAR(15)  NOT NULL,
  email         VARCHAR(100) NOT NULL,
  prodi         VARCHAR(50)  NOT NULL DEFAULT 'Informatika',
  password_hash VARCHAR(255) NOT NULL,
  tema          ENUM('terang','gelap') NOT NULL DEFAULT 'terang',
  dibuat_pada   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_user),
  UNIQUE KEY uk_users_nim (nim),
  UNIQUE KEY uk_users_email (email)
) ENGINE=InnoDB;

-- 2. paths : jalur belajar
CREATE TABLE paths (
  id_path    INT(11) NOT NULL AUTO_INCREMENT,
  kode       VARCHAR(20)  NOT NULL,
  nama_jalur VARCHAR(100) NOT NULL,
  bidang     VARCHAR(50)  NOT NULL,
  deskripsi  TEXT NOT NULL,
  tingkat    VARCHAR(20)  NOT NULL,
  PRIMARY KEY (id_path),
  UNIQUE KEY uk_paths_kode (kode)
) ENGINE=InnoDB;

-- 3. topics : topik pada setiap jalur
CREATE TABLE topics (
  id_topik          INT(11) NOT NULL AUTO_INCREMENT,
  id_path           INT(11) NOT NULL,
  urutan            INT(3)  NOT NULL,
  judul             VARCHAR(150) NOT NULL,
  ringkasan         VARCHAR(150) NOT NULL,
  deskripsi         TEXT NOT NULL,
  alasan            TEXT NOT NULL,
  tingkat_kesulitan TINYINT(1) NOT NULL,
  durasi_menit      INT(4) NOT NULL,
  PRIMARY KEY (id_topik),
  UNIQUE KEY uk_topics_urutan (id_path, urutan),
  CONSTRAINT fk_topics_path FOREIGN KEY (id_path) REFERENCES paths (id_path) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 4. materials : materi dan tautan referensi
CREATE TABLE materials (
  id_materi INT(11) NOT NULL AUTO_INCREMENT,
  id_topik  INT(11) NOT NULL,
  jenis     VARCHAR(30)  NOT NULL,
  judul     VARCHAR(150) NOT NULL,
  sumber    VARCHAR(100) NOT NULL,
  url       VARCHAR(255) DEFAULT NULL,
  durasi    VARCHAR(20)  NOT NULL,
  PRIMARY KEY (id_materi),
  CONSTRAINT fk_materials_topic FOREIGN KEY (id_topik) REFERENCES topics (id_topik) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. quiz_questions : soal kuis (3 pilihan, kunci a/b/c)
CREATE TABLE quiz_questions (
  id_soal    INT(11) NOT NULL AUTO_INCREMENT,
  id_topik   INT(11) NOT NULL,
  pertanyaan TEXT NOT NULL,
  opsi_a     VARCHAR(255) NOT NULL,
  opsi_b     VARCHAR(255) NOT NULL,
  opsi_c     VARCHAR(255) NOT NULL,
  kunci      ENUM('a','b','c') NOT NULL,
  PRIMARY KEY (id_soal),
  CONSTRAINT fk_quiz_topic FOREIGN KEY (id_topik) REFERENCES topics (id_topik) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 6. enrollments : jalur yang diikuti mahasiswa
CREATE TABLE enrollments (
  id_enroll       INT(11) NOT NULL AUTO_INCREMENT,
  id_user         INT(11) NOT NULL,
  id_path         INT(11) NOT NULL,
  tanggal_mulai   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  terakhir_dibuka DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_enroll),
  UNIQUE KEY uk_enroll (id_user, id_path),
  CONSTRAINT fk_enroll_user FOREIGN KEY (id_user) REFERENCES users (id_user) ON DELETE CASCADE,
  CONSTRAINT fk_enroll_path FOREIGN KEY (id_path) REFERENCES paths (id_path) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 7. topic_progress : status topik setiap mahasiswa
CREATE TABLE topic_progress (
  id_progres   INT(11) NOT NULL AUTO_INCREMENT,
  id_user      INT(11) NOT NULL,
  id_topik     INT(11) NOT NULL,
  status       ENUM('terkunci','sedang','selesai') NOT NULL DEFAULT 'terkunci',
  selesai_pada DATETIME DEFAULT NULL,
  PRIMARY KEY (id_progres),
  UNIQUE KEY uk_progress (id_user, id_topik),
  CONSTRAINT fk_progress_user FOREIGN KEY (id_user) REFERENCES users (id_user) ON DELETE CASCADE,
  CONSTRAINT fk_progress_topic FOREIGN KEY (id_topik) REFERENCES topics (id_topik) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 8. quiz_attempts : riwayat kuis
CREATE TABLE quiz_attempts (
  id_percobaan    INT(11) NOT NULL AUTO_INCREMENT,
  id_user         INT(11) NOT NULL,
  id_topik        INT(11) NOT NULL,
  skor            INT(3)  NOT NULL,
  lulus           BOOLEAN NOT NULL,
  dikerjakan_pada DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_percobaan),
  CONSTRAINT fk_attempt_user FOREIGN KEY (id_user) REFERENCES users (id_user) ON DELETE CASCADE,
  CONSTRAINT fk_attempt_topic FOREIGN KEY (id_topik) REFERENCES topics (id_topik) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 9. channels : kanal diskusi umum
CREATE TABLE channels (
  id_kanal   INT(11) NOT NULL AUTO_INCREMENT,
  nama_kanal VARCHAR(50)  NOT NULL,
  deskripsi  VARCHAR(150) NOT NULL,
  PRIMARY KEY (id_kanal)
) ENGINE=InnoDB;

-- 10. messages : pesan diskusi topik (id_topik) dan diskusi umum (id_kanal)
CREATE TABLE messages (
  id_pesan    INT(11) NOT NULL AUTO_INCREMENT,
  id_user     INT(11) NOT NULL,
  id_topik    INT(11) DEFAULT NULL,
  id_kanal    INT(11) DEFAULT NULL,
  balas_ke    INT(11) DEFAULT NULL,
  isi         TEXT NOT NULL,
  diedit      BOOLEAN NOT NULL DEFAULT 0,
  dihapus     BOOLEAN NOT NULL DEFAULT 0,
  dibuat_pada DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  diubah_pada DATETIME DEFAULT NULL,
  PRIMARY KEY (id_pesan),
  CONSTRAINT fk_msg_user  FOREIGN KEY (id_user)  REFERENCES users (id_user) ON DELETE CASCADE,
  CONSTRAINT fk_msg_topic FOREIGN KEY (id_topik) REFERENCES topics (id_topik) ON DELETE CASCADE,
  CONSTRAINT fk_msg_kanal FOREIGN KEY (id_kanal) REFERENCES channels (id_kanal) ON DELETE CASCADE,
  CONSTRAINT fk_msg_reply FOREIGN KEY (balas_ke) REFERENCES messages (id_pesan) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 11. activity_logs : menit belajar harian (dari lama membuka halaman topik)
CREATE TABLE activity_logs (
  id_log        INT(11) NOT NULL AUTO_INCREMENT,
  id_user       INT(11) NOT NULL,
  tanggal       DATE NOT NULL,
  menit_belajar INT(4) NOT NULL DEFAULT 0,
  PRIMARY KEY (id_log),
  UNIQUE KEY uk_log (id_user, tanggal),
  CONSTRAINT fk_log_user FOREIGN KEY (id_user) REFERENCES users (id_user) ON DELETE CASCADE
) ENGINE=InnoDB;

-- =====================================================================
-- DATA AWAL
-- =====================================================================

-- Jalur belajar
INSERT INTO paths (id_path, kode, nama_jalur, bidang, deskripsi, tingkat) VALUES (1, 'web', 'Web Developer', 'Pengembangan', 'Membuat website dari tampilan sampai server dan database.', 'Pemula → Menengah');
INSERT INTO paths (id_path, kode, nama_jalur, bidang, deskripsi, tingkat) VALUES (2, 'uiux', 'UI/UX Designer', 'Desain', 'Merancang tampilan aplikasi yang enak dilihat dan mudah dipakai.', 'Pemula');
INSERT INTO paths (id_path, kode, nama_jalur, bidang, deskripsi, tingkat) VALUES (3, 'data', 'Data Analyst', 'Data & AI', 'Mengolah data menjadi informasi dan grafik yang mudah dipahami.', 'Pemula');
INSERT INTO paths (id_path, kode, nama_jalur, bidang, deskripsi, tingkat) VALUES (4, 'mobile', 'Mobile Developer', 'Pengembangan', 'Membuat aplikasi Android dan iOS yang bisa dipasang di HP.', 'Pemula');
INSERT INTO paths (id_path, kode, nama_jalur, bidang, deskripsi, tingkat) VALUES (5, 'ai', 'AI & Machine Learning', 'Data & AI', 'Membuat program yang bisa belajar dari data untuk menebak dan mengenali pola.', 'Menengah');
INSERT INTO paths (id_path, kode, nama_jalur, bidang, deskripsi, tingkat) VALUES (6, 'net', 'Jaringan & Keamanan', 'Jaringan', 'Merancang jaringan komputer dan menjaganya tetap aman dari serangan.', 'Pemula');

-- Topik, materi, dan kuis: Web Developer
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (1, 1, 1, 'HTML', 'Kerangka halaman web', 'HTML adalah bahasa untuk menyusun struktur halaman web: judul, paragraf, gambar, tautan, dan formulir.', 'Semua website dimulai dari HTML. Tanpa memahami strukturnya, CSS dan JavaScript akan terasa membingungkan.', 1, 60);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (1, 'Dokumentasi', 'Pengenalan HTML', 'MDN Web Docs', 'https://developer.mozilla.org/en-US/docs/Web/HTML', '20 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (1, 'Video', 'HTML dasar untuk pemula', 'Video tutorial', 'https://www.youtube.com/results?search_query=HTML+dasar+untuk+pemula+bahasa+Indonesia', '35 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (1, 'Latihan', 'Membuat halaman profil sederhana', 'Latihan mandiri', 'https://www.freecodecamp.org/learn', '30 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (1, 'Kepanjangan HTML adalah…', 'HyperText Markup Language', 'High Text Machine Language', 'Hyper Tool Multi Language', 'a');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (1, 'Tag untuk judul paling besar adalah…', '<title>', '<h1>', '<head>', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (1, 'Tag untuk membuat tautan adalah…', '<link>', '<href>', '<a>', 'c');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (2, 1, 2, 'CSS', 'Mempercantik tampilan', 'CSS mengatur tampilan halaman: warna, ukuran huruf, jarak, dan tata letak seperti flexbox dan grid.', 'Website yang rapi dan mudah dipakai butuh CSS. Ini juga dasar untuk memakai framework seperti Tailwind atau Bootstrap.', 1, 90);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (2, 'Dokumentasi', 'Dasar-dasar CSS', 'MDN Web Docs', 'https://developer.mozilla.org/en-US/docs/Web/CSS', '25 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (2, 'Video', 'Flexbox dalam 20 menit', 'Video tutorial', 'https://www.youtube.com/results?search_query=CSS+flexbox+tutorial+bahasa+Indonesia', '20 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (2, 'Latihan', 'Menata kartu profil dengan flexbox', 'Latihan mandiri', 'https://www.freecodecamp.org/learn', '40 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (2, 'CSS digunakan untuk…', 'Menyimpan data', 'Mengatur tampilan', 'Menjalankan logika', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (2, 'Properti untuk mengubah warna teks adalah…', 'color', 'font-color', 'text-color', 'a');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (2, 'Selector kelas di CSS diawali tanda…', '#', '@', '.', 'c');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (3, 1, 3, 'JavaScript', 'Membuat halaman interaktif', 'JavaScript membuat halaman bisa merespons pengguna: tombol yang bisa diklik, validasi formulir, sampai mengambil data dari server.', 'Hampir semua website modern memakai JavaScript, dan logikanya menjadi dasar untuk belajar framework front-end.', 2, 150);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (3, 'Dokumentasi', 'Langkah pertama JavaScript', 'MDN Web Docs', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide', '30 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (3, 'Video', 'Variabel, kondisi, dan perulangan', 'Video tutorial', 'https://www.youtube.com/results?search_query=JavaScript+dasar+variabel+kondisi+perulangan+bahasa+Indonesia', '45 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (3, 'Latihan', 'Membuat kalkulator sederhana', 'Latihan mandiri', 'https://www.freecodecamp.org/learn', '60 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (3, 'Kata kunci untuk variabel yang nilainya tidak bisa diubah adalah…', 'var', 'const', 'let', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (3, 'Perintah untuk menampilkan pesan di console adalah…', 'console.log()', 'print()', 'echo', 'a');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (3, 'Operator === berarti…', 'Memberi nilai', 'Sama nilai saja', 'Sama nilai dan tipe data', 'c');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (4, 1, 4, 'Git & GitHub', 'Menyimpan riwayat kode', 'Git mencatat setiap perubahan kode, dan GitHub menyimpannya secara online supaya bisa bekerja bersama tim.', 'Wajib untuk kerja kelompok dan portofolio. Hampir semua perusahaan memakai Git.', 2, 60);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (4, 'Dokumentasi', 'Panduan dasar Git', 'Dokumentasi Git', 'https://git-scm.com/doc', '20 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (4, 'Video', 'Git untuk pemula', 'Video tutorial', 'https://www.youtube.com/results?search_query=Git+dan+GitHub+untuk+pemula+bahasa+Indonesia', '30 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (4, 'Latihan', 'Unggah proyek pertama ke GitHub', 'Latihan mandiri', 'https://docs.github.com/en/get-started/start-your-journey/hello-world', '20 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (4, 'Perintah untuk menyimpan perubahan ke riwayat Git adalah…', 'git save', 'git commit', 'git push', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (4, 'Perintah untuk mengirim perubahan ke GitHub adalah…', 'git push', 'git pull', 'git clone', 'a');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (4, 'Git adalah…', 'Bahasa pemrograman', 'Database', 'Sistem kontrol versi', 'c');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (5, 1, 5, 'PHP', 'Logika di sisi server', 'PHP berjalan di server untuk mengolah data formulir, login, dan menampilkan data dari database.', 'PHP banyak dipakai di Indonesia dan menjadi dasar sebelum belajar Laravel.', 2, 120);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (5, 'Dokumentasi', 'Pengantar PHP', 'Dokumentasi PHP', 'https://www.php.net/manual/en/getting-started.php', '25 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (5, 'Video', 'PHP dasar: variabel dan fungsi', 'Video tutorial', 'https://www.youtube.com/results?search_query=PHP+dasar+variabel+dan+fungsi+bahasa+Indonesia', '40 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (5, 'Latihan', 'Mengolah formulir pendaftaran', 'Latihan mandiri', 'https://www.php.net/manual/en/tutorial.forms.php', '45 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (5, 'Variabel di PHP diawali tanda…', '$', '@', '#', 'a');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (5, 'PHP dijalankan di…', 'Browser', 'Server', 'File CSS', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (5, 'Perintah untuk menampilkan teks di PHP adalah…', 'console.log', 'alert()', 'echo', 'c');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (6, 1, 6, 'Database MySQL', 'Menyimpan data', 'Database menyimpan data aplikasi dalam tabel. Belajar SQL untuk menambah, mengambil, mengubah, dan menghapus data.', 'Setiap aplikasi yang punya akun, postingan, atau transaksi pasti memakai database.', 3, 120);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (6, 'Dokumentasi', 'Dasar SQL', 'Dokumentasi MySQL', 'https://dev.mysql.com/doc/refman/8.0/en/tutorial.html', '30 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (6, 'Video', 'Membuat tabel dan relasi', 'Video tutorial', 'https://www.youtube.com/results?search_query=MySQL+membuat+tabel+dan+relasi+bahasa+Indonesia', '40 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (6, 'Latihan', 'Merancang database perpustakaan', 'Latihan mandiri', 'https://www.w3schools.com/sql/', '45 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (6, 'Perintah SQL untuk mengambil data adalah…', 'GET', 'SELECT', 'FETCH', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (6, 'Primary key adalah…', 'Kolom penanda unik tiap baris', 'Kata sandi database', 'Kolom yang selalu paling kiri', 'a');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (6, 'Satu mahasiswa punya banyak nilai. Relasinya adalah…', 'One-to-one', 'Many-to-many', 'One-to-many', 'c');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (7, 1, 7, 'Laravel', 'Framework PHP', 'Laravel membantu membuat aplikasi web lebih cepat dan rapi dengan pola MVC, routing, dan fitur login bawaan.', 'Framework yang paling banyak dicari di lowongan web developer di Indonesia, dan cocok untuk tugas besar.', 4, 180);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (7, 'Dokumentasi', 'Instalasi dan struktur Laravel', 'Dokumentasi Laravel', 'https://laravel.com/docs', '30 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (7, 'Video', 'Membuat CRUD dengan Laravel', 'Video tutorial', 'https://www.youtube.com/results?search_query=CRUD+Laravel+untuk+pemula+bahasa+Indonesia', '60 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (7, 'Latihan', 'Aplikasi daftar tugas', 'Latihan mandiri', 'https://bootcamp.laravel.com', '90 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (7, 'Laravel adalah framework untuk bahasa…', 'PHP', 'JavaScript', 'Python', 'a');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (7, 'Perintah untuk menjalankan server lokal Laravel adalah…', 'npm start', 'php artisan serve', 'laravel run', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (7, 'Pola arsitektur yang dipakai Laravel adalah…', 'MVVM', 'MVP', 'MVC', 'c');

-- Topik, materi, dan kuis: UI/UX Designer
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (8, 2, 1, 'Dasar desain visual', 'Prinsip tata letak', 'Prinsip dasar seperti keseimbangan, kontras, perataan, dan ruang kosong.', 'Dasar untuk membuat desain yang rapi sebelum masuk ke alat desain.', 1, 60);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (8, 'Artikel', 'Prinsip dasar desain visual', 'Artikel', 'https://www.nngroup.com/articles/principles-visual-design/', '15 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (8, 'Video', 'Belajar tata letak', 'Video tutorial', 'https://www.youtube.com/results?search_query=prinsip+dasar+tata+letak+desain+UI', '25 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (8, 'Prinsip desain yang mengatur agar elemen terpenting paling menonjol disebut…', 'Simetri', 'Hierarki visual', 'Repetisi', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (8, 'Ruang kosong di sekitar elemen (white space) berguna untuk…', 'Mengurangi ukuran file', 'Membuat desain terlihat kosong', 'Memberi jarak agar konten lebih mudah dibaca', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (8, 'Perbedaan mencolok antara dua elemen, misalnya gelap dan terang, disebut…', 'Kontras', 'Perataan', 'Keseimbangan', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (9, 2, 2, 'Warna & tipografi', 'Memilih warna dan huruf', 'Cara memilih palet warna dan jenis huruf yang mudah dibaca.', 'Warna dan huruf membentuk kesan pertama sebuah aplikasi.', 1, 60);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (9, 'Artikel', 'Kontras warna yang mudah dibaca', 'Artikel', 'https://webaim.org/resources/contrastchecker/', '15 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (9, 'Video', 'Dasar tipografi', 'Video tutorial', 'https://www.youtube.com/results?search_query=dasar+tipografi+desain+UI', '20 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (9, 'Rasio kontras minimal teks normal menurut WCAG 2.1 tingkat AA adalah…', '3:1', '4,5:1', '2:1', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (9, 'Jenis huruf tanpa kait di ujungnya, seperti Inter atau Arial, disebut…', 'Monospace', 'Serif', 'Sans-serif', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (9, 'Kumpulan warna yang dipakai konsisten pada sebuah desain disebut…', 'Palet warna', 'Gradien', 'Filter', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (10, 2, 3, 'Riset pengguna', 'Memahami kebutuhan', 'Wawancara, persona, dan user journey untuk memahami pengguna.', 'Desain yang bagus berangkat dari masalah pengguna yang nyata.', 2, 90);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (10, 'Artikel', 'Membuat persona', 'Artikel', 'https://www.nngroup.com/articles/persona/', '20 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (10, 'Latihan', 'Wawancara 3 teman', 'Latihan mandiri', NULL, '45 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (10, 'Tokoh fiktif yang mewakili kelompok pengguna berdasarkan hasil riset disebut…', 'Avatar', 'Persona', 'Stakeholder', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (10, 'Metode riset yang menanyakan pengalaman pengguna secara langsung adalah…', 'Desain logo', 'Pemrograman', 'Wawancara', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (10, 'Tujuan utama riset pengguna adalah…', 'Memahami kebutuhan dan masalah pengguna', 'Mempercepat proses coding', 'Membuat aplikasi lebih berwarna', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (11, 2, 4, 'Wireframe', 'Sketsa kerangka layar', 'Membuat kerangka layar hitam-putih sebelum desain akhir.', 'Menghemat waktu karena ide bisa diuji sebelum didesain detail.', 1, 60);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (11, 'Video', 'Membuat wireframe', 'Video tutorial', 'https://www.youtube.com/results?search_query=cara+membuat+wireframe+untuk+pemula', '25 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (11, 'Wireframe adalah…', 'Desain akhir lengkap dengan warna', 'Kerangka tata letak sederhana sebelum desain akhir', 'Kode program tampilan', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (11, 'Wireframe biasanya dibuat dengan…', 'Animasi interaktif', 'Warna lengkap dan foto asli', 'Kotak dan garis sederhana, umumnya hitam-putih', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (11, 'Istilah lain untuk wireframe adalah desain…', 'Low-fidelity', 'High-fidelity', 'Final', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (12, 2, 5, 'Figma dasar', 'Alat desain populer', 'Frame, auto layout, komponen, dan gaya di Figma.', 'Figma adalah alat desain yang paling banyak dipakai tim produk.', 2, 120);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (12, 'Dokumentasi', 'Mulai memakai Figma', 'Dokumentasi Figma', 'https://help.figma.com', '30 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (12, 'Video', 'Auto layout untuk pemula', 'Video tutorial', 'https://www.youtube.com/results?search_query=Figma+auto+layout+untuk+pemula', '30 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (12, 'Fitur Figma yang menyusun elemen otomatis mengikuti isi dan jarak adalah…', 'Export', 'Auto layout', 'Prototype', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (12, 'Elemen Figma yang bisa dipakai berulang, seperti tombol, disebut…', 'Layer', 'Frame', 'Component', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (12, 'Wadah utama untuk membuat satu layar di Figma disebut…', 'Frame', 'Plugin', 'Comment', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (13, 2, 6, 'Prototipe interaktif', 'Desain yang bisa diklik', 'Menghubungkan layar menjadi prototipe dan mengujinya ke pengguna.', 'Prototipe membuat ide bisa dicoba orang lain sebelum dikoding.', 3, 90);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (13, 'Video', 'Prototyping di Figma', 'Video tutorial', 'https://www.youtube.com/results?search_query=prototyping+di+Figma+untuk+pemula', '30 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (13, 'Prototipe interaktif berguna untuk…', 'Mempercepat internet', 'Menguji alur desain sebelum aplikasi dibuat', 'Menyimpan data pengguna', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (13, 'Di Figma, perpindahan antarlayar saat tombol diklik diatur pada mode…', 'Dev Mode', 'Design', 'Prototype', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (13, 'Desain akhir yang sudah lengkap dengan warna dan tipografi disebut…', 'High-fidelity mockup', 'Sketsa', 'Wireframe', 'a');

-- Topik, materi, dan kuis: Data Analyst
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (14, 3, 1, 'Spreadsheet', 'Excel dan Google Sheets', 'Rumus, filter, dan pivot table.', 'Alat analisis paling dasar dan paling sering dipakai.', 1, 90);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (14, 'Video', 'Rumus penting spreadsheet', 'Video tutorial', 'https://www.youtube.com/results?search_query=rumus+penting+Excel+Google+Sheets+untuk+pemula', '40 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (14, 'Rumus spreadsheet untuk menjumlahkan sel A1 sampai A10 adalah…', '=ADD(A1:A10)', '=SUM(A1:A10)', '=TOTAL(A1-A10)', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (14, 'Rumus untuk menghitung rata-rata adalah…', '=MIDDLE()', '=MEAN()', '=AVERAGE()', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (14, 'Fitur untuk meringkas data berdasarkan kategori dengan cepat adalah…', 'Pivot table', 'Freeze panes', 'Spell check', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (15, 3, 2, 'Statistika dasar', 'Rata-rata sampai sebaran', 'Rata-rata, median, modus, dan simpangan baku.', 'Membantu membaca data dengan benar.', 2, 90);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (15, 'Artikel', 'Statistika untuk pemula', 'Artikel', 'https://www.khanacademy.org/math/statistics-probability', '30 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (15, 'Nilai yang paling sering muncul dalam sekumpulan data disebut…', 'Median', 'Modus', 'Rata-rata', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (15, 'Median dari data 3, 5, 7, 9, 11 adalah…', '9', '5', '7', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (15, 'Ukuran yang menunjukkan seberapa jauh data menyebar dari rata-ratanya adalah…', 'Simpangan baku', 'Modus', 'Jumlah', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (16, 3, 3, 'SQL untuk analisis', 'Mengambil data', 'SELECT, GROUP BY, dan JOIN untuk menjawab pertanyaan dari data.', 'Data perusahaan hampir selalu disimpan di database.', 3, 120);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (16, 'Latihan', 'Latihan query SQL', 'Latihan mandiri', 'https://sqlbolt.com', '60 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (16, 'Perintah SQL untuk mengelompokkan baris yang nilainya sama adalah…', 'ORDER BY', 'GROUP BY', 'WHERE', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (16, 'Perintah untuk menggabungkan data dari dua tabel yang berelasi adalah…', 'MERGE TABLE', 'UNION ALL ROWS', 'JOIN', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (16, 'Fungsi SQL untuk menghitung jumlah baris adalah…', 'COUNT()', 'MAX()', 'SUM()', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (17, 3, 4, 'Visualisasi data', 'Grafik yang jelas', 'Memilih jenis grafik yang tepat untuk tiap data.', 'Grafik yang tepat membuat temuan mudah dipahami.', 2, 60);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (17, 'Artikel', 'Memilih jenis grafik', 'Artikel', 'https://www.atlassian.com/data/charts/essential-chart-types-for-data-visualization', '20 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (17, 'Grafik yang paling tepat untuk menunjukkan perubahan data dari waktu ke waktu adalah…', 'Peta', 'Grafik garis', 'Diagram lingkaran', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (17, 'Untuk membandingkan nilai antarkategori, grafik yang paling tepat adalah…', 'Scatter plot', 'Grafik garis', 'Grafik batang', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (17, 'Scatter plot biasanya dipakai untuk melihat…', 'Hubungan antara dua variabel angka', 'Bagian dari keseluruhan', 'Urutan waktu', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (18, 3, 5, 'Python dasar', 'Otomatisasi analisis', 'Dasar Python dan pustaka pandas untuk mengolah data.', 'Membuka jalan ke analisis data yang lebih besar.', 4, 180);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (18, 'Video', 'Python untuk analisis data', 'Video tutorial', 'https://www.youtube.com/results?search_query=Python+pandas+untuk+analisis+data+bahasa+Indonesia', '60 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (18, 'Pustaka Python yang umum dipakai untuk mengolah data berbentuk tabel adalah…', 'flask', 'pandas', 'pygame', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (18, 'Struktur data tabel pada pandas disebut…', 'Array', 'Dictionary', 'DataFrame', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (18, 'Fungsi pandas untuk membaca file CSV adalah…', 'pd.read_csv()', 'pd.open()', 'pd.load_csv()', 'a');

-- Topik, materi, dan kuis: Mobile Developer
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (19, 4, 1, 'Dasar pemrograman Dart', 'Bahasa untuk Flutter', 'Variabel, tipe data, fungsi, dan class di bahasa Dart.', 'Dart adalah bahasa yang dipakai Flutter untuk membuat aplikasi mobile.', 1, 120);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (19, 'Dokumentasi', 'Tur bahasa Dart', 'Dokumentasi resmi', 'https://dart.dev/language', '40 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (19, 'Video', 'Dart untuk pemula', 'Video tutorial', 'https://www.youtube.com/results?search_query=Dart+untuk+pemula+bahasa+Indonesia', '60 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (19, 'Kata kunci di Dart untuk variabel yang nilainya tidak bisa diubah setelah diisi adalah…', 'var', 'final', 'dynamic', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (19, 'Fungsi yang pertama kali dijalankan pada program Dart adalah…', 'run()', 'start()', 'main()', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (19, 'Tipe data Dart untuk teks adalah…', 'String', 'Text', 'Char', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (20, 4, 2, 'Flutter dasar', 'Widget dan tampilan', 'Widget, layout Row dan Column, serta menjalankan aplikasi di emulator.', 'Satu kode Flutter bisa jadi aplikasi Android sekaligus iOS.', 2, 150);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (20, 'Dokumentasi', 'Memulai Flutter', 'Dokumentasi resmi', 'https://docs.flutter.dev/get-started', '45 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (20, 'Latihan', 'Membuat aplikasi pertama', 'Latihan', 'https://docs.flutter.dev/get-started/codelab', '60 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (20, 'Di Flutter, semua elemen tampilan disebut…', 'View', 'Widget', 'Component', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (20, 'Widget untuk menyusun elemen secara horizontal adalah…', 'Stack', 'Column', 'Row', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (20, 'Perintah untuk menjalankan aplikasi Flutter dari terminal adalah…', 'flutter run', 'flutter start', 'dart open', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (21, 4, 3, 'Navigasi & state', 'Pindah layar dan data', 'Berpindah antar layar dan mengelola data dengan setState dan Provider.', 'Hampir semua aplikasi punya lebih dari satu layar dan data yang berubah.', 2, 120);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (21, 'Artikel', 'Navigasi di Flutter', 'Artikel', 'https://docs.flutter.dev/ui/navigation', '20 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (21, 'Video', 'State management dasar', 'Video tutorial', 'https://www.youtube.com/results?search_query=Flutter+state+management+dasar+setState', '45 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (21, 'Widget yang tampilannya bisa berubah saat datanya berubah disebut…', 'StatelessWidget', 'StatefulWidget', 'StaticWidget', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (21, 'Fungsi yang dipanggil untuk memperbarui tampilan pada StatefulWidget adalah…', 'refresh()', 'update()', 'setState()', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (21, 'Untuk berpindah ke layar baru di Flutter digunakan…', 'Navigator.push()', 'Screen.open()', 'Route.go()', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (22, 4, 4, 'Mengambil data dari API', 'Terhubung ke server', 'Memanggil REST API dengan paket http dan menampilkan hasilnya.', 'Aplikasi nyata mengambil data dari server, bukan data tetap.', 3, 120);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (22, 'Dokumentasi', 'Fetch data dari internet', 'Dokumentasi resmi', 'https://docs.flutter.dev/cookbook/networking/fetch-data', '30 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (22, 'Latihan', 'Aplikasi daftar berita', 'Latihan', NULL, '60 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (22, 'Format data yang paling umum dikirim REST API adalah…', 'MP3', 'JSON', 'DOCX', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (22, 'Metode HTTP untuk mengambil data adalah…', 'POST', 'DELETE', 'GET', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (22, 'Pengambilan data dari internet di Dart biasanya ditandai dengan kata kunci…', 'async dan await', 'loop', 'switch', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (23, 4, 5, 'Firebase', 'Login dan database online', 'Autentikasi dan Cloud Firestore untuk menyimpan data pengguna.', 'Cara cepat punya backend tanpa membuat server sendiri.', 3, 150);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (23, 'Dokumentasi', 'Menambahkan Firebase ke Flutter', 'Dokumentasi resmi', 'https://firebase.google.com/docs/flutter/setup', '40 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (23, 'Video', 'Login dengan Firebase', 'Video tutorial', 'https://www.youtube.com/results?search_query=login+Firebase+Authentication+Flutter', '50 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (23, 'Layanan Firebase untuk mengelola login pengguna adalah…', 'Analytics', 'Authentication', 'Hosting', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (23, 'Cloud Firestore adalah…', 'Editor kode', 'Bahasa pemrograman', 'Database NoSQL berbasis cloud', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (23, 'Data di Cloud Firestore disimpan dalam bentuk…', 'Collection dan document', 'Tabel dan kolom saja', 'File teks', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (24, 4, 6, 'Rilis ke Play Store', 'Aplikasi siap pakai', 'Membuat file rilis, ikon, dan mengunggah aplikasi ke Google Play.', 'Tahap akhir agar aplikasi bisa dipakai orang lain.', 2, 90);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (24, 'Dokumentasi', 'Merilis aplikasi Android', 'Dokumentasi resmi', 'https://docs.flutter.dev/deployment/android', '40 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (24, 'Format file aplikasi Android yang diunggah ke Google Play saat ini adalah…', 'File .zip', 'App Bundle (.aab)', 'File .exe', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (24, 'Sebelum dirilis, aplikasi Android harus ditandatangani dengan…', 'Password Wi-Fi', 'Akun email kampus', 'Keystore (kunci tanda tangan)', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (24, 'Perintah Flutter untuk membuat app bundle rilis adalah…', 'flutter build appbundle', 'flutter run release', 'flutter publish', 'a');

-- Topik, materi, dan kuis: AI & Machine Learning
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (25, 5, 1, 'Python untuk AI', 'NumPy dan pandas', 'Mengolah data dengan NumPy dan pandas sebagai dasar machine learning.', 'Hampir semua alat AI memakai Python.', 2, 150);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (25, 'Video', 'Python untuk data science', 'Video tutorial', 'https://www.youtube.com/results?search_query=Python+untuk+data+science+pemula+bahasa+Indonesia', '60 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (25, 'Latihan', 'Latihan pandas', 'Latihan', 'https://www.kaggle.com/learn/pandas', '45 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (25, 'Pustaka Python untuk komputasi array dan matriks adalah…', 'Tkinter', 'NumPy', 'Django', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (25, 'Fungsi pandas untuk melihat 5 baris pertama data adalah…', 'df.first()', 'df.top()', 'df.head()', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (25, 'Alat yang sering dipakai untuk menulis dan menjalankan kode Python data science per sel adalah…', 'Jupyter Notebook', 'Microsoft Paint', 'Packet Tracer', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (26, 5, 2, 'Matematika dasar ML', 'Aljabar dan peluang', 'Vektor, matriks, turunan sederhana, dan peluang yang dipakai model.', 'Membantu memahami cara model belajar, bukan sekadar menjalankan kode.', 3, 120);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (26, 'Artikel', 'Matematika untuk machine learning', 'Artikel', 'https://www.khanacademy.org/math/linear-algebra', '40 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (26, 'Kumpulan angka yang disusun dalam baris dan kolom disebut…', 'Pecahan', 'Matriks', 'Persen', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (26, 'Peluang muncul angka 6 saat melempar satu dadu adalah…', '1/3', '1/2', '1/6', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (26, 'Turunan (gradien) dipakai dalam machine learning untuk…', 'Memperbarui parameter model agar kesalahan mengecil', 'Menyimpan data', 'Menampilkan grafik', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (27, 5, 3, 'Konsep machine learning', 'Supervised dan unsupervised', 'Data latih dan uji, klasifikasi, regresi, dan clustering.', 'Kerangka berpikir sebelum memilih algoritma.', 2, 90);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (27, 'Video', 'Pengantar machine learning', 'Video tutorial', 'https://www.youtube.com/results?search_query=pengantar+machine+learning+bahasa+Indonesia', '45 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (27, 'Artikel', 'Jenis-jenis machine learning', 'Artikel', 'https://developers.google.com/machine-learning/intro-to-ml', '20 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (27, 'Machine learning yang dilatih dengan data berlabel disebut…', 'Manual learning', 'Supervised learning', 'Unsupervised learning', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (27, 'Mengelompokkan data tanpa label, misalnya clustering, termasuk…', 'Regresi', 'Supervised learning', 'Unsupervised learning', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (27, 'Data yang dipakai untuk menguji model setelah dilatih disebut…', 'Data uji', 'Data mentah', 'Data latih', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (28, 5, 4, 'Scikit-learn', 'Model pertama', 'Melatih dan menilai model klasifikasi dengan scikit-learn.', 'Pustaka paling umum untuk membuat model ML pertama.', 3, 150);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (28, 'Dokumentasi', 'Panduan pengguna scikit-learn', 'Dokumentasi resmi', 'https://scikit-learn.org/stable/user_guide.html', '45 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (28, 'Latihan', 'Prediksi kelulusan mahasiswa', 'Latihan', 'https://www.kaggle.com/learn/intro-to-machine-learning', '60 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (28, 'Fungsi scikit-learn untuk membagi data latih dan data uji adalah…', 'divide()', 'train_test_split()', 'split_data()', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (28, 'Method untuk melatih model di scikit-learn adalah…', 'train()', 'learn()', 'fit()', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (28, 'Method untuk menghasilkan prediksi dari model adalah…', 'predict()', 'guess()', 'output()', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (29, 5, 5, 'Deep learning dasar', 'Jaringan saraf tiruan', 'Neural network sederhana dengan TensorFlow atau PyTorch.', 'Dasar untuk pengenalan gambar, suara, dan teks.', 4, 180);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (29, 'Video', 'Neural network dari nol', 'Video tutorial', 'https://www.youtube.com/results?search_query=neural+network+dari+nol+penjelasan+sederhana', '60 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (29, 'Unit terkecil pada jaringan saraf tiruan disebut…', 'Byte', 'Neuron', 'Pixel', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (29, 'Contoh fungsi aktivasi yang umum dipakai adalah…', 'SUM', 'CONCAT', 'ReLU', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (29, 'Dua pustaka populer untuk deep learning adalah…', 'TensorFlow dan PyTorch', 'Excel dan Word', 'Figma dan Canva', 'a');

-- Topik, materi, dan kuis: Jaringan & Keamanan
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (30, 6, 1, 'Dasar jaringan komputer', 'Model OSI dan TCP/IP', 'Lapisan OSI, TCP/IP, dan cara data berpindah antar komputer.', 'Dasar untuk semua materi jaringan dan keamanan.', 1, 90);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (30, 'Video', 'Model OSI dengan contoh', 'Video tutorial', 'https://www.youtube.com/results?search_query=model+OSI+7+layer+dengan+contoh+bahasa+Indonesia', '40 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (30, 'Artikel', 'Mengenal TCP/IP', 'Artikel', 'https://www.cloudflare.com/learning/ddos/glossary/tcp-ip/', '20 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (30, 'Jumlah lapisan pada model OSI adalah…', '5', '7', '4', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (30, 'Protokol yang menjamin data terkirim lengkap dan berurutan adalah…', 'UDP', 'ICMP', 'TCP', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (30, 'Alamat fisik unik pada kartu jaringan disebut…', 'MAC address', 'IP address', 'Port', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (31, 6, 2, 'IP address & subnetting', 'Membagi jaringan', 'IPv4, subnet mask, dan cara menghitung pembagian jaringan.', 'Kemampuan wajib untuk mengatur jaringan kantor atau kampus.', 2, 120);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (31, 'Latihan', 'Latihan subnetting', 'Latihan', 'https://subnettingpractice.com', '60 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (31, 'Panjang alamat IPv4 adalah…', '16 bit', '32 bit', '128 bit', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (31, 'Subnet mask /24 sama dengan…', '255.255.255.255', '255.255.0.0', '255.255.255.0', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (31, 'Jumlah host yang bisa dipakai pada jaringan /24 adalah…', '254', '256', '255', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (32, 6, 3, 'Konfigurasi router', 'Cisco Packet Tracer', 'Simulasi jaringan, routing statis, dan DHCP di Packet Tracer.', 'Latihan mengatur jaringan tanpa perlu alat fisik.', 3, 150);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (32, 'Video', 'Packet Tracer untuk pemula', 'Video tutorial', 'https://www.youtube.com/results?search_query=Cisco+Packet+Tracer+untuk+pemula+bahasa+Indonesia', '60 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (32, 'Latihan', 'Membuat jaringan lab', 'Latihan', NULL, '60 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (32, 'Layanan yang memberikan alamat IP otomatis kepada perangkat adalah…', 'FTP', 'DHCP', 'DNS', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (32, 'Routing yang jalurnya diatur manual oleh admin disebut…', 'Routing dinamis', 'Routing otomatis', 'Routing statis', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (32, 'Cisco Packet Tracer digunakan untuk…', 'Menyimulasikan jaringan', 'Mendesain logo', 'Mengedit video', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (33, 6, 4, 'Linux server', 'Perintah dan layanan', 'Perintah dasar Linux, SSH, dan memasang web server.', 'Sebagian besar server di internet memakai Linux.', 3, 150);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (33, 'Artikel', 'Perintah dasar Linux', 'Artikel', 'https://ubuntu.com/tutorials/command-line-for-beginners', '30 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (33, 'Latihan', 'Memasang Nginx', 'Latihan', 'https://ubuntu.com/tutorials/install-and-configure-nginx', '45 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (33, 'Perintah Linux untuk melihat isi folder adalah…', 'open', 'ls', 'dir-show', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (33, 'Perintah untuk masuk ke server dari jarak jauh secara aman adalah…', 'ping', 'cat', 'ssh', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (33, 'Contoh perangkat lunak web server di Linux adalah…', 'Nginx', 'Photoshop', 'VLC', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (34, 6, 5, 'Keamanan jaringan', 'Firewall dan enkripsi', 'Firewall, VPN, enkripsi, dan jenis serangan yang umum.', 'Jaringan yang jalan belum tentu aman.', 3, 120);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (34, 'Video', 'Dasar keamanan siber', 'Video tutorial', 'https://www.youtube.com/results?search_query=dasar+keamanan+siber+untuk+pemula+bahasa+Indonesia', '45 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (34, 'Firewall berfungsi untuk…', 'Menyimpan file', 'Menyaring lalu lintas jaringan yang masuk dan keluar', 'Mempercepat koneksi', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (34, 'VPN digunakan untuk…', 'Membuat website', 'Menghapus virus', 'Membuat koneksi terenkripsi melalui jaringan publik', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (34, 'Serangan yang menipu korban agar memberikan data login lewat pesan atau situs palsu disebut…', 'Phishing', 'Ping', 'Patching', 'a');
INSERT INTO topics (id_topik, id_path, urutan, judul, ringkasan, deskripsi, alasan, tingkat_kesulitan, durasi_menit) VALUES (35, 6, 6, 'Ethical hacking dasar', 'Menguji celah keamanan', 'Etika, tahapan pengujian keamanan, dan latihan di lab legal.', 'Belajar cara penyerang berpikir untuk melindungi sistem.', 4, 180);
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (35, 'Artikel', 'Etika pengujian keamanan', 'Artikel', 'https://owasp.org/www-project-web-security-testing-guide/', '20 menit');
INSERT INTO materials (id_topik, jenis, judul, sumber, url, durasi) VALUES (35, 'Latihan', 'Latihan di lab CTF pemula', 'Latihan', 'https://picoctf.org', '90 menit');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (35, 'Ethical hacking boleh dilakukan jika…', 'Dilakukan malam hari', 'Sudah mendapat izin tertulis dari pemilik sistem', 'Targetnya situs teman', 'b');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (35, 'Tahap awal pengujian keamanan untuk mengumpulkan informasi target disebut…', 'Exploitation', 'Reporting', 'Reconnaissance', 'c');
INSERT INTO quiz_questions (id_topik, pertanyaan, opsi_a, opsi_b, opsi_c, kunci) VALUES (35, 'CTF dalam keamanan siber adalah singkatan dari…', 'Capture The Flag', 'Code To File', 'Check The Firewall', 'a');

-- Kanal diskusi umum
INSERT INTO channels (id_kanal, nama_kanal, deskripsi) VALUES (1, 'Umum', 'Obrolan seputar belajar dan kuliah');
INSERT INTO channels (id_kanal, nama_kanal, deskripsi) VALUES (2, 'Pemrograman', 'Tanya error dan kode');
INSERT INTO channels (id_kanal, nama_kanal, deskripsi) VALUES (3, 'Karier & Lomba', 'Info magang, lomba, dan sertifikasi');

-- Akun contoh (kata sandi semua akun: sttcpath123). Akun utama untuk demo: Sinta.
INSERT INTO users (id_user, nama, nim, email, prodi, password_hash) VALUES (1, 'Sinta Nurhaliza', '10226001', 'sinta@sttc.ac.id', 'Informatika', '$2y$10$DjsRiqrCLGOwDQw0YZ6fv.IqXI0eHcvDpayh6ZkAL1o8DGfcHOPFi');
INSERT INTO users (id_user, nama, nim, email, prodi, password_hash) VALUES (2, 'Rizky', '10226002', 'rizky@sttc.ac.id', 'Informatika', '$2y$10$DjsRiqrCLGOwDQw0YZ6fv.IqXI0eHcvDpayh6ZkAL1o8DGfcHOPFi');
INSERT INTO users (id_user, nama, nim, email, prodi, password_hash) VALUES (3, 'Fajar (semester 5)', '10226003', 'fajar@sttc.ac.id', 'Informatika', '$2y$10$DjsRiqrCLGOwDQw0YZ6fv.IqXI0eHcvDpayh6ZkAL1o8DGfcHOPFi');
INSERT INTO users (id_user, nama, nim, email, prodi, password_hash) VALUES (4, 'Dewi', '10226004', 'dewi@sttc.ac.id', 'Informatika', '$2y$10$DjsRiqrCLGOwDQw0YZ6fv.IqXI0eHcvDpayh6ZkAL1o8DGfcHOPFi');
INSERT INTO users (id_user, nama, nim, email, prodi, password_hash) VALUES (5, 'Nadia', '10226005', 'nadia@sttc.ac.id', 'Informatika', '$2y$10$DjsRiqrCLGOwDQw0YZ6fv.IqXI0eHcvDpayh6ZkAL1o8DGfcHOPFi');
INSERT INTO users (id_user, nama, nim, email, prodi, password_hash) VALUES (6, 'Bima', '10226006', 'bima@sttc.ac.id', 'Informatika', '$2y$10$DjsRiqrCLGOwDQw0YZ6fv.IqXI0eHcvDpayh6ZkAL1o8DGfcHOPFi');
INSERT INTO users (id_user, nama, nim, email, prodi, password_hash) VALUES (7, 'Putri', '10226007', 'putri@sttc.ac.id', 'Informatika', '$2y$10$DjsRiqrCLGOwDQw0YZ6fv.IqXI0eHcvDpayh6ZkAL1o8DGfcHOPFi');
INSERT INTO users (id_user, nama, nim, email, prodi, password_hash) VALUES (8, 'Andi', '10226008', 'andi@sttc.ac.id', 'Informatika', '$2y$10$DjsRiqrCLGOwDQw0YZ6fv.IqXI0eHcvDpayh6ZkAL1o8DGfcHOPFi');

-- Contoh pesan diskusi
INSERT INTO messages (id_pesan, id_user, id_topik, id_kanal, balas_ke, isi, diedit, dibuat_pada) VALUES (1, 2, 3, NULL, NULL, 'Bedanya let dan const itu apa ya? Kapan pakai yang mana?', 0, NOW() - INTERVAL 1 DAY + INTERVAL 0 MINUTE);
INSERT INTO messages (id_pesan, id_user, id_topik, id_kanal, balas_ke, isi, diedit, dibuat_pada) VALUES (2, 3, 3, NULL, 1, 'Pakai const kalau nilainya tidak akan diganti, let kalau nanti diubah. Hindari var.', 0, NOW() - INTERVAL 1 DAY + INTERVAL 1 MINUTE);
INSERT INTO messages (id_pesan, id_user, id_topik, id_kanal, balas_ke, isi, diedit, dibuat_pada) VALUES (3, 2, 3, NULL, 2, 'Oh gitu, makasih kak! Kalau array pakai const masih bisa ditambah isinya?', 0, NOW() - INTERVAL 1 DAY + INTERVAL 2 MINUTE);
INSERT INTO messages (id_pesan, id_user, id_topik, id_kanal, balas_ke, isi, diedit, dibuat_pada) VALUES (4, 3, 3, NULL, NULL, 'Bisa, pakai push(). Yang tidak bisa itu mengganti array-nya dengan array baru.', 0, NOW() - INTERVAL 1 DAY + INTERVAL 3 MINUTE);
INSERT INTO messages (id_pesan, id_user, id_topik, id_kanal, balas_ke, isi, diedit, dibuat_pada) VALUES (5, 4, 3, NULL, NULL, 'Ada yang punya latihan kalkulator yang sudah jadi? Mau bandingin hasilnya.', 0, NOW() - INTERVAL 5 HOUR + INTERVAL 4 MINUTE);
INSERT INTO messages (id_pesan, id_user, id_topik, id_kanal, balas_ke, isi, diedit, dibuat_pada) VALUES (6, 5, 3, NULL, 5, 'Punyaku sudah, nanti aku kirim link GitHub-nya di sini ya.', 0, NOW() - INTERVAL 2 HOUR + INTERVAL 5 MINUTE);
INSERT INTO messages (id_pesan, id_user, id_topik, id_kanal, balas_ke, isi, diedit, dibuat_pada) VALUES (7, 5, 1, NULL, NULL, 'Latihan halaman profil seru, jadi paham fungsi tag dasar.', 0, NOW() - INTERVAL 3 DAY + INTERVAL 0 MINUTE);
INSERT INTO messages (id_pesan, id_user, id_topik, id_kanal, balas_ke, isi, diedit, dibuat_pada) VALUES (8, 2, NULL, 1, NULL, 'Ada yang tahu jadwal UAS sudah keluar belum?', 0, NOW() - INTERVAL 1 DAY + INTERVAL 0 MINUTE);
INSERT INTO messages (id_pesan, id_user, id_topik, id_kanal, balas_ke, isi, diedit, dibuat_pada) VALUES (9, 5, NULL, 1, 8, 'Katanya minggu depan diumumkan lewat grup kelas.', 0, NOW() - INTERVAL 1 DAY + INTERVAL 1 MINUTE);
INSERT INTO messages (id_pesan, id_user, id_topik, id_kanal, balas_ke, isi, diedit, dibuat_pada) VALUES (10, 3, NULL, 1, NULL, 'Buat yang baru mulai jalur Web Developer, jangan langsung loncat ke Laravel ya. Kuatkan HTML, CSS, dan JavaScript dulu.', 0, NOW() - INTERVAL 6 HOUR + INTERVAL 2 MINUTE);
INSERT INTO messages (id_pesan, id_user, id_topik, id_kanal, balas_ke, isi, diedit, dibuat_pada) VALUES (11, 1, NULL, 1, NULL, 'Jalur Web Developer di sini enak, urutannya jelas dari HTML dulu.', 1, NOW() - INTERVAL 4 HOUR + INTERVAL 3 MINUTE);
INSERT INTO messages (id_pesan, id_user, id_topik, id_kanal, balas_ke, isi, diedit, dibuat_pada) VALUES (12, 4, NULL, 1, NULL, 'Ada yang mau belajar bareng UI/UX tiap Sabtu pagi di perpustakaan?', 0, NOW() - INTERVAL 3 HOUR + INTERVAL 4 MINUTE);
INSERT INTO messages (id_pesan, id_user, id_topik, id_kanal, balas_ke, isi, diedit, dibuat_pada) VALUES (13, 2, NULL, 1, 12, 'Ikut! Aku baru mulai belajar Figma.', 0, NOW() - INTERVAL 1 HOUR + INTERVAL 5 MINUTE);
INSERT INTO messages (id_pesan, id_user, id_topik, id_kanal, balas_ke, isi, diedit, dibuat_pada) VALUES (14, 6, NULL, 2, NULL, 'Ada yang pernah error waktu npm install? Muncul tulisan permission denied.', 0, NOW() - INTERVAL 1 DAY + INTERVAL 0 MINUTE);
INSERT INTO messages (id_pesan, id_user, id_topik, id_kanal, balas_ke, isi, diedit, dibuat_pada) VALUES (15, 3, NULL, 2, 14, 'Coba jalankan terminal sebagai administrator, atau cek dulu folder proyeknya bukan di folder sistem.', 0, NOW() - INTERVAL 1 DAY + INTERVAL 1 MINUTE);
INSERT INTO messages (id_pesan, id_user, id_topik, id_kanal, balas_ke, isi, diedit, dibuat_pada) VALUES (16, 7, NULL, 3, NULL, 'Ada yang tahu info magang untuk mahasiswa semester 5? Kalau bisa yang boleh remote.', 0, NOW() - INTERVAL 2 DAY + INTERVAL 0 MINUTE);
INSERT INTO messages (id_pesan, id_user, id_topik, id_kanal, balas_ke, isi, diedit, dibuat_pada) VALUES (17, 3, NULL, 3, 16, 'Coba cek program magang di dinas kominfo dan startup lokal Tasikmalaya. Siapkan portofolio GitHub dulu.', 0, NOW() - INTERVAL 1 DAY + INTERVAL 1 MINUTE);
INSERT INTO messages (id_pesan, id_user, id_topik, id_kanal, balas_ke, isi, diedit, dibuat_pada) VALUES (18, 8, NULL, 3, NULL, 'Ada yang mau satu tim ikut lomba desain UI tingkat mahasiswa bulan depan?', 0, NOW() - INTERVAL 5 HOUR + INTERVAL 2 MINUTE);

-- Progres akun demo Sinta: jalur Web Developer (2 topik selesai) dan UI/UX Designer
INSERT INTO enrollments (id_user, id_path, tanggal_mulai, terakhir_dibuka) VALUES (1, 1, NOW() - INTERVAL 7 DAY, NOW()), (1, 2, NOW() - INTERVAL 3 DAY, NOW() - INTERVAL 1 DAY);
INSERT INTO topic_progress (id_user, id_topik, status, selesai_pada) VALUES (1, 1, 'selesai', NOW() - INTERVAL 5 DAY), (1, 2, 'selesai', NOW() - INTERVAL 2 DAY), (1, 3, 'sedang', NULL);
INSERT INTO topic_progress (id_user, id_topik, status) VALUES (1, 8, 'sedang');
INSERT INTO quiz_attempts (id_user, id_topik, skor, lulus, dikerjakan_pada) VALUES (1, 1, 100, 1, NOW() - INTERVAL 5 DAY), (1, 2, 67, 1, NOW() - INTERVAL 2 DAY);
INSERT INTO activity_logs (id_user, tanggal, menit_belajar) VALUES (1, CURDATE() - INTERVAL 6 DAY, 20), (1, CURDATE() - INTERVAL 5 DAY, 45), (1, CURDATE() - INTERVAL 3 DAY, 30), (1, CURDATE() - INTERVAL 2 DAY, 60), (1, CURDATE() - INTERVAL 1 DAY, 25), (1, CURDATE() - INTERVAL 0 DAY, 40);
