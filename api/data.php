<?php
// =====================================================================
// DATA AWAL APLIKASI (GET)
// Mengirim semua data yang dibutuhkan tampilan sekaligus:
// profil, jalur & topik, progres, nilai kuis, menit belajar, streak, dan diskusi.
// Tampilan memanggil ini saat dibuka dan setelah setiap perubahan.
// =====================================================================
require_once __DIR__ . '/db.php';

$id = wajib_masuk();
$user = q('SELECT nama, prodi, tema FROM users WHERE id_user = ?', [$id])->fetch();
if (!$user) {
    $_SESSION = [];
    balas(['ok' => false, 'masuk' => false], 401);
}

// ---------- Jalur, topik, materi, dan soal kuis (FR-004 s.d. FR-008) ----------
// Kunci jawaban TIDAK dikirim ke tampilan; jawaban diperiksa di server (kuis.php).
$paths = [];
$byId = [];
foreach (q('SELECT * FROM paths ORDER BY id_path')->fetchAll() as $p) {
    $byId[$p['id_path']] = $p['kode'];
    $paths[$p['kode']] = [
        'id' => $p['kode'], 'name' => $p['nama_jalur'], 'prodi' => 'Informatika', 'cat' => $p['bidang'],
        'desc' => $p['deskripsi'], 'level' => $p['tingkat'], 'topics' => [],
    ];
}
$topicKey = []; // id_topik -> "kode-indeks", misalnya "web-2"
$topics = [];
foreach (q('SELECT * FROM topics ORDER BY id_path, urutan')->fetchAll() as $t) {
    $kode = $byId[$t['id_path']];
    $topicKey[$t['id_topik']] = $kode . '-' . ($t['urutan'] - 1);
    $topics[$t['id_topik']] = [
        'title' => $t['judul'], 'short' => $t['ringkasan'], 'minutes' => (int) $t['durasi_menit'], 'lv' => (int) $t['tingkat_kesulitan'],
        'desc' => $t['deskripsi'], 'why' => $t['alasan'], 'materials' => [], 'quiz' => [],
    ];
}
foreach (q('SELECT * FROM materials ORDER BY id_materi')->fetchAll() as $m) {
    $topics[$m['id_topik']]['materials'][] = ['kind' => $m['jenis'], 'title' => $m['judul'], 'source' => $m['sumber'], 'dur' => $m['durasi'], 'url' => $m['url']];
}
foreach (q('SELECT * FROM quiz_questions ORDER BY id_soal')->fetchAll() as $s) {
    $topics[$s['id_topik']]['quiz'][] = ['text' => $s['pertanyaan'], 'options' => [$s['opsi_a'], $s['opsi_b'], $s['opsi_c']]];
}
foreach (q('SELECT id_topik, id_path FROM topics ORDER BY id_path, urutan')->fetchAll() as $t) {
    $paths[$byId[$t['id_path']]]['topics'][] = $topics[$t['id_topik']];
}

// ---------- Jalur yang diikuti dan jalur aktif ----------
$myPaths = [];
$active = null;
$latest = '';
foreach (q('SELECT p.kode, e.terakhir_dibuka FROM enrollments e JOIN paths p ON p.id_path = e.id_path WHERE e.id_user = ? ORDER BY e.tanggal_mulai, e.id_enroll', [$id])->fetchAll() as $e) {
    $myPaths[] = $e['kode'];
    if ($e['terakhir_dibuka'] >= $latest) {
        $latest = $e['terakhir_dibuka'];
        $active = $e['kode'];
    }
}

// ---------- Jumlah topik selesai per jalur (FR-005, FR-012) ----------
$done = array_fill_keys(array_keys($paths), 0);
foreach (q("SELECT t.id_path, COUNT(*) AS n FROM topic_progress tp JOIN topics t ON t.id_topik = tp.id_topik
            WHERE tp.id_user = ? AND tp.status = 'selesai' GROUP BY t.id_path", [$id])->fetchAll() as $r) {
    $done[$byId[$r['id_path']]] = (int) $r['n'];
}

// ---------- Nilai kuis terbaik per topik (FR-012) ----------
$scores = [];
foreach (q('SELECT id_topik, MAX(skor) AS skor FROM quiz_attempts WHERE id_user = ? GROUP BY id_topik ORDER BY MIN(dikerjakan_pada)', [$id])->fetchAll() as $r) {
    $scores[$topicKey[$r['id_topik']]] = (int) $r['skor'];
}

// ---------- Menit belajar 7 hari terakhir dan streak (FR-003, FR-014) ----------
$logs = [];
foreach (q('SELECT tanggal, menit_belajar FROM activity_logs WHERE id_user = ? AND menit_belajar > 0', [$id])->fetchAll() as $r) {
    $logs[$r['tanggal']] = (int) $r['menit_belajar'];
}
$week = [];
for ($i = 6; $i >= 0; $i--) {
    $week[] = $logs[date('Y-m-d', strtotime("-$i day"))] ?? 0; // indeks 6 = hari ini
}
$streak = 0;
$d = isset($logs[hari_ini()]) ? 0 : 1; // boleh dihitung mulai kemarin
while (isset($logs[date('Y-m-d', strtotime("-$d day"))])) {
    $streak++;
    $d++;
}

// ---------- Diskusi topik dan diskusi umum (FR-009 s.d. FR-011) ----------
function nama_pendek(string $nama): string
{
    // "Sinta Nurhaliza" -> "Sinta", "Fajar (semester 5)" -> "Fajar (semester 5)"
    if (strpos($nama, '(') !== false) return $nama;
    return explode(' ', trim($nama))[0];
}
function label_waktu(string $waktu): string
{
    $selisih = time() - strtotime($waktu);
    if ($selisih < 60) return 'Baru saja';
    if ($selisih < 3600) return floor($selisih / 60) . ' menit lalu';
    if (date('Y-m-d', strtotime($waktu)) === hari_ini()) return floor($selisih / 3600) . ' jam lalu';
    if (date('Y-m-d', strtotime($waktu)) === date('Y-m-d', strtotime('-1 day'))) return 'Kemarin';
    return max(2, floor($selisih / 86400)) . ' hari lalu';
}
$kanal = [];
foreach (q('SELECT * FROM channels ORDER BY id_kanal')->fetchAll() as $c) {
    $kanal[$c['id_kanal']] = 'umum-' . $c['nama_kanal'];
}
$discuss = [];
foreach ($kanal as $key) $discuss[$key] = [];
$rows = q('SELECT m.*, u.nama, r.isi AS r_isi, ru.nama AS r_nama
           FROM messages m JOIN users u ON u.id_user = m.id_user
           LEFT JOIN messages r ON r.id_pesan = m.balas_ke LEFT JOIN users ru ON ru.id_user = r.id_user
           ORDER BY m.dibuat_pada, m.id_pesan')->fetchAll();
foreach ($rows as $m) {
    $key = $m['id_kanal'] ? $kanal[$m['id_kanal']] : $topicKey[$m['id_topik']];
    $msg = [
        'id' => (int) $m['id_pesan'], 'who' => nama_pendek($m['nama']), 'mine' => (int) $m['id_user'] === $id,
        'time' => label_waktu($m['dibuat_pada']), 'text' => $m['dihapus'] ? '' : $m['isi'],
        'edited' => (bool) $m['diedit'], 'deleted' => (bool) $m['dihapus'],
    ];
    if ($m['balas_ke'] && $m['r_nama'] !== null) {
        $msg['reply'] = ['who' => nama_pendek($m['r_nama']), 'text' => $m['r_isi']];
    }
    $discuss[$key][] = $msg;
}

balas([
    'ok' => true,
    'user' => ['nama' => $user['nama'], 'prodi' => $user['prodi']],
    'dark' => $user['tema'] === 'gelap',
    'paths' => array_values($paths),
    'myPaths' => $myPaths, 'active' => $active, 'done' => $done, 'scores' => (object) $scores,
    'week' => $week, 'streak' => $streak, 'discuss' => $discuss,
]);
