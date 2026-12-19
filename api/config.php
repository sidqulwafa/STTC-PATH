<?php
// =====================================================================
// PENGATURAN KONEKSI DATABASE
// Sesuaikan jika pengaturan MySQL di XAMPP kalian berbeda.
// Bawaan XAMPP: user "root" tanpa kata sandi.
// =====================================================================
const DB_HOST = '127.0.0.1';
const DB_NAME = 'sttc_path';
const DB_USER = 'root';
const DB_PASS = '';

// Zona waktu Indonesia bagian barat, dipakai untuk tanggal & jam.
date_default_timezone_set('Asia/Jakarta');
