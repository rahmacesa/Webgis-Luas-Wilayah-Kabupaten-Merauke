PANDUAN PEMASANGAN DI LARAGON & VS CODE
=======================================
1. Ekstrak semua file di dalam arsip ini ke folder proyek Anda:
   C:\laragon\www\webgis-merauke\
   (Gabungkan bersama hasil ekspor qgis2web Anda: index.html, data/, css/, js/)

2. Buka Laragon -> klik "Start All".
3. Buka Database (HeidiSQL / phpMyAdmin) -> jalankan/import file:
   db_webgis_merauke.sql

4. Buka folder C:\laragon\www\webgis-merauke di VS Code untuk mengedit atau mengembangkan kode.
5. Akses di browser:
   - Peta Utama   : http://localhost/webgis-merauke/index.html
   - Login        : http://localhost/webgis-merauke/login.php
   - Admin CRUD   : http://localhost/webgis-merauke/admin.php
   - Form Laporan : http://localhost/webgis-merauke/laporan.php
   - API JSON     : http://localhost/webgis-merauke/api_distrik.php

Akun Login Default:
- Admin      : admin / merauke2026
- Masyarakat : warga / warga2026
