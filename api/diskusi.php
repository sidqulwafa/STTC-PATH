<?php
// =====================================================================
// DISKUSI (UC-08, UC-09, UC-13) - POST
//   { "aksi": "kirim", "ruang": "web-2",     "isi": "...", "balas_ke": 5 }  -> diskusi topik
//   { "aksi": "kirim", "ruang": "umum-Umum", "isi": "..." }                 -> diskusi umum
//   { "aksi": "edit",  "id": 12, "isi": "..." }
//   { "aksi": "hapus", "id": 12 }
// Mahasiswa hanya boleh mengedit/menghapus pesan miliknya sendiri (NFR-005).
// =====================================================================
require_once __DIR__ . '/db.php';

$id = wajib_masuk();
$in = masukan();
$aksi = $in['aksi'] ?? '';
$isi = trim((string) ($in['isi'] ?? ''));

if ($aksi === 'kirim') {
    if ($isi === '') balas(['ok' => false, 'pesan' => 'Pesan tidak boleh kosong.'], 422);
    $ruang = (string) ($in['ruang'] ?? '');
    $id_topik = null;
    $id_kanal = null;
    if (strpos($ruang, 'umum-') === 0) {
        $id_kanal = q('SELECT id_kanal FROM channels WHERE nama_kanal = ?', [substr($ruang, 5)])->fetchColumn() ?: null;
    } else {
        $pos = strrpos($ruang, '-');
        $t = $pos ? cari_topik(substr($ruang, 0, $pos), (int) substr($ruang, $pos + 1)) : null;
        $id_topik = $t ? $t['id_topik'] : null;
    }
    if (!$id_topik && !$id_kanal) balas(['ok' => false, 'pesan' => 'Ruang diskusi tidak ditemukan.'], 404);
    $balas = !empty($in['balas_ke']) ? (int) $in['balas_ke'] : null;
    q('INSERT INTO messages (id_user, id_topik, id_kanal, balas_ke, isi, diedit, dihapus, dibuat_pada) VALUES (?, ?, ?, ?, ?, 0, 0, ?)',
        [$id, $id_topik, $id_kanal, $balas, $isi, sekarang()]);
    balas(['ok' => true, 'id' => (int) db()->lastInsertId()]);
}

if ($aksi === 'edit' || $aksi === 'hapus') {
    $pesan = q('SELECT * FROM messages WHERE id_pesan = ?', [(int) ($in['id'] ?? 0)])->fetch();
    if (!$pesan) balas(['ok' => false, 'pesan' => 'Pesan tidak ditemukan.'], 404);
    if ((int) $pesan['id_user'] !== $id) balas(['ok' => false, 'pesan' => 'Kamu hanya bisa mengubah pesanmu sendiri.'], 403);
    if ($aksi === 'edit') {
        if ($isi === '') balas(['ok' => false, 'pesan' => 'Pesan tidak boleh kosong.'], 422);
        q('UPDATE messages SET isi = ?, diedit = 1, diubah_pada = ? WHERE id_pesan = ?', [$isi, sekarang(), $pesan['id_pesan']]);
    } else {
        q('UPDATE messages SET dihapus = 1, diubah_pada = ? WHERE id_pesan = ?', [sekarang(), $pesan['id_pesan']]);
    }
    balas(['ok' => true]);
}

balas(['ok' => false, 'pesan' => 'Aksi tidak dikenal.'], 400);
