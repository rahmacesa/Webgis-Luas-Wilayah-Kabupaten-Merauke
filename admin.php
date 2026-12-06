<?php
require_once 'koneksi.php';

if (!isset($_SESSION['role']) || $_SESSION['role'] !== 'admin') {
    header("Location: login.php");
    exit;
}

// Tambah atau Update Distrik
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['aksi'])) {
    if ($_POST['aksi'] === 'simpan') {
        $id = intval($_POST['id'] ?? 0);
        $kode = trim($_POST['kode_wilayah'] ?? '');
        $nama = trim($_POST['nama_distrik'] ?? '');
        $luas = floatval($_POST['luas_km2'] ?? 0);
        $kmp  = intval($_POST['jml_kampung'] ?? 0);
        $kel  = intval($_POST['jml_kelurahan'] ?? 0);
        $ket  = trim($_POST['keterangan'] ?? '');

        if ($id > 0) {
            $stmt = mysqli_prepare($conn, "UPDATE distrik SET kode_wilayah=?, nama_distrik=?, luas_km2=?, jml_kampung=?, jml_kelurahan=?, keterangan=? WHERE id=?");
            mysqli_stmt_bind_param($stmt, "ssdiisi", $kode, $nama, $luas, $kmp, $kel, $ket, $id);
        } else {
            $stmt = mysqli_prepare($conn, "INSERT INTO distrik (kode_wilayah, nama_distrik, luas_km2, jml_kampung, jml_kelurahan, keterangan) VALUES (?, ?, ?, ?, ?, ?)");
            mysqli_stmt_bind_param($stmt, "ssdiis", $kode, $nama, $luas, $kmp, $kel, $ket);
        }
        mysqli_stmt_execute($stmt);
    } elseif ($_POST['aksi'] === 'verifikasi') {
        $rep_id = intval($_POST['report_id'] ?? 0);
        $status = $_POST['status'] === 'Disetujui' ? 'Disetujui' : 'Ditolak';
        $stmt = mysqli_prepare($conn, "UPDATE laporan_warga SET status=? WHERE id=?");
        mysqli_stmt_bind_param($stmt, "si", $status, $rep_id);
        mysqli_stmt_execute($stmt);
    }
    header("Location: admin.php");
    exit;
}

// Hapus Distrik
if (isset($_GET['hapus'])) {
    $id = intval($_GET['hapus']);
    $stmt = mysqli_prepare($conn, "DELETE FROM distrik WHERE id=?");
    mysqli_stmt_bind_param($stmt, "i", $id);
    mysqli_stmt_execute($stmt);
    header("Location: admin.php");
    exit;
}

// Ambil data edit jika ada
$editData = null;
if (isset($_GET['edit'])) {
    $id = intval($_GET['edit']);
    $stmt = mysqli_prepare($conn, "SELECT * FROM distrik WHERE id=?");
    mysqli_stmt_bind_param($stmt, "i", $id);
    mysqli_stmt_execute($stmt);
    $editData = mysqli_fetch_assoc(mysqli_stmt_get_result($stmt));
}

$distrikRes = mysqli_query($conn, "SELECT * FROM distrik ORDER BY nama_distrik ASC");
$laporanRes = mysqli_query($conn, "SELECT * FROM laporan_warga ORDER BY created_at DESC");
?>
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Dashboard Admin - WebGIS Merauke</title>
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
</head>
<body class="bg-slate-50 text-slate-800 min-h-screen">
  <header class="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
    <div>
      <h1 class="text-base font-bold text-slate-900">Dashboard Admin WebGIS Merauke</h1>
      <p class="text-xs text-slate-500">Login sebagai: <?= htmlspecialchars($_SESSION['nama_lengkap']) ?></p>
    </div>
    <div class="flex items-center gap-3 text-xs font-semibold">
      <a href="index.html" class="px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700">Lihat Peta</a>
      <a href="logout.php" class="px-3 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white">Logout</a>
    </div>
  </header>

  <main class="max-w-6xl mx-auto p-6 space-y-6">
    <!-- Form Tambah / Edit -->
    <section class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
      <h2 class="text-sm font-bold text-slate-900 mb-3"><?= $editData ? 'Edit Data Distrik' : 'Tambah Data Distrik Baru' ?></h2>
      <form method="POST" class="grid grid-cols-1 sm:grid-cols-6 gap-3 text-xs">
        <input type="hidden" name="aksi" value="simpan">
        <input type="hidden" name="id" value="<?= $editData['id'] ?? 0 ?>">
        <div class="sm:col-span-1">
          <label class="block font-medium mb-1">Kode Wilayah</label>
          <input type="text" name="kode_wilayah" required value="<?= htmlspecialchars($editData['kode_wilayah'] ?? '') ?>" placeholder="93.01.xx" class="w-full px-3 py-2 rounded-lg border border-slate-300">
        </div>
        <div class="sm:col-span-2">
          <label class="block font-medium mb-1">Nama Distrik</label>
          <input type="text" name="nama_distrik" required value="<?= htmlspecialchars($editData['nama_distrik'] ?? '') ?>" class="w-full px-3 py-2 rounded-lg border border-slate-300">
        </div>
        <div class="sm:col-span-1">
          <label class="block font-medium mb-1">Luas (km²)</label>
          <input type="number" step="0.01" name="luas_km2" required value="<?= htmlspecialchars($editData['luas_km2'] ?? '') ?>" class="w-full px-3 py-2 rounded-lg border border-slate-300">
        </div>
        <div class="sm:col-span-1">
          <label class="block font-medium mb-1">Kampung</label>
          <input type="number" name="jml_kampung" required value="<?= htmlspecialchars($editData['jml_kampung'] ?? 0) ?>" class="w-full px-3 py-2 rounded-lg border border-slate-300">
        </div>
        <div class="sm:col-span-1">
          <label class="block font-medium mb-1">Kelurahan</label>
          <input type="number" name="jml_kelurahan" required value="<?= htmlspecialchars($editData['jml_kelurahan'] ?? 0) ?>" class="w-full px-3 py-2 rounded-lg border border-slate-300">
        </div>
        <div class="sm:col-span-5">
          <label class="block font-medium mb-1">Keterangan</label>
          <input type="text" name="keterangan" value="<?= htmlspecialchars($editData['keterangan'] ?? '') ?>" class="w-full px-3 py-2 rounded-lg border border-slate-300">
        </div>
        <div class="sm:col-span-1 flex items-end gap-2">
          <button type="submit" class="w-full py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold">Simpan</button>
        </div>
      </form>
    </section>

    <!-- Tabel CRUD Distrik -->
    <section class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div class="p-4 border-b border-slate-200">
        <h2 class="text-sm font-bold text-slate-900">Data Luas Wilayah Distrik Kabupaten Merauke</h2>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs border-collapse">
          <thead class="bg-slate-50 border-b border-slate-200 text-slate-600">
            <tr>
              <th class="py-3 px-4">Kode</th>
              <th class="py-3 px-4">Nama Distrik</th>
              <th class="py-3 px-4 text-right">Luas (km²)</th>
              <th class="py-3 px-4 text-right">Kampung</th>
              <th class="py-3 px-4 text-right">Kelurahan</th>
              <th class="py-3 px-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <?php while ($row = mysqli_fetch_assoc($distrikRes)): ?>
            <tr class="hover:bg-slate-50">
              <td class="py-2.5 px-4 font-mono"><?= htmlspecialchars($row['kode_wilayah']) ?></td>
              <td class="py-2.5 px-4 font-semibold"><?= htmlspecialchars($row['nama_distrik']) ?></td>
              <td class="py-2.5 px-4 text-right font-semibold"><?= number_format($row['luas_km2'], 2, ',', '.') ?></td>
              <td class="py-2.5 px-4 text-right"><?= (int)$row['jml_kampung'] ?></td>
              <td class="py-2.5 px-4 text-right"><?= (int)$row['jml_kelurahan'] ?></td>
              <td class="py-2.5 px-4 text-center space-x-2">
                <a href="admin.php?edit=<?= (int)$row['id'] ?>" class="text-sky-600 hover:underline font-semibold">Edit</a>
                <a href="admin.php?hapus=<?= (int)$row['id'] ?>" onclick="return confirm('Hapus data distrik ini?')" class="text-rose-600 hover:underline font-semibold">Hapus</a>
              </td>
            </tr>
            <?php endwhile; ?>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Verifikasi Laporan Warga -->
    <section class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
      <h2 class="text-sm font-bold text-slate-900">Laporan / Koreksi dari Masyarakat</h2>
      <div class="space-y-2">
        <?php while ($lap = mysqli_fetch_assoc($laporanRes)): ?>
        <div class="p-3 rounded-lg border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div>
            <p class="font-bold text-slate-900">Distrik <?= htmlspecialchars($lap['nama_distrik']) ?> &bull; <?= htmlspecialchars($lap['kategori']) ?> (<?= htmlspecialchars($lap['status']) ?>)</p>
            <p class="text-slate-700 mt-0.5"><?= htmlspecialchars($lap['pesan']) ?> &mdash; <em>oleh <?= htmlspecialchars($lap['nama_pelapor']) ?></em></p>
          </div>
          <?php if ($lap['status'] === 'Menunggu'): ?>
          <form method="POST" class="flex gap-2">
            <input type="hidden" name="aksi" value="verifikasi">
            <input type="hidden" name="report_id" value="<?= (int)$lap['id'] ?>">
            <button type="submit" name="status" value="Disetujui" class="px-2.5 py-1 rounded bg-emerald-600 text-white font-semibold">Setujui</button>
            <button type="submit" name="status" value="Ditolak" class="px-2.5 py-1 rounded bg-rose-600 text-white font-semibold">Tolak</button>
          </form>
          <?php endif; ?>
        </div>
        <?php endwhile; ?>
      </div>
    </section>
  </main>
</body>
</html>
