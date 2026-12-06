<?php
require_once 'koneksi.php';

if (isset($_SESSION['role'])) {
    header("Location: " . ($_SESSION['role'] === 'admin' ? 'admin.php' : 'index.html'));
    exit;
}

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim($_POST['username'] ?? '');
    $password = trim($_POST['password'] ?? '');

    $stmt = mysqli_prepare($conn, "SELECT id, username, password, nama_lengkap, role FROM users WHERE username = ? LIMIT 1");
    mysqli_stmt_bind_param($stmt, "s", $username);
    mysqli_stmt_execute($stmt);
    $res = mysqli_stmt_get_result($stmt);
    $user = mysqli_fetch_assoc($res);

    if ($user && (hash('sha256', $password) === $user['password'] || password_verify($password, $user['password']))) {
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['username'] = $user['username'];
        $_SESSION['nama_lengkap'] = $user['nama_lengkap'];
        $_SESSION['role'] = $user['role'];

        if ($user['role'] === 'admin') {
            header("Location: admin.php");
        } else {
            header("Location: index.html");
        }
        exit;
    } else {
        $error = "Username atau password salah.";
    }
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Login - WebGIS Kabupaten Merauke</title>
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
</head>
<body class="bg-slate-100 min-h-screen flex items-center justify-center p-4">
  <div class="bg-white rounded-2xl shadow-lg border border-slate-200 max-w-md w-full p-6 space-y-5">
    <div>
      <h1 class="text-lg font-bold text-slate-900">Login WebGIS Merauke</h1>
      <p class="text-xs text-slate-500 mt-1">Masuk sebagai Admin untuk mengelola data atau Masyarakat untuk melihat peta.</p>
    </div>

    <?php if ($error): ?>
      <div class="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700"><?= htmlspecialchars($error) ?></div>
    <?php endif; ?>

    <form method="POST" class="space-y-4">
      <div>
        <label class="block text-xs font-medium text-slate-700 mb-1">Username</label>
        <input type="text" name="username" required class="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none">
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-700 mb-1">Password</label>
        <input type="password" name="password" required class="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none">
      </div>
      <button type="submit" class="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold">Masuk</button>
    </form>

    <div class="pt-3 border-t border-slate-100 text-xs text-slate-500 space-y-1">
      <p><strong>Akun Demo:</strong></p>
      <p>Admin: <code>admin</code> / <code>merauke2026</code></p>
      <p>Masyarakat: <code>warga</code> / <code>warga2026</code></p>
      <p class="pt-2"><a href="index.html" class="text-emerald-600 hover:underline">&larr; Kembali ke Peta Publik</a> | <a href="laporan.php" class="text-sky-600 hover:underline">Kirim Laporan Warga</a></p>
    </div>
  </div>
</body>
</html>
