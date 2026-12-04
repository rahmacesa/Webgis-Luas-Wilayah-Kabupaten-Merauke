// Konfigurasi Firebase untuk proyek webgis-merauke-fbd7c
// Ganti nilai placeholder di bawah dengan firebaseConfig asli dari Firebase Console Anda
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";

export const firebaseConfig = {
  apiKey: "AIzaSyBb1tU4LGEx1qNANBkIRzYAuGlZhka8BTI",
  authDomain: "webgis-merauke-fbd7c.firebaseapp.com",
  projectId: "webgis-merauke-fbd7c",
  storageBucket: "webgis-merauke-fbd7c.firebasestorage.app",
  messagingSenderId: "820552537593",
  appId: "1:820552537593:web:2b783369a72e4bd2011928",
  measurementId: "G-MSCJV34FEN"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// Data awal 22 Distrik Kabupaten Merauke (digunakan untuk seed otomatis jika Firestore masih kosong)
export const INITIAL_DISTRIK = [
  { kode_wilayah: "93.01.13", nama_distrik: "Animha", luas_km2: 1916.38, jml_kampung: 5, jml_kelurahan: 0, keterangan: "Distrik Animha di Kabupaten Merauke, Provinsi Papua Selatan." },
  { kode_wilayah: "93.01.10", nama_distrik: "Elikobel", luas_km2: 2205.75, jml_kampung: 12, jml_kelurahan: 0, keterangan: "Distrik Elikobel di Kabupaten Merauke, Provinsi Papua Selatan." },
  { kode_wilayah: "93.01.20", nama_distrik: "Ilwayab", luas_km2: 2496.67, jml_kampung: 4, jml_kelurahan: 0, keterangan: "Distrik Ilwayab di Kabupaten Merauke, Provinsi Papua Selatan." },
  { kode_wilayah: "93.01.07", nama_distrik: "Jagebob", luas_km2: 1715.44, jml_kampung: 14, jml_kelurahan: 0, keterangan: "Distrik Jagebob di Kabupaten Merauke, Provinsi Papua Selatan." },
  { kode_wilayah: "93.01.17", nama_distrik: "Kaptel", luas_km2: 3445.12, jml_kampung: 5, jml_kelurahan: 0, keterangan: "Distrik Kaptel di Kabupaten Merauke, Provinsi Papua Selatan." },
  { kode_wilayah: "93.01.04", nama_distrik: "Kimaam", luas_km2: 4288.03, jml_kampung: 13, jml_kelurahan: 0, keterangan: "Distrik Kimaam di Kabupaten Merauke, Provinsi Papua Selatan." },
  { kode_wilayah: "93.01.22", nama_distrik: "Kontuar", luas_km2: 3258.54, jml_kampung: 5, jml_kelurahan: 0, keterangan: "Distrik Kontuar di Kabupaten Merauke, Provinsi Papua Selatan." },
  { kode_wilayah: "93.01.11", nama_distrik: "Kurik", luas_km2: 764.45, jml_kampung: 13, jml_kelurahan: 0, keterangan: "Distrik Kurik di Kabupaten Merauke, Provinsi Papua Selatan." },
  { kode_wilayah: "93.01.14", nama_distrik: "Malind", luas_km2: 544.94, jml_kampung: 7, jml_kelurahan: 0, keterangan: "Distrik Malind di Kabupaten Merauke, Provinsi Papua Selatan." },
  { kode_wilayah: "93.01.01", nama_distrik: "Merauke", luas_km2: 617.89, jml_kampung: 5, jml_kelurahan: 11, keterangan: "Distrik Merauke di Kabupaten Merauke, Provinsi Papua Selatan." },
  { kode_wilayah: "93.01.02", nama_distrik: "Muting", luas_km2: 2785.95, jml_kampung: 12, jml_kelurahan: 0, keterangan: "Distrik Muting di Kabupaten Merauke, Provinsi Papua Selatan." },
  { kode_wilayah: "93.01.12", nama_distrik: "Naukenjerai", luas_km2: 1768.61, jml_kampung: 5, jml_kelurahan: 0, keterangan: "Distrik Naukenjerai di Kabupaten Merauke, Provinsi Papua Selatan." },
  { kode_wilayah: "93.01.16", nama_distrik: "Ngguti", luas_km2: 2332.18, jml_kampung: 6, jml_kelurahan: 0, keterangan: "Distrik Ngguti di Kabupaten Merauke, Provinsi Papua Selatan." },
  { kode_wilayah: "93.01.03", nama_distrik: "Okaba", luas_km2: 1812.52, jml_kampung: 9, jml_kelurahan: 0, keterangan: "Distrik Okaba di Kabupaten Merauke, Provinsi Papua Selatan." },
  { kode_wilayah: "93.01.21", nama_distrik: "Padua", luas_km2: 1351.43, jml_kampung: 5, jml_kelurahan: 0, keterangan: "Distrik Padua di Kabupaten Merauke, Provinsi Papua Selatan." },
  { kode_wilayah: "93.01.05", nama_distrik: "Semangga", luas_km2: 357.69, jml_kampung: 10, jml_kelurahan: 0, keterangan: "Distrik Semangga di Kabupaten Merauke, Provinsi Papua Selatan." },
  { kode_wilayah: "93.01.08", nama_distrik: "Sota", luas_km2: 2378.31, jml_kampung: 5, jml_kelurahan: 0, keterangan: "Distrik Sota di Kabupaten Merauke, Provinsi Papua Selatan." },
  { kode_wilayah: "93.01.18", nama_distrik: "Tabonji", luas_km2: 3029.29, jml_kampung: 7, jml_kelurahan: 0, keterangan: "Distrik Tabonji di Kabupaten Merauke, Provinsi Papua Selatan." },
  { kode_wilayah: "93.01.06", nama_distrik: "Tanah Miring", luas_km2: 1117.40, jml_kampung: 14, jml_kelurahan: 0, keterangan: "Distrik Tanah Miring di Kabupaten Merauke, Provinsi Papua Selatan." },
  { kode_wilayah: "93.01.15", nama_distrik: "Tubang", luas_km2: 1881.46, jml_kampung: 6, jml_kelurahan: 0, keterangan: "Distrik Tubang di Kabupaten Merauke, Provinsi Papua Selatan." },
  { kode_wilayah: "93.01.09", nama_distrik: "Ulilin", luas_km2: 3630.31, jml_kampung: 11, jml_kelurahan: 0, keterangan: "Distrik Ulilin di Kabupaten Merauke, Provinsi Papua Selatan." },
  { kode_wilayah: "93.01.19", nama_distrik: "Waan", luas_km2: 1315.01, jml_kampung: 6, jml_kelurahan: 0, keterangan: "Distrik Waan di Kabupaten Merauke, Provinsi Papua Selatan." }
];
