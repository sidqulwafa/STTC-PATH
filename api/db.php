<?php
// =====================================================================
// FUNGSI BANTU BERSAMA UNTUK SEMUA FILE API
// - koneksi database (PDO)
// - membaca data kiriman (JSON) dan mengirim jawaban (JSON)
// - sesi login
// =====================================================================
require_once __DIR__ . '/config.php';

session_start();
header('Content-Type: application/json; charset=utf-8');

// Koneksi ke database. Dipanggil sekali, lalu dipakai ulang.
function db(): PDO
{
    static $pdo = null;
    if ($pdo === null) {
        $dsn = getenv('STTC_DSN') ?: 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4';
        try {
            $pdo = new PDO($dsn, DB_USER, DB_PASS, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            ]);
        } catch (PDOException $e) {
            balas(['ok' => false, 'pesan' => 'Tidak bisa terhubung ke database. Pastikan MySQL di XAMPP menyala dan database sttc_path sudah di-import.'], 500);
        }
    }
    return $pdo;
}

// Menjalankan query dengan parameter (aman dari SQL injection).
function q(string $sql, array $params = []): PDOStatement
{
    $st = db()->prepare($sql);
    $st->execute($params);
    return $st;
}

// Data yang dikirim tampilan (format JSON) -> array PHP.
function masukan(): array
{
    $data = json_decode(file_get_contents('php://input') ?: '[]', true);
    return is_array($data) ? $data : [];
}

// Mengirim jawaban ke tampilan dalam format JSON lalu berhenti.
function balas(array $data, int $kode = 200): void
{
    http_response_code($kode);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

// Waktu sekarang dan tanggal hari ini (dibuat di PHP supaya sama di semua tempat).
function sekarang(): string
{
    return date('Y-m-d H:i:s');
}
function hari_ini(): string
{
    return date('Y-m-d');
}

// id pengguna yang sedang masuk. Jika belum masuk, permintaan ditolak.
// (Sesuai «include» ke UC-02: fitur hanya bisa dipakai setelah masuk.)
function wajib_masuk(): int
{
    if (empty($_SESSION['id_user'])) {
        balas(['ok' => false, 'masuk' => false, 'pesan' => 'Silakan masuk terlebih dahulu.'], 401);
    }
    return (int) $_SESSION['id_user'];
}

// Mencari jalur berdasarkan kode (misalnya "web").
function cari_jalur(string $kode): ?array
{
    $p = q('SELECT * FROM paths WHERE kode = ?', [$kode])->fetch();
    return $p ?: null;
}

// Mencari topik berdasarkan kode jalur dan nomor urut (dimulai dari 0 di tampilan).
function cari_topik(string $kode, int $idx): ?array
{
    $t = q('SELECT t.* FROM topics t JOIN paths p ON p.id_path = t.id_path WHERE p.kode = ? AND t.urutan = ?', [$kode, $idx + 1])->fetch();
    return $t ?: null;
}

// Jumlah topik yang sudah selesai pada suatu jalur.
function jumlah_selesai(int $id_user, int $id_path): int
{
    return (int) q("SELECT COUNT(*) FROM topic_progress tp JOIN topics t ON t.id_topik = tp.id_topik
                    WHERE tp.id_user = ? AND t.id_path = ? AND tp.status = 'selesai'", [$id_user, $id_path])->fetchColumn();
}

// Menandai topik selesai dan membuka topik berikutnya.
// Hanya berlaku untuk topik yang sedang dipelajari (topik berikutnya yang belum selesai).
// Mengembalikan true jika ada topik baru yang terbuka.
function selesaikan_topik(int $id_user, array $topik): bool
{
    $done = jumlah_selesai($id_user, (int) $topik['id_path']);
    if ((int) $topik['urutan'] !== $done + 1) {
        return false; // sudah selesai sebelumnya, atau masih terkunci
    }
    simpan_status($id_user, (int) $topik['id_topik'], 'selesai', sekarang());
    $next = q('SELECT id_topik FROM topics WHERE id_path = ? AND urutan = ?', [$topik['id_path'], $topik['urutan'] + 1])->fetchColumn();
    if ($next) {
        simpan_status($id_user, (int) $next, 'sedang', null);
        return true;
    }
    return false;
}

function simpan_status(int $id_user, int $id_topik, string $status, ?string $waktu): void
{
    $ada = q('SELECT id_progres FROM topic_progress WHERE id_user = ? AND id_topik = ?', [$id_user, $id_topik])->fetchColumn();
    if ($ada) {
        q('UPDATE topic_progress SET status = ?, selesai_pada = ? WHERE id_progres = ?', [$status, $waktu, $ada]);
    } else {
        q('INSERT INTO topic_progress (id_user, id_topik, status, selesai_pada) VALUES (?, ?, ?, ?)', [$id_user, $id_topik, $status, $waktu]);
    }
}
