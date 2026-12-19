<?php
// =====================================================================
// PROGRES BELAJAR (POST)
//   { "aksi": "mulai",   "jalur": "web" }            -> mulai jalur (UC-04)
//   { "aksi": "aktif",   "jalur": "web" }            -> jadikan jalur aktif (dibuka di peta)
//   { "aksi": "menit",   "menit": 1 }                -> tambah menit belajar hari ini
//   { "aksi": "selesai", "jalur": "uiux", "no": 0 }  -> tandai topik selesai (topik tanpa kuis)
// =====================================================================
require_once __DIR__ . '/db.php';

$id = wajib_masuk();
$in = masukan();
$aksi = $in['aksi'] ?? '';

if ($aksi === 'mulai' || $aksi === 'aktif') {
    $p = cari_jalur((string) ($in['jalur'] ?? ''));
    if (!$p) balas(['ok' => false, 'pesan' => 'Jalur tidak ditemukan.'], 404);
    $ada = q('SELECT id_enroll FROM enrollments WHERE id_user = ? AND id_path = ?', [$id, $p['id_path']])->fetchColumn();
    if ($ada) {
        q('UPDATE enrollments SET terakhir_dibuka = ? WHERE id_enroll = ?', [sekarang(), $ada]);
    } elseif ($aksi === 'mulai') {
        q('INSERT INTO enrollments (id_user, id_path, tanggal_mulai, terakhir_dibuka) VALUES (?, ?, ?, ?)', [$id, $p['id_path'], sekarang(), sekarang()]);
        // Topik pertama langsung terbuka.
        $first = q('SELECT id_topik FROM topics WHERE id_path = ? AND urutan = 1', [$p['id_path']])->fetchColumn();
        if ($first) simpan_status($id, (int) $first, 'sedang', null);
    }
    balas(['ok' => true]);
}

// Menit belajar dihitung dari lamanya mahasiswa membuka halaman topik.
// Tampilan mengirim { menit: 1 } setiap satu menit selama halaman topik terbuka.
if ($aksi === 'menit') {
    $menit = max(0, min(5, (int) ($in['menit'] ?? 1)));
    $log = q('SELECT id_log FROM activity_logs WHERE id_user = ? AND tanggal = ?', [$id, hari_ini()])->fetchColumn();
    if ($log) {
        q('UPDATE activity_logs SET menit_belajar = menit_belajar + ? WHERE id_log = ?', [$menit, $log]);
    } else {
        q('INSERT INTO activity_logs (id_user, tanggal, menit_belajar) VALUES (?, ?, ?)', [$id, hari_ini(), $menit]);
    }
    balas(['ok' => true]);
}

if ($aksi === 'selesai') {
    $t = cari_topik((string) ($in['jalur'] ?? ''), (int) ($in['no'] ?? -1));
    if (!$t) balas(['ok' => false, 'pesan' => 'Topik tidak ditemukan.'], 404);
    if (q('SELECT COUNT(*) FROM quiz_questions WHERE id_topik = ?', [$t['id_topik']])->fetchColumn() > 0) {
        balas(['ok' => false, 'pesan' => 'Topik ini diselesaikan dengan mengerjakan kuis.'], 422);
    }
    $terbuka = selesaikan_topik($id, $t);
    balas(['ok' => true, 'unlocked' => $terbuka]);
}

balas(['ok' => false, 'pesan' => 'Aksi tidak dikenal.'], 400);
