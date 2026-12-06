CREATE DATABASE IF NOT EXISTS db_webgis_merauke CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE db_webgis_merauke;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  nama_lengkap VARCHAR(100) NOT NULL,
  role ENUM('admin', 'masyarakat') NOT NULL DEFAULT 'masyarakat',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Akun bawaan:
-- Admin      -> username: admin | password: merauke2026
-- Masyarakat -> username: warga | password: warga2026
INSERT INTO users (username, password, nama_lengkap, role) VALUES
('admin', 'aa4569b52d797fa4674d1e6518ac261af9a2f0f6439a830be67c9c02adcaa79c', 'Administrator Merauke', 'admin'),
('warga', '7ba4e2b271dec3007f1fcddcd77358e0bdf7dcbed99506fe5cfe113a1d839028', 'Masyarakat Umum', 'masyarakat')
ON DUPLICATE KEY UPDATE username=username;

CREATE TABLE IF NOT EXISTS distrik (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kode_wilayah VARCHAR(20) NOT NULL,
  nama_distrik VARCHAR(100) NOT NULL,
  luas_km2 DECIMAL(10,2) NOT NULL,
  jml_kampung INT NOT NULL DEFAULT 0,
  jml_kelurahan INT NOT NULL DEFAULT 0,
  keterangan TEXT,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO distrik (kode_wilayah, nama_distrik, luas_km2, jml_kampung, jml_kelurahan, keterangan) VALUES
('93.01.13', 'Animha', 1916.38, 5, 0, 'Distrik Animha di Kabupaten Merauke, Provinsi Papua Selatan.'),
('93.01.10', 'Elikobel', 2205.75, 12, 0, 'Distrik Elikobel di Kabupaten Merauke, Provinsi Papua Selatan.'),
('93.01.20', 'Ilwayab', 2496.67, 4, 0, 'Distrik Ilwayab di Kabupaten Merauke, Provinsi Papua Selatan.'),
('93.01.07', 'Jagebob', 1715.44, 14, 0, 'Distrik Jagebob di Kabupaten Merauke, Provinsi Papua Selatan.'),
('93.01.17', 'Kaptel', 3445.12, 5, 0, 'Distrik Kaptel di Kabupaten Merauke, Provinsi Papua Selatan.'),
('93.01.04', 'Kimaam', 4288.03, 13, 0, 'Distrik Kimaam di Kabupaten Merauke, Provinsi Papua Selatan.'),
('93.01.22', 'Kontuar', 3258.54, 5, 0, 'Distrik Kontuar di Kabupaten Merauke, Provinsi Papua Selatan.'),
('93.01.11', 'Kurik', 764.45, 13, 0, 'Distrik Kurik di Kabupaten Merauke, Provinsi Papua Selatan.'),
('93.01.14', 'Malind', 544.94, 7, 0, 'Distrik Malind di Kabupaten Merauke, Provinsi Papua Selatan.'),
('93.01.01', 'Merauke', 617.89, 5, 11, 'Distrik Merauke di Kabupaten Merauke, Provinsi Papua Selatan.'),
('93.01.02', 'Muting', 2785.95, 12, 0, 'Distrik Muting di Kabupaten Merauke, Provinsi Papua Selatan.'),
('93.01.12', 'Naukenjerai', 1768.61, 5, 0, 'Distrik Naukenjerai di Kabupaten Merauke, Provinsi Papua Selatan.'),
('93.01.16', 'Ngguti', 2332.18, 6, 0, 'Distrik Ngguti di Kabupaten Merauke, Provinsi Papua Selatan.'),
('93.01.03', 'Okaba', 1812.52, 9, 0, 'Distrik Okaba di Kabupaten Merauke, Provinsi Papua Selatan.'),
('93.01.21', 'Padua', 1351.43, 5, 0, 'Distrik Padua di Kabupaten Merauke, Provinsi Papua Selatan.'),
('93.01.05', 'Semangga', 357.69, 10, 0, 'Distrik Semangga di Kabupaten Merauke, Provinsi Papua Selatan.'),
('93.01.08', 'Sota', 2378.31, 5, 0, 'Distrik Sota di Kabupaten Merauke, Provinsi Papua Selatan.'),
('93.01.18', 'Tabonji', 3029.29, 7, 0, 'Distrik Tabonji di Kabupaten Merauke, Provinsi Papua Selatan.'),
('93.01.06', 'Tanah Miring', 1117.4, 14, 0, 'Distrik Tanah Miring di Kabupaten Merauke, Provinsi Papua Selatan.'),
('93.01.15', 'Tubang', 1881.46, 6, 0, 'Distrik Tubang di Kabupaten Merauke, Provinsi Papua Selatan.'),
('93.01.09', 'Ulilin', 3630.31, 11, 0, 'Distrik Ulilin di Kabupaten Merauke, Provinsi Papua Selatan.'),
('93.01.19', 'Waan', 1315.01, 6, 0, 'Distrik Waan di Kabupaten Merauke, Provinsi Papua Selatan.');

CREATE TABLE IF NOT EXISTS laporan_warga (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_pelapor VARCHAR(100) NOT NULL,
  nama_distrik VARCHAR(100) NOT NULL,
  kategori VARCHAR(100) NOT NULL,
  pesan TEXT NOT NULL,
  status ENUM('Menunggu', 'Disetujui', 'Ditolak') NOT NULL DEFAULT 'Menunggu',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
