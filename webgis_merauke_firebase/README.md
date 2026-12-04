# WebGIS Luas Wilayah Distrik Kabupaten Merauke (Firebase Edition)

Aplikasi WebGIS interaktif Kabupaten Merauke yang telah dimigrasikan dari PHP/MySQL ke **HTML + JavaScript + Firebase (Cloud Firestore & Authentication)** sehingga siap di-host di GitHub Pages / Firebase Hosting.

## Cara Menggunakan
1. Buka file `firebase-config.js` di VS Code.
2. Ganti bagian `firebaseConfig` dengan konfigurasi asli dari Firebase Console proyek Anda (`webgis-merauke-fbd7c`).
3. Untuk akun admin, buat user Email & Password di **Firebase Console → Authentication → Users**.
4. Jalankan `index.html` melalui **Live Server** di VS Code. Saat pertama kali dibuka, 22 data distrik Kabupaten Merauke akan otomatis tersimpan ke koleksi `distrik` di Cloud Firestore.
