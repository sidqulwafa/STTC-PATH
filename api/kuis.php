<?php
// =====================================================================
// KUIS (UC-07, FR-008) - POST
//   { "jalur": "web", "no": 2, "jawaban": [1, 0, 2] }
// Jawaban diperiksa di server. Lulus jika minimal 2 jawaban benar.
// Jika lulus, topik ditandai selesai dan topik berikutnya terbuka.
// =====================================================================
require_once __DIR__ . '/db.php';

$id = wajib_masuk();
$in = masukan();
$t = cari_topik((string) ($in['jalur'] ?? ''), (int) ($in['no'] ?? -1));
if (!$t) balas(['ok' => false, 'pesan' => 'Topik tidak ditemukan.'], 404);

// Topik harus sudah terbuka (bukan terkunci).
$done = jumlah_selesai($id, (int) $t['id_path']);
if ((int) $t['urutan'] > $done + 1) balas(['ok' => false, 'pesan' => 'Topik ini masih terkunci.'], 403);

$soal = q('SELECT kunci FROM quiz_questions WHERE id_topik = ? ORDER BY id_soal', [$t['id_topik']])->fetchAll();
if (!$soal) balas(['ok' => false, 'pesan' => 'Kuis untuk topik ini belum tersedia.'], 404);

$jawaban = is_array($in['jawaban'] ?? null) ? $in['jawaban'] : [];
if (count($jawaban) < count($soal)) balas(['ok' => false, 'pesan' => 'Jawab semua soal dulu.'], 422);

$kunci = [];
$benar = 0;
foreach ($soal as $i => $s) {
    $k = strpos('abc', $s['kunci']);
    $kunci[] = $k;
    if (isset($jawaban[$i]) && (int) $jawaban[$i] === $k) $benar++;
}
$total = count($soal);
$skor = (int) round($benar / $total * 100);
$lulus = $benar >= 2;

q('INSERT INTO quiz_attempts (id_user, id_topik, skor, lulus, dikerjakan_pada) VALUES (?, ?, ?, ?, ?)', [$id, $t['id_topik'], $skor, $lulus ? 1 : 0, sekarang()]);
$terbuka = $lulus ? selesaikan_topik($id, $t) : false;

balas(['ok' => true, 'correct' => $benar, 'total' => $total, 'score' => $skor, 'pass' => $lulus, 'unlocked' => $terbuka, 'kunci' => $kunci]);
