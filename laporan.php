<?php
require_once 'koneksi.php';

$sukses = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $pelapor = trim($_POST['nama_pelapor'] ?? '');
    $distrik = trim($_POST['nama_distrik'] ?? '');
    $kategori = trim($_POST['kategori'] ?? '');
    $pesan = trim($_POST['pesan'] ?? '');

    $stmt = mysqli_prepare($conn, "INSERT INTO laporan_warga (nama_pelapor, nama_distrik, kategori, pesan) VALUES (?, ?, ?, ?)");
    mysqli_stmt_bind_param($stmt, "ssss", $pelapor, $distrik, $kategori, $pesan);
    if (mysqli_stmt_execute($stmt)) {
        $sukses = "Laporan Anda berhasil dikirim dan menunggu verifikasi Admin.";
    }
}
$distrikRes = mysqli_query($conn, "SELECT nama_distrik FROM distrik ORDER BY nama_distrik ASC");
?>
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Laporan Warga - WebGIS Merauke</title>
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
</head>
<body class="bg-slate-100 min-h-screen flex items-center justify-center p-4">
  <div class="bg-white rounded-2xl shadow-lg border border-slate-200 max-w-lg w-full p-6 space-y-4">
    <div class="flex items-center justify-between">
      <h1 class="text-base font-bold text-slate-900">Kirim Laporan / Koreksi Data</h1>
      <a href="index.html" class="text-xs text-emerald-600 hover:underline font-semibold">&larr; Kembali ke Peta</a>
    </div>
    <?php if ($sukses): ?>
      <div class="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800"><?= htmlspecialchars($sukses) ?></div>
    <?php endif; ?>
    <form method="POST" class="space-y-3 text-xs">
      <div>
        <label class="block font-medium mb-1">Nama Pelapor</label>
        <input type="text" name="nama_pelapor" required class="w-full px-3 py-2 rounded-lg border border-slate-300">
      </div>
      <div>
        <label class="block font-medium mb-1">Distrik Terkait</label>
        <select name="nama_distrik" required class="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white">
          <?php while ($d = mysqli_fetch_assoc($distrikRes)): ?>
            <option value="<?= htmlspecialchars($d['nama_distrik']) ?>">Distrik <?= htmlspecialchars($d['nama_distrik']) ?></option>
          <?php endwhile; ?>
        </select>
      </div>
      <div>
        <label class="block font-medium mb-1">Kategori</label>
        <select name="kategori" class="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white">
          <option value="Koreksi Luas Wilayah">Koreksi Luas Wilayah</option>
          <option value="Pembaruan Jumlah Kampung">Pembaruan Jumlah Kampung</option>
          <option value="Keterangan Batas Wilayah">Keterangan Batas Wilayah</option>
        </select>
      </div>
      <div>
        <label class="block font-medium mb-1">Detail Pesan</label>
        <textarea name="pesan" rows="3" required class="w-full px-3 py-2 rounded-lg border border-slate-300"></textarea>
      </div>
      <button type="submit" class="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold">Kirim Laporan</button>
    </form>
  </div>
</body>
</html>
