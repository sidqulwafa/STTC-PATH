<?php
// =====================================================================
// AKUN: daftar (UC-01), masuk (UC-02), keluar (UC-12), simpan tema (UC-11)
// Dipanggil dengan POST berisi JSON, misalnya { "aksi": "masuk", ... }
// =====================================================================
require_once __DIR__ . '/db.php';

$in = masukan();
$aksi = $in['aksi'] ?? '';

// ---------- Masuk dengan email kampus atau NIM ----------
if ($aksi === 'masuk') {
    $login = trim($in['login'] ?? '');
    $sandi = (string) ($in['password'] ?? '');
    if ($login === '' || $sandi === '') {
        balas(['ok' => false, 'pesan' => 'Isi email kampus atau NIM dan kata sandi dulu.'], 422);
    }
    $u = q('SELECT * FROM users WHERE email = ? OR nim = ?', [$login, $login])->fetch();
    if (!$u || !password_verify($sandi, $u['password_hash'])) {
        balas(['ok' => false, 'pesan' => 'Email/NIM atau kata sandi salah.'], 401);
    }
    session_regenerate_id(true);
    $_SESSION['id_user'] = (int) $u['id_user'];
    balas(['ok' => true]);
}

// ---------- Daftar akun baru ----------
if ($aksi === 'daftar') {
    $nama = trim($in['nama'] ?? '');
    $nim = trim($in['nim'] ?? '');
    $prodi = trim($in['prodi'] ?? 'Informatika') ?: 'Informatika';
    $email = strtolower(trim($in['email'] ?? ''));
    $sandi = (string) ($in['password'] ?? '');

    if ($nama === '') balas(['ok' => false, 'pesan' => 'Nama lengkap wajib diisi.'], 422);
    if (!preg_match('/^[0-9]{6,15}$/', $nim)) balas(['ok' => false, 'pesan' => 'NIM harus angka, minimal 6 digit.'], 422);
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) balas(['ok' => false, 'pesan' => 'Email kampus belum valid.'], 422);
    if (strlen($sandi) < 8) balas(['ok' => false, 'pesan' => 'Kata sandi minimal 8 karakter.'], 422);
    if (q('SELECT 1 FROM users WHERE email = ?', [$email])->fetchColumn()) balas(['ok' => false, 'pesan' => 'Email sudah terdaftar.'], 409);
    if (q('SELECT 1 FROM users WHERE nim = ?', [$nim])->fetchColumn()) balas(['ok' => false, 'pesan' => 'NIM sudah terdaftar.'], 409);

    // Kata sandi disimpan dalam bentuk hash (NFR-005), tidak pernah disimpan apa adanya.
    q('INSERT INTO users (nama, nim, email, prodi, password_hash, tema, dibuat_pada) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [$nama, $nim, $email, $prodi, password_hash($sandi, PASSWORD_DEFAULT), 'terang', sekarang()]);
    // Setelah daftar, mahasiswa diarahkan ke halaman masuk (tidak langsung masuk otomatis).
    balas(['ok' => true, 'pesan' => 'Akun berhasil dibuat. Silakan masuk.']);
}

// ---------- Keluar ----------
if ($aksi === 'keluar') {
    $_SESSION = [];
    session_destroy();
    balas(['ok' => true]);
}

// ---------- Simpan pilihan tema (terang / gelap) ----------
if ($aksi === 'tema') {
    $id = wajib_masuk();
    $tema = ($in['tema'] ?? '') === 'gelap' ? 'gelap' : 'terang';
    q('UPDATE users SET tema = ? WHERE id_user = ?', [$tema, $id]);
    balas(['ok' => true]);
}

balas(['ok' => false, 'pesan' => 'Aksi tidak dikenal.'], 400);
