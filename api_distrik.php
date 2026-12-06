<?php
header('Content-Type: application/json; charset=utf-8');
require_once 'koneksi.php';

$res = mysqli_query($conn, "SELECT * FROM distrik ORDER BY nama_distrik ASC");
$rows = [];
while ($r = mysqli_fetch_assoc($res)) {
    $rows[] = $r;
}
echo json_encode($rows, JSON_UNESCAPED_UNICODE);
?>
