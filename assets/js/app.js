// =====================================================================
// STTC Path — logika tampilan
// ---------------------------------------------------------------------
// - this.paths  : data 6 jalur belajar (topik, materi, kuis)
// - this.state  : kondisi aplikasi saat ini (halaman aktif, login, tema, progres, pesan diskusi)
// - renderVals(): menyiapkan nilai yang ditampilkan di index.html ({{nama}})
// Data masih data contoh; belum tersimpan ke database.
// =====================================================================
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var M = function (kind, title, source, dur) { return { kind: kind, title: title, source: source, dur: dur }; };
    var Q = function (text, options, answer) { return { text: text, options: options, answer: answer }; };
    this.paths = [
      { id: 'web', name: 'Web Developer', prodi: 'Informatika', cat: 'Pengembangan', desc: 'Membuat website dari tampilan sampai server dan database.', level: 'Pemula → Menengah',
        topics: [
          { title: 'HTML', short: 'Kerangka halaman web', minutes: 60, desc: 'HTML adalah bahasa untuk menyusun struktur halaman web: judul, paragraf, gambar, tautan, dan formulir.', why: 'Semua website dimulai dari HTML. Tanpa memahami strukturnya, CSS dan JavaScript akan terasa membingungkan.',
            materials: [M('Dokumentasi', 'Pengenalan HTML', 'MDN Web Docs', '20 menit'), M('Video', 'HTML dasar untuk pemula', 'Video tutorial', '35 menit'), M('Latihan', 'Membuat halaman profil sederhana', 'Latihan mandiri', '30 menit')],
            quiz: [Q('Kepanjangan HTML adalah…', ['HyperText Markup Language', 'High Text Machine Language', 'Hyper Tool Multi Language'], 0), Q('Tag untuk judul paling besar adalah…', ['<title>', '<h1>', '<head>'], 1), Q('Tag untuk membuat tautan adalah…', ['<link>', '<href>', '<a>'], 2)] },
          { title: 'CSS', short: 'Mempercantik tampilan', minutes: 90, desc: 'CSS mengatur tampilan halaman: warna, ukuran huruf, jarak, dan tata letak seperti flexbox dan grid.', why: 'Website yang rapi dan mudah dipakai butuh CSS. Ini juga dasar untuk memakai framework seperti Tailwind atau Bootstrap.',
            materials: [M('Dokumentasi', 'Dasar-dasar CSS', 'MDN Web Docs', '25 menit'), M('Video', 'Flexbox dalam 20 menit', 'Video tutorial', '20 menit'), M('Latihan', 'Menata kartu profil dengan flexbox', 'Latihan mandiri', '40 menit')],
            quiz: [Q('CSS digunakan untuk…', ['Menyimpan data', 'Mengatur tampilan', 'Menjalankan logika'], 1), Q('Properti untuk mengubah warna teks adalah…', ['color', 'font-color', 'text-color'], 0), Q('Selector kelas di CSS diawali tanda…', ['#', '@', '.'], 2)] },
          { title: 'JavaScript', short: 'Membuat halaman interaktif', minutes: 150, desc: 'JavaScript membuat halaman bisa merespons pengguna: tombol yang bisa diklik, validasi formulir, sampai mengambil data dari server.', why: 'Hampir semua website modern memakai JavaScript, dan logikanya menjadi dasar untuk belajar framework front-end.',
            materials: [M('Dokumentasi', 'Langkah pertama JavaScript', 'MDN Web Docs', '30 menit'), M('Video', 'Variabel, kondisi, dan perulangan', 'Video tutorial', '45 menit'), M('Latihan', 'Membuat kalkulator sederhana', 'Latihan mandiri', '60 menit')],
            quiz: [Q('Kata kunci untuk variabel yang nilainya tidak bisa diubah adalah…', ['var', 'const', 'let'], 1), Q('Perintah untuk menampilkan pesan di console adalah…', ['console.log()', 'print()', 'echo'], 0), Q('Operator === berarti…', ['Memberi nilai', 'Sama nilai saja', 'Sama nilai dan tipe data'], 2)] },
          { title: 'Git & GitHub', short: 'Menyimpan riwayat kode', minutes: 60, desc: 'Git mencatat setiap perubahan kode, dan GitHub menyimpannya secara online supaya bisa bekerja bersama tim.', why: 'Wajib untuk kerja kelompok dan portofolio. Hampir semua perusahaan memakai Git.',
            materials: [M('Dokumentasi', 'Panduan dasar Git', 'Dokumentasi Git', '20 menit'), M('Video', 'Git untuk pemula', 'Video tutorial', '30 menit'), M('Latihan', 'Unggah proyek pertama ke GitHub', 'Latihan mandiri', '20 menit')],
            quiz: [Q('Perintah untuk menyimpan perubahan ke riwayat Git adalah…', ['git save', 'git commit', 'git push'], 1), Q('Perintah untuk mengirim perubahan ke GitHub adalah…', ['git push', 'git pull', 'git clone'], 0), Q('Git adalah…', ['Bahasa pemrograman', 'Database', 'Sistem kontrol versi'], 2)] },
          { title: 'PHP', short: 'Logika di sisi server', minutes: 120, desc: 'PHP berjalan di server untuk mengolah data formulir, login, dan menampilkan data dari database.', why: 'PHP banyak dipakai di Indonesia dan menjadi dasar sebelum belajar Laravel.',
            materials: [M('Dokumentasi', 'Pengantar PHP', 'Dokumentasi PHP', '25 menit'), M('Video', 'PHP dasar: variabel dan fungsi', 'Video tutorial', '40 menit'), M('Latihan', 'Mengolah formulir pendaftaran', 'Latihan mandiri', '45 menit')],
            quiz: [Q('Variabel di PHP diawali tanda…', ['$', '@', '#'], 0), Q('PHP dijalankan di…', ['Browser', 'Server', 'File CSS'], 1), Q('Perintah untuk menampilkan teks di PHP adalah…', ['console.log', 'alert()', 'echo'], 2)] },
          { title: 'Database MySQL', short: 'Menyimpan data', minutes: 120, desc: 'Database menyimpan data aplikasi dalam tabel. Belajar SQL untuk menambah, mengambil, mengubah, dan menghapus data.', why: 'Setiap aplikasi yang punya akun, postingan, atau transaksi pasti memakai database.',
            materials: [M('Dokumentasi', 'Dasar SQL', 'Dokumentasi MySQL', '30 menit'), M('Video', 'Membuat tabel dan relasi', 'Video tutorial', '40 menit'), M('Latihan', 'Merancang database perpustakaan', 'Latihan mandiri', '45 menit')],
            quiz: [Q('Perintah SQL untuk mengambil data adalah…', ['GET', 'SELECT', 'FETCH'], 1), Q('Primary key adalah…', ['Kolom penanda unik tiap baris', 'Kata sandi database', 'Kolom yang selalu paling kiri'], 0), Q('Satu mahasiswa punya banyak nilai. Relasinya adalah…', ['One-to-one', 'Many-to-many', 'One-to-many'], 2)] },
          { title: 'Laravel', short: 'Framework PHP', minutes: 180, desc: 'Laravel membantu membuat aplikasi web lebih cepat dan rapi dengan pola MVC, routing, dan fitur login bawaan.', why: 'Framework yang paling banyak dicari di lowongan web developer di Indonesia, dan cocok untuk tugas besar.',
            materials: [M('Dokumentasi', 'Instalasi dan struktur Laravel', 'Dokumentasi Laravel', '30 menit'), M('Video', 'Membuat CRUD dengan Laravel', 'Video tutorial', '60 menit'), M('Latihan', 'Aplikasi daftar tugas', 'Latihan mandiri', '90 menit')],
            quiz: [Q('Laravel adalah framework untuk bahasa…', ['PHP', 'JavaScript', 'Python'], 0), Q('Perintah untuk menjalankan server lokal Laravel adalah…', ['npm start', 'php artisan serve', 'laravel run'], 1), Q('Pola arsitektur yang dipakai Laravel adalah…', ['MVVM', 'MVP', 'MVC'], 2)] }
        ] },
      { id: 'uiux', name: 'UI/UX Designer', prodi: 'Informatika', cat: 'Desain', desc: 'Merancang tampilan aplikasi yang enak dilihat dan mudah dipakai.', level: 'Pemula',
        topics: [
          { title: 'Dasar desain visual', short: 'Prinsip tata letak', minutes: 60, desc: 'Prinsip dasar seperti keseimbangan, kontras, perataan, dan ruang kosong.', why: 'Dasar untuk membuat desain yang rapi sebelum masuk ke alat desain.', materials: [M('Artikel', 'Prinsip dasar desain visual', 'Artikel', '15 menit'), M('Video', 'Belajar tata letak', 'Video tutorial', '25 menit')], quiz: [] },
          { title: 'Warna & tipografi', short: 'Memilih warna dan huruf', minutes: 60, desc: 'Cara memilih palet warna dan jenis huruf yang mudah dibaca.', why: 'Warna dan huruf membentuk kesan pertama sebuah aplikasi.', materials: [M('Artikel', 'Kontras warna yang mudah dibaca', 'Artikel', '15 menit'), M('Video', 'Dasar tipografi', 'Video tutorial', '20 menit')], quiz: [] },
          { title: 'Riset pengguna', short: 'Memahami kebutuhan', minutes: 90, desc: 'Wawancara, persona, dan user journey untuk memahami pengguna.', why: 'Desain yang bagus berangkat dari masalah pengguna yang nyata.', materials: [M('Artikel', 'Membuat persona', 'Artikel', '20 menit'), M('Latihan', 'Wawancara 3 teman', 'Latihan mandiri', '45 menit')], quiz: [] },
          { title: 'Wireframe', short: 'Sketsa kerangka layar', minutes: 60, desc: 'Membuat kerangka layar hitam-putih sebelum desain akhir.', why: 'Menghemat waktu karena ide bisa diuji sebelum didesain detail.', materials: [M('Video', 'Membuat wireframe', 'Video tutorial', '25 menit')], quiz: [] },
          { title: 'Figma dasar', short: 'Alat desain populer', minutes: 120, desc: 'Frame, auto layout, komponen, dan gaya di Figma.', why: 'Figma adalah alat desain yang paling banyak dipakai tim produk.', materials: [M('Dokumentasi', 'Mulai memakai Figma', 'Dokumentasi Figma', '30 menit'), M('Video', 'Auto layout untuk pemula', 'Video tutorial', '30 menit')], quiz: [] },
          { title: 'Prototipe interaktif', short: 'Desain yang bisa diklik', minutes: 90, desc: 'Menghubungkan layar menjadi prototipe dan mengujinya ke pengguna.', why: 'Prototipe membuat ide bisa dicoba orang lain sebelum dikoding.', materials: [M('Video', 'Prototyping di Figma', 'Video tutorial', '30 menit')], quiz: [] }
        ] },
      { id: 'data', name: 'Data Analyst', prodi: 'Informatika', cat: 'Data & AI', desc: 'Mengolah data menjadi informasi dan grafik yang mudah dipahami.', level: 'Pemula',
        topics: [
          { title: 'Spreadsheet', short: 'Excel dan Google Sheets', minutes: 90, desc: 'Rumus, filter, dan pivot table.', why: 'Alat analisis paling dasar dan paling sering dipakai.', materials: [M('Video', 'Rumus penting spreadsheet', 'Video tutorial', '40 menit')], quiz: [] },
          { title: 'Statistika dasar', short: 'Rata-rata sampai sebaran', minutes: 90, desc: 'Rata-rata, median, modus, dan simpangan baku.', why: 'Membantu membaca data dengan benar.', materials: [M('Artikel', 'Statistika untuk pemula', 'Artikel', '30 menit')], quiz: [] },
          { title: 'SQL untuk analisis', short: 'Mengambil data', minutes: 120, desc: 'SELECT, GROUP BY, dan JOIN untuk menjawab pertanyaan dari data.', why: 'Data perusahaan hampir selalu disimpan di database.', materials: [M('Latihan', 'Latihan query SQL', 'Latihan mandiri', '60 menit')], quiz: [] },
          { title: 'Visualisasi data', short: 'Grafik yang jelas', minutes: 60, desc: 'Memilih jenis grafik yang tepat untuk tiap data.', why: 'Grafik yang tepat membuat temuan mudah dipahami.', materials: [M('Artikel', 'Memilih jenis grafik', 'Artikel', '20 menit')], quiz: [] },
          { title: 'Python dasar', short: 'Otomatisasi analisis', minutes: 180, desc: 'Dasar Python dan pustaka pandas untuk mengolah data.', why: 'Membuka jalan ke analisis data yang lebih besar.', materials: [M('Video', 'Python untuk analisis data', 'Video tutorial', '60 menit')], quiz: [] }
        ] },
      { id: 'mobile', name: 'Mobile Developer', prodi: 'Informatika', cat: 'Pengembangan', desc: 'Membuat aplikasi Android dan iOS yang bisa dipasang di HP.', level: 'Pemula',
        topics: [
          { title: 'Dasar pemrograman Dart', short: 'Bahasa untuk Flutter', minutes: 120, desc: 'Variabel, tipe data, fungsi, dan class di bahasa Dart.', why: 'Dart adalah bahasa yang dipakai Flutter untuk membuat aplikasi mobile.', materials: [M('Dokumentasi', 'Tur bahasa Dart', 'Dokumentasi resmi', '40 menit'), M('Video', 'Dart untuk pemula', 'Video tutorial', '60 menit')], quiz: [] },
          { title: 'Flutter dasar', short: 'Widget dan tampilan', minutes: 150, desc: 'Widget, layout Row dan Column, serta menjalankan aplikasi di emulator.', why: 'Satu kode Flutter bisa jadi aplikasi Android sekaligus iOS.', materials: [M('Dokumentasi', 'Memulai Flutter', 'Dokumentasi resmi', '45 menit'), M('Latihan', 'Membuat aplikasi pertama', 'Latihan', '60 menit')], quiz: [] },
          { title: 'Navigasi & state', short: 'Pindah layar dan data', minutes: 120, desc: 'Berpindah antar layar dan mengelola data dengan setState dan Provider.', why: 'Hampir semua aplikasi punya lebih dari satu layar dan data yang berubah.', materials: [M('Artikel', 'Navigasi di Flutter', 'Artikel', '20 menit'), M('Video', 'State management dasar', 'Video tutorial', '45 menit')], quiz: [] },
          { title: 'Mengambil data dari API', short: 'Terhubung ke server', minutes: 120, desc: 'Memanggil REST API dengan paket http dan menampilkan hasilnya.', why: 'Aplikasi nyata mengambil data dari server, bukan data tetap.', materials: [M('Dokumentasi', 'Fetch data dari internet', 'Dokumentasi resmi', '30 menit'), M('Latihan', 'Aplikasi daftar berita', 'Latihan', '60 menit')], quiz: [] },
          { title: 'Firebase', short: 'Login dan database online', minutes: 150, desc: 'Autentikasi dan Cloud Firestore untuk menyimpan data pengguna.', why: 'Cara cepat punya backend tanpa membuat server sendiri.', materials: [M('Dokumentasi', 'Menambahkan Firebase ke Flutter', 'Dokumentasi resmi', '40 menit'), M('Video', 'Login dengan Firebase', 'Video tutorial', '50 menit')], quiz: [] },
          { title: 'Rilis ke Play Store', short: 'Aplikasi siap pakai', minutes: 90, desc: 'Membuat file rilis, ikon, dan mengunggah aplikasi ke Google Play.', why: 'Tahap akhir agar aplikasi bisa dipakai orang lain.', materials: [M('Dokumentasi', 'Merilis aplikasi Android', 'Dokumentasi resmi', '40 menit')], quiz: [] }
        ] },
      { id: 'ai', name: 'AI & Machine Learning', prodi: 'Informatika', cat: 'Data & AI', desc: 'Membuat program yang bisa belajar dari data untuk menebak dan mengenali pola.', level: 'Menengah',
        topics: [
          { title: 'Python untuk AI', short: 'NumPy dan pandas', minutes: 150, desc: 'Mengolah data dengan NumPy dan pandas sebagai dasar machine learning.', why: 'Hampir semua alat AI memakai Python.', materials: [M('Video', 'Python untuk data science', 'Video tutorial', '60 menit'), M('Latihan', 'Latihan pandas', 'Latihan', '45 menit')], quiz: [] },
          { title: 'Matematika dasar ML', short: 'Aljabar dan peluang', minutes: 120, desc: 'Vektor, matriks, turunan sederhana, dan peluang yang dipakai model.', why: 'Membantu memahami cara model belajar, bukan sekadar menjalankan kode.', materials: [M('Artikel', 'Matematika untuk machine learning', 'Artikel', '40 menit')], quiz: [] },
          { title: 'Konsep machine learning', short: 'Supervised dan unsupervised', minutes: 90, desc: 'Data latih dan uji, klasifikasi, regresi, dan clustering.', why: 'Kerangka berpikir sebelum memilih algoritma.', materials: [M('Video', 'Pengantar machine learning', 'Video tutorial', '45 menit'), M('Artikel', 'Jenis-jenis machine learning', 'Artikel', '20 menit')], quiz: [] },
          { title: 'Scikit-learn', short: 'Model pertama', minutes: 150, desc: 'Melatih dan menilai model klasifikasi dengan scikit-learn.', why: 'Pustaka paling umum untuk membuat model ML pertama.', materials: [M('Dokumentasi', 'Panduan pengguna scikit-learn', 'Dokumentasi resmi', '45 menit'), M('Latihan', 'Prediksi kelulusan mahasiswa', 'Latihan', '60 menit')], quiz: [] },
          { title: 'Deep learning dasar', short: 'Jaringan saraf tiruan', minutes: 180, desc: 'Neural network sederhana dengan TensorFlow atau PyTorch.', why: 'Dasar untuk pengenalan gambar, suara, dan teks.', materials: [M('Video', 'Neural network dari nol', 'Video tutorial', '60 menit')], quiz: [] }
        ] },
      { id: 'net', name: 'Jaringan & Keamanan', prodi: 'Informatika', cat: 'Jaringan', desc: 'Merancang jaringan komputer dan menjaganya tetap aman dari serangan.', level: 'Pemula',
        topics: [
          { title: 'Dasar jaringan komputer', short: 'Model OSI dan TCP/IP', minutes: 90, desc: 'Lapisan OSI, TCP/IP, dan cara data berpindah antar komputer.', why: 'Dasar untuk semua materi jaringan dan keamanan.', materials: [M('Video', 'Model OSI dengan contoh', 'Video tutorial', '40 menit'), M('Artikel', 'Mengenal TCP/IP', 'Artikel', '20 menit')], quiz: [] },
          { title: 'IP address & subnetting', short: 'Membagi jaringan', minutes: 120, desc: 'IPv4, subnet mask, dan cara menghitung pembagian jaringan.', why: 'Kemampuan wajib untuk mengatur jaringan kantor atau kampus.', materials: [M('Latihan', 'Latihan subnetting', 'Latihan', '60 menit')], quiz: [] },
          { title: 'Konfigurasi router', short: 'Cisco Packet Tracer', minutes: 150, desc: 'Simulasi jaringan, routing statis, dan DHCP di Packet Tracer.', why: 'Latihan mengatur jaringan tanpa perlu alat fisik.', materials: [M('Video', 'Packet Tracer untuk pemula', 'Video tutorial', '60 menit'), M('Latihan', 'Membuat jaringan lab', 'Latihan', '60 menit')], quiz: [] },
          { title: 'Linux server', short: 'Perintah dan layanan', minutes: 150, desc: 'Perintah dasar Linux, SSH, dan memasang web server.', why: 'Sebagian besar server di internet memakai Linux.', materials: [M('Artikel', 'Perintah dasar Linux', 'Artikel', '30 menit'), M('Latihan', 'Memasang Nginx', 'Latihan', '45 menit')], quiz: [] },
          { title: 'Keamanan jaringan', short: 'Firewall dan enkripsi', minutes: 120, desc: 'Firewall, VPN, enkripsi, dan jenis serangan yang umum.', why: 'Jaringan yang jalan belum tentu aman.', materials: [M('Video', 'Dasar keamanan siber', 'Video tutorial', '45 menit')], quiz: [] },
          { title: 'Ethical hacking dasar', short: 'Menguji celah keamanan', minutes: 180, desc: 'Etika, tahapan pengujian keamanan, dan latihan di lab legal.', why: 'Belajar cara penyerang berpikir untuk melindungi sistem.', materials: [M('Artikel', 'Etika pengujian keamanan', 'Artikel', '20 menit'), M('Latihan', 'Latihan di lab CTF pemula', 'Latihan', '90 menit')], quiz: [] }
        ] }
    ];
    var LV = { web: [1, 1, 2, 2, 2, 3, 4], uiux: [1, 1, 2, 1, 2, 3], data: [1, 2, 3, 2, 4], mobile: [1, 2, 2, 3, 3, 2], ai: [2, 3, 2, 3, 4], net: [1, 2, 3, 3, 3, 4] };
    this.paths.forEach(function (p) { p.topics.forEach(function (t, i) { t.lv = (LV[p.id] || [])[i] || 1; }); });
    this.state = {
      page: 'login', logged: false, user: { nama: 'Sinta Nurhaliza', prodi: 'Informatika' },
      lEmail: '', lPass: '', lErr: '', lOk: '', r: { nama: '', nim: '', prodi: 'Informatika', email: '', pass: '' }, rErr: '',
      dark: false, fade: false, ov: null, leaving: false, navPrev: 0, anim: 1, intro: 'done', origin: null, trace: null, collapsed: false,
      prodiFilter: 'Semua', active: 'web', myPaths: ['web', 'uiux'], done: { web: 2, uiux: 0, data: 0, mobile: 0, ai: 0, net: 0 },
      scores: { 'web-0': 100, 'web-1': 67 }, topic: null, answers: {}, result: null, quizHint: false,
      discuss: {
        'web-2': [ { who: 'Rizky', time: 'Kemarin', text: 'Bedanya let dan const itu apa ya? Kapan pakai yang mana?' }, { who: 'Fajar (semester 5)', time: 'Kemarin', reply: { who: 'Rizky', text: 'Bedanya let dan const itu apa ya? Kapan pakai yang mana?' }, text: 'Pakai const kalau nilainya tidak akan diganti, let kalau nanti diubah. Hindari var.' },
          { who: 'Rizky', time: 'Kemarin', reply: { who: 'Fajar (semester 5)', text: 'Pakai const kalau nilainya tidak akan diganti, let kalau nanti diubah. Hindari var.' }, text: 'Oh gitu, makasih kak! Kalau array pakai const masih bisa ditambah isinya?' },
          { who: 'Fajar (semester 5)', time: 'Kemarin', text: 'Bisa, pakai push(). Yang tidak bisa itu mengganti array-nya dengan array baru.' },
          { who: 'Dewi', time: '5 jam lalu', text: 'Ada yang punya latihan kalkulator yang sudah jadi? Mau bandingin hasilnya.' },
          { who: 'Nadia', time: '2 jam lalu', reply: { who: 'Dewi', text: 'Ada yang punya latihan kalkulator yang sudah jadi? Mau bandingin hasilnya.' }, text: 'Punyaku sudah, nanti aku kirim link GitHub-nya di sini ya.' } ],
        'web-0': [ { who: 'Nadia', time: '3 hari lalu', text: 'Latihan halaman profil seru, jadi paham fungsi tag dasar.' } ],
        'umum-Umum': [
          { who: 'Rizky', time: 'Kemarin', text: 'Ada yang tahu jadwal UAS sudah keluar belum?' },
          { who: 'Nadia', time: 'Kemarin', reply: { who: 'Rizky', text: 'Ada yang tahu jadwal UAS sudah keluar belum?' }, text: 'Katanya minggu depan diumumkan lewat grup kelas.' },
          { who: 'Fajar (semester 5)', time: '6 jam lalu', text: 'Buat yang baru mulai jalur Web Developer, jangan langsung loncat ke Laravel ya. Kuatkan HTML, CSS, dan JavaScript dulu.' },
          { who: 'Sinta', time: '4 jam lalu', edited: true, text: 'Jalur Web Developer di sini enak, urutannya jelas dari HTML dulu.' },
          { who: 'Dewi', time: '3 jam lalu', text: 'Ada yang mau belajar bareng UI/UX tiap Sabtu pagi di perpustakaan?' },
          { who: 'Rizky', time: '1 jam lalu', reply: { who: 'Dewi', text: 'Ada yang mau belajar bareng UI/UX tiap Sabtu pagi di perpustakaan?' }, text: 'Ikut! Aku baru mulai belajar Figma.' }
        ],
        'umum-Pemrograman': [
          { who: 'Bima', time: 'Kemarin', text: 'Ada yang pernah error waktu npm install? Muncul tulisan permission denied.' },
          { who: 'Fajar (semester 5)', time: 'Kemarin', reply: { who: 'Bima', text: 'Ada yang pernah error waktu npm install? Muncul tulisan permission denied.' }, text: 'Coba jalankan terminal sebagai administrator, atau cek dulu folder proyeknya bukan di folder sistem.' }
        ],
        'umum-Karier & Lomba': [
          { who: 'Putri', time: '2 hari lalu', text: 'Ada yang tahu info magang untuk mahasiswa semester 5? Kalau bisa yang boleh remote.' },
          { who: 'Fajar (semester 5)', time: 'Kemarin', reply: { who: 'Putri', text: 'Ada yang tahu info magang untuk mahasiswa semester 5? Kalau bisa yang boleh remote.' }, text: 'Coba cek program magang di dinas kominfo dan startup lokal Tasikmalaya. Siapkan portofolio GitHub dulu.' },
          { who: 'Andi', time: '5 jam lalu', text: 'Ada yang mau satu tim ikut lomba desain UI tingkat mahasiswa bulan depan?' }
        ]
      },
      dText: '', replyTo: null, channel: 'Umum', editing: null, confirmDel: null, week: [20, 45, 0, 30, 60, 25, 40], streak: 4, toast: ''
    };
  }

  // =====================================================================
  // KONEKSI KE BACKEND (folder api/)
  // api('file.php')            -> mengambil data (GET)
  // api('file.php', {...})     -> mengirim data (POST, format JSON)
  // =====================================================================
  api(file, body) {
    var opt = body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), credentials: 'same-origin' } : { credentials: 'same-origin' };
    return fetch('api/' + file, opt)
      .then(function (r) { return r.json(); })
      .catch(function () { return { ok: false, pesan: 'Tidak bisa terhubung ke server. Pastikan Apache dan MySQL di XAMPP menyala.' }; });
  }

  // Mengambil ulang semua data milik mahasiswa yang sedang masuk (api/data.php).
  refresh() {
    var self = this;
    return this.api('data.php').then(function (d) {
      if (!d.ok) return d;
      self.paths = d.paths;
      self.setState({ user: d.user, myPaths: d.myPaths, active: d.active || self.state.active, done: d.done, scores: d.scores, week: d.week, streak: d.streak, discuss: d.discuss });
      return d;
    });
  }

  // Latar halaman paling luar ikut tema, supaya saat layar ditarik melewati batas tidak muncul warna hitam.
  syncBg() {
    var bg = this.state.dark ? 'linear-gradient(165deg, #0A140E 0%, #0E1F15 45%, #15180F 100%)' : 'linear-gradient(165deg, #E6EEDF 0%, #CFE0C8 40%, #EAE3D0 75%, #D9CCB1 100%)';
    if (this._bg === bg) return; this._bg = bg;
    var h = document.documentElement.style; h.background = bg; h.backgroundAttachment = 'fixed'; h.backgroundColor = this.state.dark ? '#0E1F15' : '#DCE6D4';
  }
  componentDidUpdate(prevProps, prevState) {
    this.syncBg();
    // Saat jalur aktif berganti (misalnya dari tab di peta), simpan ke server.
    var s = this.state;
    if (s.logged && s.active && s.active !== prevState.active && s.myPaths.indexOf(s.active) !== -1) {
      this.api('progres.php', { aksi: 'aktif', jalur: s.active });
    }
  }

  componentDidMount() {
    this.syncBg();
    var self = this;
    try { if (window.localStorage.getItem('sttcpath-theme') === 'dark') this.setState({ dark: true }); } catch (e) {}
    // Jika masih ada sesi login, langsung masuk ke beranda.
    this.refresh().then(function (d) { if (d.ok) self.setState({ logged: true, page: 'beranda', dark: d.dark }); });
    // Menit belajar dihitung dari lamanya halaman topik dibuka: dikirim setiap 1 menit.
    this._timer = setInterval(function () {
      var st = self.state;
      if (st.logged && st.page === 'topik' && document.visibilityState === 'visible') {
        self.api('progres.php', { aksi: 'menit', menit: 1 });
        var wk = st.week.slice(), o = { week: wk }; if (wk[6] === 0) o.streak = st.streak + 1; wk[6] += 1; self.setState(o); // menit pertama hari ini menambah streak
      }
    }, 60000);
    var me = this; this._pd = function (e) { me._lastPt = { x: e.clientX, y: e.clientY }; };
    // Menu "magnet": tombol menu sedikit tertarik ke arah kursor saat kursor mendekat.
    this._mag = function (e) {
      var els = document.querySelectorAll('.mag');
      for (var k = 0; k < els.length; k++) {
        var el = els[k], r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        var dx = e.clientX - cx, dy = e.clientY - cy, dist = Math.sqrt(dx * dx + dy * dy), reach = 110;
        if (dist < reach) { var f = (1 - dist / reach) * 0.22; el.style.setProperty('--tx', (dx * f).toFixed(1) + 'px'); el.style.setProperty('--ty', (dy * f).toFixed(1) + 'px'); }
        else if (el.style.getPropertyValue('--tx')) { el.style.setProperty('--tx', '0px'); el.style.setProperty('--ty', '0px'); }
      }
    };
    document.addEventListener('pointerdown', this._pd, true);
    this.enter(null, 'center');
  }
  // Intro: layar gelap + logo, lalu dasbor muncul lewat lensa melingkar yang membuka dari tengah.
  // Masuk tanpa logo: dari titik yang diklik, garis jalur melesat ke tengah layar,
  // halaman lama meredup-blur, lalu halaman baru terbuka seperti lensa dari ujung garis.
  enter(apply, opt) {
    // Animasi masuk dimatikan: langsung pindah halaman.
    clearTimeout(this._i1); clearTimeout(this._i2);
    if (apply) apply(); this.setState({ intro: 'done', trace: null }); this.startAnim(); return;
    var self = this, reduce = false;
    try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    clearTimeout(this._i1); clearTimeout(this._i2);
    if (reduce) { if (apply) apply(); this.setState({ intro: 'done', trace: null }); this.startAnim(); return; }
    var W = window.innerWidth || 1200, H = window.innerHeight || 800, sy = window.scrollY || 0;
    var p = this._lastPt || { x: W / 2, y: H * 0.6 };
    var x1 = W * 0.5, y1 = H * 0.42;
    if (opt === 'center') { this.setState({ intro: 'reveal', trace: null, origin: { x: x1, y: y1 + sy } }); this.startAnim(); this._i2 = setTimeout(function () { self.setState({ intro: 'done' }); }, 1450); return; }
    var dx = x1 - p.x, d = 'M ' + p.x.toFixed(0) + ' ' + p.y.toFixed(0) +
      ' C ' + (p.x + dx * 0.15).toFixed(0) + ' ' + (p.y - 220).toFixed(0) + ', ' + (p.x + dx * 0.45).toFixed(0) + ' ' + (y1 + 260).toFixed(0) + ', ' + (p.x + dx * 0.62).toFixed(0) + ' ' + ((p.y + y1) / 2).toFixed(0) +
      ' S ' + (x1 - 90).toFixed(0) + ' ' + (y1 - 150).toFixed(0) + ', ' + x1.toFixed(0) + ' ' + y1.toFixed(0);
    this.setState({ intro: 'trace', trace: { d: d, x0: p.x, y0: p.y, x1: x1, y1: y1 } });
    this._i1 = setTimeout(function () { if (apply) apply(); try { window.scrollTo(0, 0); } catch (e) {} self.setState({ intro: 'reveal', origin: { x: x1, y: y1 } }); self.startAnim(); }, 1050);
    this._i2 = setTimeout(function () { self.setState({ intro: 'done', trace: null }); }, 1050 + 1450);
  }
  // Pindah Masuk <-> Daftar: kartu form berputar keluar, lalu kartu baru berputar masuk dari sisi lain.
  authSwap(to) {
    var self = this, dir = to === 'register' ? 'fwd' : 'back';
    if (this.state.authOut) return;
    var reduce = false; try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    if (reduce) { this.setState({ page: to, lErr: '', rErr: '' }); return; }
    this.setState({ authOut: dir, authIn: null });
    clearTimeout(this._sw);
    this._sw = setTimeout(function () { self.setState({ page: to, lErr: '', rErr: '', authOut: null, authIn: dir }); }, 300);
  }
  // Angka bergulir seperti mesin slot: tiap digit adalah kolom 0-9 yang digeser ke atas.
  roll(val, base) {
    var col = []; for (var k = 0; k < 30; k++) col.push(k % 10);
    var txt = col.join('\n');
    return String(val).split('').map(function (ch, i) {
      if (/[0-9]/.test(ch)) return { txt: txt, wrap: 'display: inline-block; height: 1em; overflow: hidden; line-height: 1; vertical-align: -0.1em',
        col: 'display: block; white-space: pre; line-height: 1; text-align: center; --to: -' + (20 + Number(ch)) + 'em; animation: roll 1.3s cubic-bezier(.16,1,.3,1) both; animation-delay: ' + ((base || 0) + i * 90) + 'ms' };
      return { txt: ch, wrap: 'display: inline-block; line-height: 1', col: 'display: block' };
    });
  }
  componentWillUnmount() { document.removeEventListener('pointermove', this._mag); clearTimeout(this._sw); document.removeEventListener('pointerdown', this._pd, true); clearTimeout(this._i1); clearTimeout(this._i2); clearInterval(this._a); clearTimeout(this._t); clearTimeout(this._l); clearTimeout(this._o1); clearTimeout(this._o2); }
  startAnim() {
    var self = this, start = Date.now();
    clearInterval(this._a); this.setState({ anim: 0 });
    this._a = setInterval(function () { var t = Math.min(1, (Date.now() - start) / 800); self.setState({ anim: t }); if (t >= 1) clearInterval(self._a); }, 30);
  }
  // Pesan diskusi: balas, edit, dan hapus (khusus pesan milik sendiri).
  msgs(list, key) {
    var self = this, s = this.state, me = s.user.nama.split(' ')[0];
    var cut = function (t) { return t.length > 90 ? t.slice(0, 90) + '…' : t; };
    var focus = function () { setTimeout(function () { var el = document.getElementById('tanya'); if (el) el.focus(); }, 30); };
    return list.map(function (d, i) {
      var mine = d.mine !== undefined ? d.mine : d.who === me, del = !!d.deleted, id = key + '#' + i, ask = s.confirmDel === id;
      var ed = !!s.editing && s.editing.key === key && s.editing.idx === i;
      return { who: d.who, time: d.time + (d.edited && !del ? ' · diedit' : ''),
        text: del ? (mine ? 'Kamu menghapus pesan ini' : 'Pesan ini telah dihapus') : d.text,
        textStyle: 'margin: 0; font-size: 14px; ' + (del ? 'color: var(--muted); font-style: italic' : 'color: var(--text2)'),
        hasReply: !!d.reply && !del, replyWho: d.reply ? (d.reply.who === me ? 'Kamu' : d.reply.who) : '', replyText: d.reply ? cut(d.reply.text) : '',
        canReply: !del && !ask, canEdit: mine && !del && !ask, askDel: ask, replyAria: 'Balas pesan ' + d.who,
        onReply: function () { var o = { replyTo: { who: d.who, text: d.text, id: d.id }, confirmDel: null }; if (self.state.editing) { o.editing = null; o.dText = ''; } self.setState(o); focus(); },
        onEdit: function () { self.setState({ editing: { key: key, idx: i }, replyTo: null, confirmDel: null, dText: d.text }); focus(); },
        onDelete: function () { self.setState({ confirmDel: id }); },
        onCancelDel: function () { self.setState({ confirmDel: null }); },
        onConfirmDel: function () {
          var all = Object.assign({}, self.state.discuss), arr = (all[key] || []).slice();
          arr[i] = Object.assign({}, arr[i], { deleted: true }); all[key] = arr;
          var o = { discuss: all, confirmDel: null };
          if (self.state.editing && self.state.editing.key === key && self.state.editing.idx === i) { o.editing = null; o.dText = ''; }
          self.setState(o); self.flash('Pesan dihapus');
          self.api('diskusi.php', { aksi: 'hapus', id: d.id }).then(function () { self.refresh(); });
        },
        style: 'border-radius: 14px; padding: 10px 12px 4px; display: flex; flex-direction: column; gap: 4px; animation: riseIn 0.4s ease both; max-width: 88%; box-sizing: border-box; transition: box-shadow 0.25s; ' + (mine ? 'align-self: flex-end; background: var(--accentSoft)' : 'align-self: flex-start; background: var(--sunken)') + (ed ? '; box-shadow: 0 0 0 2px #E8A317' : '') };
    });
  }
  postMsg(key) {
    var st = this.state, txt = st.dText.trim(); if (!txt) return;
    var all = Object.assign({}, st.discuss), arr = (all[key] || []).slice();
    var self = this;
    if (st.editing && st.editing.key === key) {
      var target = arr[st.editing.idx];
      arr[st.editing.idx] = Object.assign({}, target, { text: txt, edited: true }); all[key] = arr;
      this.setState({ discuss: all, dText: '', editing: null }); this.flash('Pesan diperbarui');
      this.api('diskusi.php', { aksi: 'edit', id: target.id, isi: txt }).then(function () { self.refresh(); });
      return;
    }
    var msg = { who: st.user.nama.split(' ')[0], mine: true, time: 'Baru saja', text: txt }; if (st.replyTo) msg.reply = st.replyTo;
    arr.push(msg); all[key] = arr;
    var balasKe = st.replyTo && st.replyTo.id ? st.replyTo.id : null;
    this.setState({ discuss: all, dText: '', replyTo: null }); this.scrollChat();
    this.api('diskusi.php', { aksi: 'kirim', ruang: key, isi: txt, balas_ke: balasKe }).then(function (r) {
      if (!r.ok) self.flash(r.pesan || 'Pesan gagal dikirim');
      self.refresh().then(function () { self.scrollChat(); });
    });
  }
  scrollChat() { setTimeout(function () { var el = document.getElementById('chatbox'); if (el) el.scrollTop = el.scrollHeight; }, 60); }
  flash(msg) { this.setState({ toast: msg }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  pathOf(id) { return this.paths.filter(function (p) { return p.id === id; })[0]; }
  // Tab dengan penanda yang meluncur: lebar tiap tombol dihitung dari panjang labelnya.
  tabs(labels, idx) {
    var ws = labels.map(function (l) { return Math.round(30 + l.length * 7.7); }), left = 4;
    for (var k = 0; k < idx; k++) left += ws[k] + 4;
    return { ws: ws, ind: 'position: absolute; top: 4px; bottom: 4px; left: ' + left + 'px; width: ' + ws[idx] + 'px; border-radius: 999px; background: var(--nav-active); box-shadow: 0 6px 16px rgba(10, 30, 18, 0.2); transition: left 0.55s cubic-bezier(.34,1.35,.64,1), width 0.55s cubic-bezier(.34,1.35,.64,1), background-color 0.4s' };
  }
  tabBtn(on, w) { return 'position: relative; z-index: 1; width: ' + w + 'px; border: none; border-radius: 999px; padding: 8px 0; font-size: 14px; cursor: pointer; min-height: 38px; background: transparent; transition: color 0.35s; color: ' + (on ? 'var(--nav-active-text); font-weight: 600' : 'var(--text3)'); }
  tabAnim(i) { var t = this.state.tabTick || 0; if (!t) return ''; return 'animation: ' + (t % 2 ? 'tabInA' : 'tabInB') + ' 0.6s cubic-bezier(.16,1,.3,1) ' + (i * 70) + 'ms both; --dx: ' + ((this.state.tabDir || 1) * 50) + 'px;'; }
  seg(on) { return 'border: none; border-radius: 999px; padding: 8px 14px; font-size: 14px; cursor: pointer; min-height: 38px; transition: all 0.3s; ' + (on ? 'background: var(--nav-active); color: var(--nav-active-text); font-weight: 600' : 'background: transparent; color: var(--text3)'); }
  bar(pct, delay) { return 'display: block; height: 100%; border-radius: 999px; background: var(--accent); transform-origin: left; animation: growX 0.9s cubic-bezier(.2,.8,.2,1) both; animation-delay: ' + (delay || 0) + 'ms; width: ' + pct + '%'; }
  level(lv) {
    var names = ['', 'Mudah', 'Sedang', 'Sulit', 'Sangat sulit'];
    return { levelLabel: names[lv], bars: [0, 1, 2, 3].map(function (k) {
      return { style: 'display: block; width: 4px; border-radius: 2px; height: ' + (5 + k * 3) + 'px; background: ' + (k < lv ? 'var(--text)' : 'rgba(var(--ink-rgb), 0.18)') };
    }) };
  }
  statusOf(pid, i) { var d = this.state.done[pid] || 0; return i < d ? 'done' : i === d ? 'current' : 'locked'; }
  badge(st) {
    var b = 'font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 999px; ';
    if (st === 'done') return b + 'background: var(--accentSoft); color: var(--accentText)';
    if (st === 'current') return b + 'background: var(--warnSoft); color: var(--warn)';
    return b + 'background: var(--chip); color: var(--muted)';
  }

  // Animasi ganti tema: lingkaran membesar dari titik yang diklik.
  // (Bentuk lingkaran jauh lebih ringan daripada poligon bergelombang, jadi tidak patah-patah.)
  blobFrames(x, y) {
    var W = window.innerWidth, H = window.innerHeight, R = Math.ceil(Math.hypot(Math.max(x, W - x), Math.max(y, H - y)));
    return [
      { clipPath: 'circle(0px at ' + x + 'px ' + y + 'px)' },
      { clipPath: 'circle(' + R + 'px at ' + x + 'px ' + y + 'px)' }
    ];
  }

  switchTheme(d, e) {
    var self = this;
    try { window.localStorage.setItem('sttcpath-theme', d ? 'dark' : 'light'); } catch (err) {}
    if (this.state.logged) this.api('auth.php', { aksi: 'tema', tema: d ? 'gelap' : 'terang' });
    var reduce = false; try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (err) {}
    var x = e && e.clientX, y = e && e.clientY;
    if (!x && !y && e && e.currentTarget && e.currentTarget.getBoundingClientRect) { var r = e.currentTarget.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
    x = x || 120; y = y || 600;
    if (reduce) { this.setState({ dark: d }); return; }
    var frames = this.blobFrames(x, y);
    if (document.startViewTransition) {
      var vt = document.startViewTransition(function () { (window.dcFlushSync || function (f) { f(); })(function () { self.setState({ dark: d }); }); });
      vt.ready.then(function () { document.documentElement.animate(frames, { duration: 650, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' }); }).catch(function () {});
      return;
    }
    clearTimeout(this._o1); clearTimeout(this._o2);
    this.setState({ ov: { x: x, y: y, color: d ? '#0E1812' : '#DDE7D8', phase: 'grow' } });
    setTimeout(function () { var el = document.querySelector('[data-ov="1"]'); if (el && el.animate) el.animate(frames, { duration: 650, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' }); }, 20);
    this._o1 = setTimeout(function () { self.setState({ dark: d, ov: Object.assign({}, self.state.ov, { phase: 'fade' }) }); }, 660);
    this._o2 = setTimeout(function () { self.setState({ ov: null }); }, 1000);
  }

  renderVals() {
    var s = this.state, self = this;
    var ease = 1 - Math.pow(1 - s.anim, 3), cu = function (n) { return Math.round(n * ease); };
    var navKeys = ['beranda', 'jalur', 'peta', 'diskusi', 'progres'];
    var shownPage = s.leaving && s.pending ? s.pending : s.page;
    var activeKey = shownPage === 'topik' ? 'peta' : shownPage;
    var navIdx = Math.max(0, navKeys.indexOf(activeKey));
    var go = function (page, extra) {
      return function () {
        if (self.state.leaving) return;
        self.setState({ leaving: true, pending: page, navPrev: navIdx });
        clearTimeout(self._l);
        self._l = setTimeout(function () {
          var o = Object.assign({ page: page, leaving: false, pending: null, navPrev: navIdx, result: null, quizHint: false, dText: '', replyTo: null, editing: null, confirmDel: null }, extra || {});
          self.setState(o); self.startAnim(); self.scrollChat();
        }, 260);
      };
    };
    var col = s.collapsed;
    var ICON = { beranda: 'M3 11l9-8 9 8M5 9.5V20h5v-6h4v6h5V9.5', jalur: 'M4 19a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 5a2 2 0 1 0 4 0a2 2 0 1 0-4 0M8 19h6a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8h6',
      peta: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14', diskusi: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.4A8 8 0 1 1 21 12zM8 11h.01M12 11h.01M16 11h.01', progres: 'M4 20V10M10 20V4M16 20v-7M22 20H2' };
    var labelStyle = 'white-space: nowrap; overflow: hidden; text-align: left; transition: opacity 0.25s, max-width 0.45s cubic-bezier(.2,.8,.2,1); ' + (col ? 'opacity: 0; max-width: 0' : 'opacity: 1; max-width: 170px');
    var step = 108, n = navKeys.length, down = navIdx >= s.navPrev;
    var fast = '0.24s cubic-bezier(.4,0,.2,1)', slow = '0.48s cubic-bezier(.65,0,.35,1)';
    var pillStyle = 'position: absolute; top: 5px; bottom: 5px; left: ' + 'calc(5px + ' + (navIdx) + ' * (var(--nw, 104px) + 4px))' + '; right: ' + 'calc(5px + ' + (n - 1 - navIdx) + ' * (var(--nw, 104px) + 4px))' + '; border-radius: 999px; background: var(--nav-active); box-shadow: 0 6px 16px rgba(10, 30, 18, 0.18); transition: left ' + (down ? slow : fast) + ', right ' + (down ? fast : slow) + ', background-color 0.4s;';
    var navItems = [['beranda', 'Beranda'], ['jalur', 'Jalur'], ['peta', 'Peta'], ['diskusi', 'Diskusi'], ['progres', 'Progres']].map(function (d, i) {
      var on = i === navIdx;
      return { label: d[1], go: go(d[0]), current: on ? 'page' : 'false', enter: function () { if (self.state.navHover !== i) self.setState({ navHover: i, navHoverLast: i }); },
        style: 'position: relative; z-index: 1; width: var(--nw, 104px); height: 38px; padding: 0; border: none; border-radius: 999px; background: transparent; cursor: pointer; font-size: 14px; font-weight: ' + (on ? 600 : 500) + '; transition: color 0.35s; color: ' + (on ? 'var(--nav-active-text)' : 'var(--text3)') };
    });
    var sideBtn = 'display: flex; align-items: center; gap: 12px; width: 100%; height: 44px; padding: 0 14px; border: none; border-radius: 14px; background: transparent; cursor: pointer; font-size: 14px; font-weight: 500; color: var(--text3); text-align: left';

    // ---------- data turunan ----------
    var openTopic = function (pid, i) { return go('topik', { topic: { path: pid, idx: i }, active: pid, answers: {} }); };
    var pathView = function (p) {
      var d = s.done[p.id] || 0, total = p.topics.length, pct = Math.round(d / total * 100);
      var next = p.topics[d];
      return { id: p.id, name: p.name, prodi: p.prodi, total: total, done: d, pct: pct,
        doneText: d + ' dari ' + total + ' topik selesai', nextIdx: d < total ? d : total - 1,
        nextLabel: next ? 'Lanjutkan: ' + next.title : 'Jalur selesai, ulas lagi' };
    };
    var myPathRows = s.myPaths.map(function (pid, i) {
      var v = pathView(self.pathOf(pid));
      return { name: v.name, doneText: v.doneText, barStyle: self.bar(v.pct, i * 120), open: go('peta', { active: pid }) };
    });
    var act = s.myPaths.indexOf(s.active) !== -1 ? pathView(this.pathOf(s.active)) : (s.myPaths.length ? pathView(this.pathOf(s.myPaths[0])) : null);
    var allDone = s.myPaths.reduce(function (a, pid) { return a + (s.done[pid] || 0); }, 0);
    var scoreVals = Object.keys(s.scores).map(function (k) { return s.scores[k]; });
    var avg = scoreVals.length ? Math.round(scoreVals.reduce(function (a, b) { return a + b; }, 0) / scoreVals.length) : 0;
    var minutes = s.week.reduce(function (a, b) { return a + b; }, 0);
    var hariNama = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'], days = [0, 1, 2, 3, 4, 5, 6].map(function (i) { var t = new Date(); t.setDate(t.getDate() - (6 - i)); return hariNama[t.getDay()]; }), maxW = Math.max.apply(null, s.week.concat([10]));
    var weekBars = s.week.map(function (v, i) {
      return { val: v, day: days[i], style: 'width: 100%; max-width: 34px; border-radius: 10px 10px 4px 4px; transform-origin: bottom; animation: growY 0.8s cubic-bezier(.2,.8,.2,1) both; animation-delay: ' + (i * 60) + 'ms; height: ' + Math.max(4, Math.round(v / maxW * 100)) + 'px; background: ' + (i === 6 ? 'var(--accent)' : 'rgba(var(--accent-rgb), 0.3)') };
    });
    var circ = 2 * Math.PI * 56;
    var ringStyle = 'stroke: #FFFFFF; stroke-dasharray: ' + circ.toFixed(1) + '; stroke-dashoffset: ' + (circ * (1 - (act ? act.pct : 0) / 100 * ease)).toFixed(1) + ';';

    // ---------- jalur ----------
    var prodiList = ['Semua', 'Pengembangan', 'Desain', 'Data & AI', 'Jaringan'], prodiIdx = Math.max(0, prodiList.indexOf(s.prodiFilter)), prodiT = self.tabs(prodiList, prodiIdx);
    var prodiPills = prodiList.map(function (pr, k) {
      return { label: pr, active: s.prodiFilter === pr ? 'true' : 'false', style: self.tabBtn(k === prodiIdx, prodiT.ws[k]),
        pick: function () { if (self.state.prodiFilter === pr) return; self.setState({ prodiFilter: pr, tabTick: (self.state.tabTick || 0) + 1, tabDir: k > prodiIdx ? 1 : -1 }); } };
    });
    var iconCol = { web: '#1E8A4C', uiux: '#7C5CD6', data: '#2F7BD8', mobile: '#C9761A', ai: '#D14D72', net: '#3E6E8E' };
    var pathCards = this.paths.filter(function (p) { return s.prodiFilter === 'Semua' || p.cat === s.prodiFilter; }).map(function (p, i) {
      var v = pathView(p), mine = s.myPaths.indexOf(p.id) !== -1, mins = p.topics.reduce(function (a, t) { return a + t.minutes; }, 0);
      return { name: p.name, prodi: p.prodi, cat: p.cat, desc: p.desc, initial: p.name.charAt(0),
        meta: p.topics.length + ' topik · ±' + Math.round(mins / 60) + ' jam · ' + self.level(Math.min.apply(null, p.topics.map(function (t) { return t.lv; }))).levelLabel + ' → ' + self.level(Math.max.apply(null, p.topics.map(function (t) { return t.lv; }))).levelLabel,
        started: mine, barStyle: self.bar(v.pct, 200),
        iconStyle: 'width: 44px; height: 44px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 18px; color: #FFFFFF; background: ' + iconCol[p.id],
        cardStyle: 'background: var(--card); border-radius: 26px; padding: 20px; display: flex; flex-direction: column; gap: 12px; ' + (self.tabAnim(i) || 'animation: riseIn 0.5s cubic-bezier(.2,.8,.2,1) both; animation-delay: ' + (i * 70) + 'ms;') + ' ' + (mine ? 'outline: 2px solid rgba(var(--accent-rgb), 0.35); outline-offset: -2px' : ''),
        btnLabel: mine ? 'Buka peta (' + v.pct + '%)' : 'Mulai jalur ini',
        btnStyle: 'border: none; border-radius: 999px; padding: 12px 18px; font-size: 14px; font-weight: 700; cursor: pointer; min-height: 44px; ' + (mine ? 'background: var(--chip); color: var(--text)' : 'background: var(--accent); color: #FFFFFF'),
        action: mine ? go('peta', { active: p.id }) : function () {
          self.setState({ myPaths: self.state.myPaths.concat([p.id]), active: p.id });
          self.api('progres.php', { aksi: 'mulai', jalur: p.id }).then(function () { self.refresh(); });
          self.flash('Jalur ' + p.name + ' ditambahkan. Selamat belajar!');
          go('peta', { active: p.id })();
        } };
    });

    // ---------- peta ----------
    var pp = this.pathOf(act ? act.id : 'web'), pv0 = pathView(pp);
    var nodes = pp.topics.map(function (t, i) {
      var st = self.statusOf(pp.id, i), left = i % 2 === 0;
      var dotBg = st === 'done' ? 'var(--accent)' : st === 'current' ? '#E8A317' : 'var(--card)';
      var dotCol = st === 'locked' ? 'var(--muted)' : '#FFFFFF';
      var L = self.level(t.lv), dl = 250 + i * 150, sfx = (s.tabTick || 0) % 2 ? '2' : '';
      return { num: i + 1, dotClass: 'dot ' + (st === 'done' ? 'dot-done' : st === 'current' ? 'dot-cur' : 'dot-lock'), cardClass: 'pcard ' + (left ? 'l' : 'r'), title: t.title, short: t.short, minutes: t.minutes, levelLabel: L.levelLabel, bars: L.bars,
        statusLabel: st === 'done' ? 'Selesai' : st === 'current' ? 'Sedang dipelajari' : 'Terkunci', badgeStyle: self.badge(st),
        aria: 'Topik ' + (i + 1) + ': ' + t.title,
        open: openTopic(pp.id, i),
        rowStyle: 'position: relative; display: flex; justify-content: ' + (left ? 'flex-start' : 'flex-end') + '; perspective: 900px',
        dotStyle: 'position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 2; width: 40px; height: 40px; border-radius: 999px; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 15px; background: ' + dotBg + '; color: ' + dotCol + '; border: 3px solid var(--panel); --rd: ' + (dl + 450) + 'ms; animation: dotPop' + sfx + ' 0.6s cubic-bezier(.34,1.56,.64,1) ' + dl + 'ms both' + (st === 'current' ? ', breathe 2s ease-in-out ' + (dl + 600) + 'ms infinite' : st === 'locked' ? ', lockShine 3s ease-in-out ' + (dl + 600) + 'ms infinite' : '') + ';' + (st === 'locked' ? ' box-shadow: inset 0 0 0 1px rgba(var(--ink-rgb), 0.15);' : ''),
        cardStyle: 'width: calc(50% - 40px); min-width: 0; box-sizing: border-box; text-align: left; display: flex; flex-direction: column; gap: 6px; padding: 16px 18px; border-radius: 22px; cursor: pointer; font: inherit; color: var(--text); background: var(--card); border: ' + (st === 'current' ? '2px solid #E8A317' : '1px solid rgba(var(--ink-rgb), 0.06)') + '; ' + (st === 'locked' ? 'opacity: 0.6;' : '') + ' --wire: ' + (st === 'locked' ? 'rgba(var(--ink-rgb), 0.14)' : st === 'current' ? '#E8A317' : 'var(--accent)') + '; --wd: ' + (dl + 380) + 'ms; animation: ' + (left ? 'slideL' : 'slideR') + sfx + ' 0.75s cubic-bezier(.16,1,.3,1) ' + (dl + 120) + 'ms both' };
    });
    var trackPct = pp.topics.length > 1 ? Math.min(100, Math.round((s.done[pp.id] || 0) / (pp.topics.length - 1) * 100)) : 0;
    var pv = { name: pv0.name, doneText: pv0.doneText + ' · ' + pv0.prodi, pct: cu(pv0.pct), nodes: nodes,
      barStyle: self.bar(pv0.pct, 100),
      trackStyle: 'position: absolute; left: 50%; top: 0; width: 4px; margin-left: -2px; border-radius: 999px; background: linear-gradient(180deg, #1E8A4C 0%, #5FD394 50%, #1E8A4C 100%); background-size: 100% 200px; animation: flow 1.6s linear infinite; box-shadow: 0 0 12px rgba(30, 138, 76, 0.45); transition: height 1.4s cubic-bezier(.65,0,.35,1); height: ' + Math.round(trackPct * ease) + '%' };
    var pathIdx = Math.max(0, s.myPaths.indexOf(pp.id)), pathT = s.myPaths.length ? self.tabs(s.myPaths.map(function (pid) { return self.pathOf(pid).name; }), pathIdx) : { ws: [], ind: 'display: none' };
    var pathSwitch = s.myPaths.map(function (pid, k) {
      var on = k === pathIdx;
      return { label: self.pathOf(pid).name, active: on ? 'true' : 'false', style: self.tabBtn(on, pathT.ws[k]),
        pick: function () { if (on) return; self.setState({ active: pid, tabTick: (self.state.tabTick || 0) + 1, tabDir: k > pathIdx ? 1 : -1 }); self.startAnim(); } };
    });

    // ---------- beranda v2 ----------
    var nextT = act ? this.pathOf(act.id).topics[act.nextIdx] : null;
    var passed = scoreVals.filter(function (v) { return v >= 67; }).length;
    var heroStats = act ? [
      { value: act.done, label: 'topik selesai', digits: self.roll(act.done, 300) },
      { value: avg, label: 'rata-rata kuis', digits: self.roll(avg, 380) },
      { value: act.total - act.done, label: 'topik tersisa', digits: self.roll(act.total - act.done, 460) }] : [];
    var actPath = act ? this.pathOf(act.id) : null;
    var orbit = [];
    if (actPath) {
      var picks = [];
      for (var oi = Math.max(0, act.done - 2); oi < Math.min(actPath.topics.length, act.done + 1); oi++) picks.push(oi);
      var angles = [-150, -35, 70];
      orbit = picks.map(function (ti, k) {
        var a = angles[k] * Math.PI / 180, cx = 95 + 90 * Math.cos(a), cy = 95 + 90 * Math.sin(a), cur = ti === act.done;
        var t = actPath.topics[ti].title, ini = t.replace(/[^A-Za-z ]/g, '').split(' ').map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase();
        return { txt: ini, style: 'position: absolute; left: ' + (cx - 17).toFixed(1) + 'px; top: ' + (cy - 17).toFixed(1) + 'px; width: 34px; height: 34px; border-radius: 999px; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 800; animation: popIn 0.5s ' + (600 + k * 120) + 'ms both; box-shadow: 0 6px 16px rgba(0,0,0,0.15); ' + (cur ? 'background: #E8A317; color: #FFFFFF; border: 2px solid rgba(255,255,255,0.85)' : 'background: #FFFFFF; color: #13703D') };
      });
    }
    var now = new Date(), pad = function (x) { return (x < 10 ? '0' : '') + x; };
    var dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    var monNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    var dow = (now.getDay() + 6) % 7, monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dow);
    var calItems = nextT ? [
      { time: '08.00', title: 'Pelajari ' + nextT.title, sub: act.name + ' · ±' + nextT.minutes + ' menit', hasTag: true, tag: 'Hari ini', open: openTopic(act.id, act.nextIdx) },
      { time: '16.00', title: 'Kuis ' + nextT.title, sub: '3 soal · lulus jika 2 benar', hasTag: false, tag: '', open: openTopic(act.id, act.nextIdx) },
      { time: '20.00', title: 'Diskusi topik', sub: (s.discuss[act.id + '-' + act.nextIdx] || []).length + ' pesan di ' + nextT.title, hasTag: false, tag: '', open: openTopic(act.id, act.nextIdx) }] : [];
    var cal = { dayNum: pad(now.getDate()), dayName: dayNames[now.getDay()], sub: monNames[now.getMonth()] + ' ' + now.getFullYear() + ' · ' + calItems.length + ' target belajar', items: calItems,
      week: ['S', 'S', 'R', 'K', 'J', 'S', 'M'].map(function (l, k) {
        var d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + k), on = k === dow;
        return { l: l, n: d.getDate(), style: 'display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 7px 0; border-radius: 12px; font-size: 13px; ' + (on ? 'background: var(--accent); color: #FFFFFF; box-shadow: 0 8px 18px rgba(30,138,76,0.3)' : 'color: var(--text3)') };
      }) };
    var spark = function (arr) {
      var mx = Math.max.apply(null, arr.concat([1])), mn = Math.min.apply(null, arr);
      return arr.map(function (v, i) { return (2 + i * 70 / (arr.length - 1)).toFixed(1) + ',' + (27 - (v - mn) / Math.max(1, mx - mn) * 22).toFixed(1); }).join(' ');
    };
    var cum = []; s.week.reduce(function (a, b) { cum.push(a + b); return a + b; }, 0);
    var sparkCol = s.dark ? '#5FD394' : '#1E8A4C';
    var statDefs = [
      { label: 'Topik selesai', sub: 'di semua jalurmu', chip: 'Semua jalur', value: allDone, icon: 'M20 6L9 17l-5-5', series: cum },
      { label: 'Kuis dikerjakan', sub: passed + ' kuis lulus', chip: 'Kuis', value: scoreVals.length, icon: 'M9 11l3 3 8-8M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9', series: [1, 1, 2, 2, 2, 3, 3] },
      { label: 'Rata-rata nilai kuis', sub: 'batas lulus 67', chip: avg >= 67 ? 'Lulus' : 'Perlu diulang', value: avg, icon: 'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z', series: [55, 60, 58, 72, 70, 80, avg || 80], hi: true },
      { label: 'Progres jalur aktif', sub: act ? act.name : 'belum ada jalur', chip: act ? act.prodi : '-', value: (act ? act.pct : 0) + '%', icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', series: [0, 5, 10, 14, 20, 25, act ? act.pct : 0] }];
    var statCards = statDefs.map(function (d, i) {
      var hi = !!d.hi;
      return { label: d.label, sub: d.sub, chip: d.chip, value: d.value, icon: d.icon, digits: self.roll(d.value, 150 + i * 110), spark: spark(d.series),
        style: 'border-radius: 26px; padding: 18px; display: flex; flex-direction: column; gap: 8px; animation: riseIn 0.55s cubic-bezier(.2,.8,.2,1) both; animation-delay: ' + (120 + i * 80) + 'ms; ' + (hi
          ? 'color: #FFFFFF; background: linear-gradient(150deg, rgba(23, 128, 70, 0.95), rgba(72, 184, 120, 0.88)); box-shadow: inset 0 1px 0 rgba(255,255,255,0.35), 0 18px 40px rgba(30, 138, 76, 0.28)'
          : 'background: var(--card)'),
        iconWrap: 'width: 38px; height: 38px; border-radius: 999px; display: flex; align-items: center; justify-content: center; ' + (hi ? 'background: rgba(255,255,255,0.2)' : 'background: var(--sunken)'),
        chipStyle: 'font-size: 11px; font-weight: 700; padding: 4px 9px; border-radius: 999px; ' + (hi ? 'background: rgba(255,255,255,0.22); color: #FFFFFF' : 'background: var(--accentSoft); color: var(--accentText)'),
        subStyle: 'margin: 0; font-size: 12px; ' + (hi ? 'color: rgba(255,255,255,0.85)' : 'color: var(--muted)'),
        sparkStyle: 'stroke: ' + (hi ? '#FFFFFF' : sparkCol) };
    });
    var quickActions = [
      { title: nextT ? 'Lanjutkan ' + nextT.title : 'Pilih jalur pertama', sub: nextT ? 'Topik ' + (act.nextIdx + 1) + ' dari ' + act.total : 'Mulai dari sini', icon: 'M7 4l12 8-12 8z', go: act ? openTopic(act.id, act.nextIdx) : go('jalur') },
      { title: 'Buka peta belajar', sub: act ? act.name : 'Belum ada jalur', icon: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14', go: go('peta') },
      { title: 'Cek riwayat kuis', sub: scoreVals.length + ' kuis dikerjakan', icon: 'M4 20V10M10 20V4M16 20v-7M22 20H2', go: go('progres') }];

    // ---------- topik ----------
    var tref = s.topic || { path: pp.id, idx: pv0.nextIdx };
    var tpath = this.pathOf(tref.path), tt = tpath.topics[tref.idx], tst = this.statusOf(tpath.id, tref.idx);
    var key = tpath.id + '-' + tref.idx, hasQuiz = tt.quiz.length > 0, res = s.result;
    var kindCol = { Dokumentasi: '#2F7BD8', Video: '#D14B3F', Latihan: '#1E8A4C', Artikel: '#7C5CD6' };
    var questions = tt.quiz.map(function (q, qi) {
      var chosen = s.answers[qi];
      return { num: qi + 1, text: q.text, aria: 'Pilihan jawaban soal ' + (qi + 1),
        options: q.options.map(function (o, oi) {
          var picked = chosen === oi, correct = (res && res.kunci ? res.kunci[qi] : q.answer) === oi, b = 'border-radius: 14px; padding: 10px 14px; font-size: 14px; min-height: 44px; cursor: pointer; transition: all 0.25s; font-family: inherit; ';
          var st;
          if (res) st = correct ? 'background: var(--accentSoft); color: var(--accentText); border: 2px solid var(--accent); font-weight: 700' : picked ? 'background: var(--warnSoft); color: var(--warn); border: 2px solid #E8A317' : 'background: var(--sunken); color: var(--muted); border: 1px solid rgba(var(--ink-rgb), 0.06)';
          else st = picked ? 'background: var(--nav-active); color: var(--nav-active-text); border: 1px solid var(--nav-active); font-weight: 600' : 'background: var(--sunken); color: var(--text); border: 1px solid rgba(var(--ink-rgb), 0.08)';
          return { text: o, pressed: picked ? 'true' : 'false', disabled: !!res || tst === 'locked', style: b + st + (tst === 'locked' ? '; cursor: not-allowed; opacity: 0.6' : ''),
            pick: function () { var a = Object.assign({}, self.state.answers); a[qi] = oi; self.setState({ answers: a, quizHint: false }); } };
        }) };
    });
    var disc = s.discuss[key] || [];
    var TL = this.level(tt.lv);
    var tp = { levelLabel: TL.levelLabel, bars: TL.bars, pathName: tpath.name, title: tt.title, desc: tt.desc, why: tt.why, minutes: tt.minutes, num: tref.idx + 1, total: tpath.topics.length,
      statusLabel: tst === 'done' ? 'Selesai' : tst === 'current' ? 'Sedang dipelajari' : 'Terkunci', badgeStyle: this.badge(tst),
      locked: tst === 'locked', prevTitle: tref.idx > 0 ? tpath.topics[tref.idx - 1].title : '',
      materials: tt.materials.map(function (m) {
        return { title: m.title, kind: m.kind, source: m.source, dur: m.dur, kindShort: m.kind.charAt(0),
          iconStyle: 'width: 40px; height: 40px; border-radius: 12px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-weight: 800; color: #FFFFFF; background: ' + (kindCol[m.kind] || '#1E8A4C'),
          open: function () { if (m.url) window.open(m.url, '_blank', 'noopener'); else self.flash(m.kind === 'Latihan' ? 'Ini latihan mandiri: ' + m.title : 'Tautan materi "' + m.title + '" belum tersedia'); } };
      }),
      hasQuiz: hasQuiz, noQuiz: !hasQuiz, questions: questions,
      hasResult: !!res, resultText: res ? (res.pass ? 'Lulus! Benar ' + res.correct + ' dari ' + res.total + ' (nilai ' + res.score + '). ' + (res.unlocked ? 'Topik berikutnya sudah terbuka.' : '') : 'Benar ' + res.correct + ' dari ' + res.total + '. Pelajari lagi materinya lalu coba sekali lagi.') : '',
      resultStyle: res ? ('border-radius: 16px; padding: 14px 16px; font-weight: 600; animation: popIn 0.4s ease both; ' + (res.pass ? 'background: var(--accentSoft); color: var(--accentText)' : 'background: var(--warnSoft); color: var(--warn)')) : '',
      canSubmit: !res && tst !== 'locked', canRetry: !!res && !res.pass, canNext: !!res && res.pass && tref.idx < tpath.topics.length - 1,
      quizHint: s.quizHint, canMark: tst === 'current',
      discussion: self.msgs(disc, key), discussCount: disc.length, noDiscussion: disc.length === 0,
      mini: tpath.topics.map(function (t, i) {
        var st = self.statusOf(tpath.id, i), on = i === tref.idx;
        return { title: (i + 1) + '. ' + t.title, lvl: self.level(t.lv).levelLabel, open: openTopic(tpath.id, i),
          dot: 'width: 10px; height: 10px; border-radius: 999px; flex-shrink: 0; background: ' + (st === 'done' ? 'var(--accent)' : st === 'current' ? '#E8A317' : 'rgba(var(--ink-rgb), 0.2)'),
          style: 'display: flex; align-items: center; gap: 10px; text-align: left; border: none; border-radius: 12px; padding: 9px 12px; font-size: 14px; cursor: pointer; font-family: inherit; min-height: 40px; ' + (on ? 'background: var(--nav-active); color: var(--nav-active-text); font-weight: 700' : 'background: transparent; color: var(--text2)') };
      }) };
    var completeTopic = function (score) {
      var st = self.state, d = st.done[tpath.id] || 0, unlocked = false, o = {};
      if (tref.idx === d) { var nd = Object.assign({}, st.done); nd[tpath.id] = d + 1; o.done = nd; unlocked = d + 1 < tpath.topics.length; }
      var wk = st.week.slice(); wk[6] += tt.minutes > 60 ? 30 : 20; o.week = wk;
      if (score !== null) { var sc = Object.assign({}, st.scores); sc[key] = Math.max(score, sc[key] || 0); o.scores = sc; }
      self.setState(o);
      return unlocked;
    };

    // ---------- progres ----------
    var quizHistory = Object.keys(s.scores).map(function (k) {
      var parts = k.split('-'), p = self.pathOf(parts[0]), t = p.topics[+parts[1]], sc = s.scores[k];
      return { title: t.title, path: p.name, score: sc, scoreStyle: 'font-weight: 800; font-size: 16px; padding: 6px 12px; border-radius: 999px; ' + (sc >= 67 ? 'background: var(--accentSoft); color: var(--accentText)' : 'background: var(--warnSoft); color: var(--warn)') };
    });

    // ---------- tema ----------
    var switchTrack = 'margin-left: auto; flex-shrink: 0; position: relative; width: 38px; height: 22px; border-radius: 999px; transition: background-color 0.4s, opacity 0.25s; background: ' + (s.dark ? 'var(--accent)' : 'rgba(var(--ink-rgb), 0.18)') + (col ? '; opacity: 0; width: 0' : '');
    var switchKnob = 'position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 999px; background: #FFFFFF; box-shadow: 0 2px 6px rgba(0,0,0,0.2); transition: transform 0.5s cubic-bezier(.34,1.56,.64,1); transform: translateX(' + (s.dark ? 16 : 0) + 'px)';
    var themeKnob = 'position: absolute; left: 4px; top: 4px; width: 40px; height: 40px; border-radius: 999px; background: var(--nav-active); transition: transform 0.55s cubic-bezier(.16,1,.3,1), background-color 0.4s; transform: translateY(' + (s.dark ? 42 : 0) + 'px);';
    var tBtn = function (on) { return 'position: relative; z-index: 1; width: 40px; height: 40px; border: none; border-radius: 999px; background: transparent; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: color 0.3s; color: ' + (on ? 'var(--nav-active-text)' : 'var(--faint)'); };

    var doLogin = function () {
      var st = self.state;
      if (!st.lEmail.trim() || !st.lPass) { self.setState({ lErr: 'Isi email kampus atau NIM dan kata sandi dulu.' }); return; }
      self.setState({ lErr: '' });
      // Cek email/NIM dan kata sandi ke server (api/auth.php).
      self.api('auth.php', { aksi: 'masuk', login: st.lEmail.trim(), password: st.lPass }).then(function (r) {
        if (!r.ok) { self.setState({ lErr: r.pesan || 'Email/NIM atau kata sandi salah.' }); return; }
        self.refresh().then(function (d) {
          self.enter(function () { self.setState({ logged: true, page: 'beranda', lPass: '', lOk: '', topic: null, dark: d.ok ? d.dark : self.state.dark }); });
        });
      });
    };
    var setR = function (f) { return function (e) { var o = {}; o[f] = e.target.value; self.setState({ r: Object.assign({}, self.state.r, o), rErr: '' }); }; };
    var h = new Date().getHours(), first = s.user.nama.split(' ')[0];
    var greet = (h < 11 ? 'Selamat pagi' : h < 15 ? 'Selamat siang' : h < 18 ? 'Selamat sore' : 'Selamat malam') + ', ' + first;
    var sendDiscuss = function () { self.postMsg(key); };

    // ---------- diskusi umum ----------
    var meName0 = s.user.nama.split(' ')[0];
    var mapMsgs = function (list) {
      return list.map(function (d) {
        var mine = d.mine !== undefined ? d.mine : d.who === meName0, cut = function (t) { return t.length > 90 ? t.slice(0, 90) + '…' : t; };
        return { who: d.who, time: d.time, text: d.text, hasReply: !!d.reply, replyWho: d.reply ? (d.reply.who === meName0 ? 'Kamu' : d.reply.who) : '', replyText: d.reply ? cut(d.reply.text) : '',
          replyAria: 'Balas pesan ' + d.who,
          onReply: function () { self.setState({ replyTo: { who: d.who, text: d.text, id: d.id } }); setTimeout(function () { var el = document.getElementById('tanya'); if (el) el.focus(); }, 30); },
          style: 'border-radius: 14px; padding: 10px 12px 4px; display: flex; flex-direction: column; gap: 4px; animation: riseIn 0.4s ease both; max-width: 88%; box-sizing: border-box; ' + (mine ? 'align-self: flex-end; background: var(--accentSoft)' : 'align-self: flex-start; background: var(--sunken)') };
      });
    };
    var chans = [['Umum', 'Obrolan seputar belajar dan kuliah'], ['Pemrograman', 'Tanya error dan kode'], ['Karier & Lomba', 'Info magang, lomba, dan sertifikasi']];
    var chName = s.channel || 'Umum', gList = s.discuss['umum-' + chName] || [];
    var gc = { name: chName, desc: chans.filter(function (c) { return c[0] === chName; })[0][1], count: gList.length, messages: self.msgs(gList, 'umum-' + chName), empty: gList.length === 0 };
    var chanIdx = Math.max(0, chans.map(function (c) { return c[0]; }).indexOf(chName)), chanT = self.tabs(chans.map(function (c) { return c[0]; }), chanIdx);
    var channelPills = chans.map(function (c, k) {
      var on = k === chanIdx;
      return { label: c[0], active: on ? 'true' : 'false', style: self.tabBtn(on, chanT.ws[k]),
        pick: function () { if (on) return; self.setState({ channel: c[0], replyTo: null, editing: null, confirmDel: null, dText: '', tabTick: (self.state.tabTick || 0) + 1, tabDir: k > chanIdx ? 1 : -1 }); self.scrollChat(); } };
    });
    var sendGeneral = function () { self.postMsg('umum-' + (self.state.channel || 'Umum')); };
    var hotTopics = Object.keys(s.discuss).filter(function (k) { return k.indexOf('umum-') !== 0 && s.discuss[k].length; }).map(function (k) {
      var parts = k.split('-'), p = self.pathOf(parts[0]), t = p.topics[+parts[1]];
      return { title: t.title, path: p.name, count: s.discuss[k].length + ' pesan', open: openTopic(parts[0], +parts[1]) };
    });

    return {
      rootStyle: (s.dark
        ? '--panel: #0E1812; --card: rgba(20, 30, 24, 0.55); --sunken: rgba(255, 255, 255, 0.06); --text: #EEF3EF; --text2: #D0D9D3; --text3: #C3CDC6; --muted: #9DAAA2; --faint: #84918A; --ink-rgb: 238, 243, 239; --accent: #1E8A4C; --accent-rgb: 30, 138, 76; --accentText: #6FD99E; --accentSoft: rgba(30, 138, 76, 0.24); --warn: #FBBF24; --warnSoft: rgba(251, 191, 36, 0.14); --chip: rgba(255, 255, 255, 0.08); --sk1: rgba(255,255,255,0.05); --sk2: rgba(255,255,255,0.1); --nav-active: #FFFFFF; --nav-active-text: #0B130E; --glassEdge: rgba(255, 255, 255, 0.08); --glassLine: rgba(255, 255, 255, 0.08); --sideActive: rgba(255, 255, 255, 0.13); --sideActiveText: #FFFFFF; '
        : '--panel: #DDE7D8; --card: rgba(255, 255, 255, 0.46); --sunken: rgba(255, 255, 255, 0.5); --text: #0F1F16; --text2: #2C3B32; --text3: #33443A; --muted: #52625A; --faint: #6B7A72; --ink-rgb: 15, 31, 22; --accent: #1E8A4C; --accent-rgb: 30, 138, 76; --accentText: #13703D; --accentSoft: rgba(30, 138, 76, 0.14); --warn: #8A4B06; --warnSoft: rgba(254, 243, 199, 0.85); --chip: rgba(255, 255, 255, 0.6); --sk1: rgba(255,255,255,0.4); --sk2: rgba(255,255,255,0.7); --nav-active: #0F1F16; --nav-active-text: #FFFFFF; --glassEdge: rgba(255, 255, 255, 0.75); --glassLine: rgba(255, 255, 255, 0.55); --sideActive: rgba(255, 255, 255, 0.9); --sideActiveText: #0F1F16; ') +
        "background-color: #070B08; position: relative; min-height: 100vh; color: var(--text); font-family: 'Inter', system-ui, sans-serif; font-size: 15px; line-height: 1.5; overflow-x: hidden",
      showStage: true,
      showTrace: !!s.trace, traceD: s.trace ? s.trace.d : '', traceX0: s.trace ? s.trace.x0 : 0, traceY0: s.trace ? s.trace.y0 : 0, traceX1: s.trace ? s.trace.x1 : 0, traceY1: s.trace ? s.trace.y1 : 0,
      traceWrap: 'position: fixed; inset: 0; z-index: 90; pointer-events: none; transition: opacity 0.7s 0.15s ease; opacity: ' + (s.intro === 'trace' ? 1 : 0),
      stageStyle: 'position: relative; z-index: 1; min-height: 100vh; --ox: ' + (s.origin ? s.origin.x.toFixed(0) + 'px' : '50%') + '; --oy: ' + (s.origin ? s.origin.y.toFixed(0) + 'px' : '50vh') + '; transform-origin: var(--ox) var(--oy); ' +
        (s.intro === 'trace' ? 'filter: blur(10px) brightness(0.45) saturate(1.3); transform: scale(0.97); transition: filter 0.7s cubic-bezier(.4,0,.2,1), transform 0.7s cubic-bezier(.4,0,.2,1)' : s.intro === 'reveal' ? 'animation: lensAt 1.35s cubic-bezier(.65,0,.25,1) both' : ''),
      bgStyle: 'position: absolute; inset: 0; overflow: hidden; z-index: 0; transition: background 0.5s; background: ' + (s.dark
        ? 'linear-gradient(165deg, #0A140E 0%, #0E1F15 45%, #15180F 100%)'
        : 'linear-gradient(165deg, #E6EEDF 0%, #CFE0C8 40%, #EAE3D0 75%, #D9CCB1 100%)'),
      blobs: (s.dark
        ? [['#1F6B3E', 0.5, 680, '-10%', '-12%', 'drift1 22s'], ['#3A3220', 0.45, 560, '62%', '-14%', 'drift2 26s'], ['#0F4226', 0.6, 760, '4%', '55%', 'drift3 24s'], ['#3B2F1C', 0.35, 560, '70%', '62%', 'drift1 28s'], ['#1A5233', 0.35, 420, '40%', '30%', 'drift2 20s']]
        : [['#93C792', 0.75, 680, '-10%', '-12%', 'drift1 22s'], ['#FFF5DC', 0.95, 560, '62%', '-14%', 'drift2 26s'], ['#6FA474', 0.5, 760, '4%', '55%', 'drift3 24s'], ['#D8C097', 0.6, 560, '70%', '62%', 'drift1 28s'], ['#C2E3C5', 0.55, 420, '40%', '30%', 'drift2 20s']]
      ).map(function (b) { return 'position: absolute; left: ' + b[3] + '; top: ' + b[4] + '; width: ' + b[2] + 'px; height: ' + b[2] + 'px; border-radius: 999px; background: ' + b[0] + '; opacity: ' + b[1] + '; filter: blur(80px); animation: ' + b[5] + ' ease-in-out infinite alternate'; }),
      fadeFlag: s.fade ? 'on' : 'off',

      isAuth: !s.logged, isLogin: !s.logged && s.page !== 'register', isRegister: !s.logged && s.page === 'register', loggedIn: s.logged,
      lEmail: s.lEmail, lPass: s.lPass, lErr: s.lErr, hasLErr: !!s.lErr, lOk: s.lOk, hasLOk: !!s.lOk && !s.lErr,
      onLEmail: function (e) { self.setState({ lEmail: e.target.value, lErr: '' }); },
      onLPass: function (e) { self.setState({ lPass: e.target.value, lErr: '' }); },
      loginKey: function (e) { if (e.key === 'Enter') doLogin(); },
      doLogin: doLogin,
      goRegister: function () { self.setState({ lOk: '' }); self.authSwap('register'); },
      goLogin: function () { self.authSwap('login'); },
      ainClass: 'ain ' + (s.authOut ? (s.authOut === 'fwd' ? 'reg' : 'log') : (s.page === 'register' ? 'reg' : (s.authIn ? 'log' : ''))),
      fcardClass: 'fcard' + (s.authOut ? ' out-' + s.authOut : '') + (s.authIn ? ' in-' + s.authIn : ''),
      r: s.r, rErr: s.rErr, hasRErr: !!s.rErr,
      rNama: setR('nama'), rNim: setR('nim'), rProdi: setR('prodi'), rEmail: setR('email'), rPass: setR('pass'),
      doRegister: function () {
        var x = self.state.r;
        if (!x.nama.trim()) { self.setState({ rErr: 'Nama lengkap wajib diisi.' }); return; }
        if (!/^[0-9]{6,}$/.test(x.nim.trim())) { self.setState({ rErr: 'NIM harus angka, minimal 6 digit.' }); return; }
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x.email.trim())) { self.setState({ rErr: 'Email kampus belum valid.' }); return; }
        if (x.pass.length < 8) { self.setState({ rErr: 'Kata sandi minimal 8 karakter.' }); return; }
        // Simpan akun ke server (api/auth.php).
        self.api('auth.php', { aksi: 'daftar', nama: x.nama.trim(), nim: x.nim.trim(), prodi: x.prodi, email: x.email.trim(), password: x.pass }).then(function (r) {
          if (!r.ok) { self.setState({ rErr: r.pesan || 'Pendaftaran gagal.' }); return; }
          // Akun dibuat: kembali ke halaman masuk dengan email terisi dan pesan berhasil.
          self.setState({ lEmail: x.email.trim(), lPass: '', lOk: 'Akun berhasil dibuat. Silakan masuk dengan email kampus atau NIM.', r: { nama: '', nim: '', prodi: 'Informatika', email: '', pass: '' } });
          self.authSwap('login');
        });
      },
      logout: function () {
        self.api('auth.php', { aksi: 'keluar' });
        self.enter(function () { self.setState({ logged: false, page: 'login', lPass: '', topic: null }); });
      },

      navItems: navItems, pillStyle: pillStyle,
      navLeave: function () { if (self.state.navHover != null) self.setState({ navHover: null }); },
      navGhost: (function () { var hv = s.navHover, at = hv != null ? hv : (s.navHoverLast != null ? s.navHoverLast : navIdx); return 'position: absolute; top: 5px; bottom: 5px; left: ' + 'calc(5px + ' + (at) + ' * (var(--nw, 104px) + 4px))' + '; right: ' + 'calc(5px + ' + (n - 1 - at) + ' * (var(--nw, 104px) + 4px))' + '; border-radius: 999px; background: rgba(var(--accent-rgb), 0.16); box-shadow: inset 0 0 0 1px rgba(var(--accent-rgb), 0.25); transition: left 0.4s cubic-bezier(.34,1.3,.64,1), right 0.4s cubic-bezier(.34,1.3,.64,1), opacity 0.3s, scale 0.3s; opacity: ' + (hv != null && hv !== navIdx ? 1 : 0) + '; scale: ' + (hv != null && hv !== navIdx ? 1 : 0.85); })(),
      sideStyle: 'position: sticky; top: 18px; z-index: 5; flex-shrink: 0; box-sizing: border-box; height: calc(100vh - 36px); max-height: 940px; min-height: 640px; display: flex; flex-direction: column; gap: 4px; padding: 14px; border-radius: 28px; background: var(--card); transition: width 0.5s cubic-bezier(.2,.8,.2,1); width: ' + (col ? 76 : 248) + 'px',
      sideLabel: labelStyle + '; line-height: 1.2', sideLabelFlex: labelStyle + '; flex: 1 1 auto',
      sideSection: 'margin: 12px 0 2px 14px; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; color: var(--faint); white-space: nowrap; overflow: hidden; height: 16px; transition: opacity 0.25s; opacity: ' + (col ? 0 : 1),
      chevStyle: 'stroke: currentColor; transition: transform 0.45s cubic-bezier(.34,1.56,.64,1); transform: rotate(' + (col ? 180 : 0) + 'deg)',
      toggleSide: function () { self.setState({ collapsed: !self.state.collapsed }); },
      sideToggleLabel: col ? 'Lebarkan menu' : 'Ciutkan menu',
      switchTrack: switchTrack, switchKnob: switchKnob, isDark: s.dark, isLight: !s.dark,
      toggleTheme: function (e) { self.switchTheme(!self.state.dark, e); },
      goProgres: go('progres'),
      todayText: dayNames[now.getDay()] + ', ' + now.getDate() + ' ' + monNames[now.getMonth()],
      crumb: { beranda: 'Beranda', jalur: 'Jalur belajar', peta: 'Peta belajar', topik: 'Topik', diskusi: 'Diskusi umum', progres: 'Progres' }[s.page] || 'Beranda',
      mainStyle: 'flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 20px; padding-bottom: 40px; ' + (s.leaving ? 'animation: blurOut 0.26s cubic-bezier(.4,0,1,1) forwards; pointer-events: none' : ''),
      heroStats: heroStats, orbit: orbit, cal: cal, statCards: statCards, quickActions: quickActions,
      meName: s.user.nama, meInitial: s.user.nama.charAt(0), meProdi: s.user.prodi, streak: s.streak,
      themeKnob: themeKnob, lightBtn: tBtn(!s.dark), darkBtn: tBtn(s.dark),
      lightPressed: s.dark ? 'false' : 'true', darkPressed: s.dark ? 'true' : 'false',
      setLight: function (e) { if (self.state.dark) self.switchTheme(false, e); },
      setDark: function (e) { if (!self.state.dark) self.switchTheme(true, e); },
      hasOverlay: !!s.ov,
      overlayStyle: s.ov ? 'position: fixed; inset: 0; z-index: 60; pointer-events: none; clip-path: circle(0px at ' + s.ov.x + 'px ' + s.ov.y + 'px); background: ' + s.ov.color + '; transition: opacity 0.35s ease; opacity: ' + (s.ov.phase === 'fade' ? 0 : 1) + ';' : '',

      isBeranda: s.logged && s.page === 'beranda', isJalur: s.logged && s.page === 'jalur',
      isPeta: s.logged && s.page === 'peta', isTopik: s.logged && s.page === 'topik', isProgres: s.logged && s.page === 'progres', isDiskusi: s.logged && s.page === 'diskusi',
      goPeta: go('peta'), goJalur: go('jalur'),
      continueLearning: act ? openTopic(act.id, act.nextIdx) : go('jalur'),

      greeting: greet, homeSub: act ? 'Kamu sudah ' + act.pct + '% di jalur ' + act.name + '. Lanjutkan sedikit lagi hari ini.' : 'Mulai dengan memilih jalur yang ingin kamu pelajari.',
      hasActive: !!act, noActive: !act,
      act: act ? Object.assign({}, act, { chip: 'Jalur aktif · ' + act.prodi + ' · Topik ' + (act.nextIdx + 1) + ' dari ' + act.total, nextTitle: nextT ? nextT.title : '-' }) : { name: '', prodi: '', doneText: '', nextLabel: '', chip: '', nextTitle: '' }, cuPct: cu(act ? act.pct : 0), ringStyle: ringStyle,
      rDone: self.roll(allDone, 200), rAvg: self.roll(avg, 280), rMin: self.roll(minutes, 360), rPaths: self.roll(s.myPaths.length, 440),
      cuDone: cu(allDone), cuAvg: cu(avg), cuMinutes: cu(minutes), cuPaths: cu(s.myPaths.length), cuQuizzes: cu(scoreVals.length),
      myPathRows: myPathRows, noPaths: myPathRows.length === 0, weekBars: weekBars,

      prodiPills: prodiPills, prodiInd: prodiT.ind, pathCards: pathCards,
      pv: pv, pathSwitch: pathSwitch, pathInd: pathT.ind, petaAnim: self.tabAnim(0),

      tp: tp,
      submitQuiz: function () {
        var st = self.state;
        if (Object.keys(st.answers).length < tt.quiz.length) { self.setState({ quizHint: true }); return; }
        var jawaban = tt.quiz.map(function (q, i) { return st.answers[i]; });
        // Jawaban diperiksa di server (api/kuis.php), bukan di browser.
        self.api('kuis.php', { jalur: tpath.id, no: tref.idx, jawaban: jawaban }).then(function (r) {
          if (!r.ok) { self.flash(r.pesan || 'Kuis gagal diperiksa'); return; }
          self.setState({ result: { correct: r.correct, total: r.total, score: r.score, pass: r.pass, unlocked: r.unlocked, kunci: r.kunci } });
          self.flash(r.pass ? 'Topik ' + tt.title + ' selesai!' : 'Belum lulus, coba lagi ya');
          self.refresh();
        });
      },
      retryQuiz: function () { self.setState({ result: null, answers: {} }); },
      markDone: function () {
        self.api('progres.php', { aksi: 'selesai', jalur: tpath.id, no: tref.idx }).then(function (r) {
          if (!r.ok) { self.flash(r.pesan || 'Gagal menandai topik'); return; }
          self.flash('Topik ' + tt.title + ' ditandai selesai' + (r.unlocked ? ', topik berikutnya terbuka' : ''));
          self.refresh();
        });
      },
      goNextTopic: openTopic(tpath.id, Math.min(tref.idx + 1, tpath.topics.length - 1)),
      dText: s.dText, onDText: function (e) { self.setState({ dText: e.target.value }); },
      discussKey: function (e) { if (e.key === 'Enter') sendDiscuss(); if (e.key === 'Escape') self.setState({ replyTo: null, editing: null, dText: self.state.editing ? '' : self.state.dText }); }, sendDiscuss: sendDiscuss,
      hasReplyTo: !!s.replyTo, replyWho: s.replyTo ? s.replyTo.who : '', replyText: s.replyTo ? (s.replyTo.text.length > 90 ? s.replyTo.text.slice(0, 90) + '…' : s.replyTo.text) : '',
      cancelReply: function () { self.setState({ replyTo: null }); },

      quizHistory: quizHistory, noHistory: quizHistory.length === 0,

      gc: gc, channelPills: channelPills, chanInd: chanT.ind, chanHead: self.tabAnim(0), chanBody: self.tabAnim(1), sendGeneral: sendGeneral, hotTopics: hotTopics, goDiskusi: go('diskusi'),
      generalKey: function (e) { if (e.key === 'Enter') sendGeneral(); if (e.key === 'Escape') self.setState({ replyTo: null, editing: null, dText: self.state.editing ? '' : self.state.dText }); },
      isEditing: !!s.editing, sendLabel: s.editing ? 'Simpan' : 'Kirim',
      cancelEdit: function () { self.setState({ editing: null, dText: '' }); },
      hasToast: !!s.toast, toast: s.toast
    };
  }
}

window.Component = Component;
