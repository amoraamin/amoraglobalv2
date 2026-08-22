# Panduan Setup Firebase — Amora Global Distributor

Situs ini sekarang bisa terhubung ke **Firebase Firestore** supaya perubahan katalog
lewat panel admin langsung tersebar otomatis ke semua pengunjung situs (real-time,
tanpa perlu kirim-kirim data lagi).

Sebelum firebase-config.js diisi, situs tetap jalan normal pakai data lokal
(assets/products.js) — jadi aman, tidak akan rusak/kosong selama proses setup.

---

## Langkah 1 — Buat Project Firebase

1. Buka https://console.firebase.google.com
2. Klik **"Add project"** / **"Tambahkan project"**
3. Beri nama, misalnya `amora-global` → lanjutkan sampai selesai (Google Analytics boleh dimatikan, tidak wajib)

## Langkah 2 — Daftarkan Web App & Ambil Konfigurasi

1. Di halaman utama project, klik ikon **`</>`** (Web) untuk mendaftarkan app baru
2. Beri nama bebas, misalnya "Amora Website" → klik **Register app**
3. Firebase akan menampilkan kode berisi object `firebaseConfig` seperti ini:
   ```js
   const firebaseConfig = {
     apiKey: "AIzaSy...",
     authDomain: "amora-global.firebaseapp.com",
     projectId: "amora-global",
     storageBucket: "amora-global.appspot.com",
     messagingSenderId: "123456789",
     appId: "1:123456789:web:abcdef"
   };
   ```
4. Salin nilai-nilainya, buka file **`assets/firebase-config.js`** di situs Anda, dan ganti setiap nilai `"GANTI..."` dengan nilai asli dari Firebase

## Langkah 3 — Aktifkan Firestore Database

1. Di sidebar kiri Firebase Console, klik **Build → Firestore Database**
2. Klik **Create database**
3. Pilih **Start in production mode** → pilih lokasi server (misal `asia-southeast2` / Jakarta) → **Enable**
4. Setelah aktif, buka tab **Rules**, hapus isi defaultnya dan ganti dengan:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /products/{productId} {
         allow read: if true;
         allow write: if request.auth != null;
       }
       match /settings/{settingId} {
         allow read: if true;
         allow write: if request.auth != null;
       }
       match /messages/{messageId} {
         allow create: if true;
         allow read, update, delete: if request.auth != null;
       }
     }
   }
   ```
   Ini artinya: **siapa saja boleh membaca** katalog & info kontak, dan **siapa saja
   boleh mengirim** pesan lewat form Kontak (tapi tidak bisa membaca pesan orang
   lain) — sementara **hanya yang sudah login** yang boleh mengubah katalog/kontak
   dan membaca/menghapus pesan masuk (lewat admin panel).
5. Klik **Publish**

## Langkah 4 — Aktifkan Login Admin (Authentication)

1. Di sidebar kiri, klik **Build → Authentication**
2. Klik **Get started**
3. Pilih provider **Email/Password** → aktifkan (toggle **Enable**) → **Save**
4. Buka tab **Users** → klik **Add user**
5. Masukkan email dan kata sandi yang akan Anda pakai untuk login ke `admin.html`
   (ini akun admin Anda — simpan baik-baik)

## Langkah 5 — Isi Data Awal

1. Buka `admin.html` di browser, login pakai email & kata sandi dari Langkah 4
2. Isi form **"Pengaturan Kontak"** (email, telepon/WA, alamat gudang) → klik **Simpan Pengaturan**
3. Klik **"Reset ke Default"** pada bagian Produk untuk mengisi 3 produk awal (Herring
   Lychee, Red Boat Lychee, Buah Kaleng Lain) ke database — atau klik **"+ Tambah
   Produk"** untuk mulai dari nol dengan produk Anda sendiri
4. Buka `index.html` di tab lain — katalog dan info kontak akan otomatis
   menampilkan data yang sama, dan akan ikut berubah setiap kali Anda edit lewat
   admin panel

---

## Yang perlu diketahui

- **Foto produk**: bisa diunggah langsung dari komputer lewat tombol "Unggah dari
  Komputer" di admin panel — foto otomatis dikompres di browser lalu disimpan
  langsung di Firestore (bukan di Firebase Storage). Ini sengaja dipilih supaya
  tetap **100% gratis di paket Spark, tanpa perlu kartu kredit** — sejak awal 2026,
  Firebase Storage mewajibkan paket berbayar (Blaze) meski pemakaiannya gratis.
  Konsekuensinya, ukuran per foto dibatasi sekitar 700 KB (otomatis dikompres oleh
  admin panel) — cukup untuk foto produk katalog, tapi bukan foto beresolusi tinggi.
  Kalau URL foto sudah tersedia dari tempat lain (Google Drive, Imgur, dst.), field
  URL di bawahnya juga masih bisa dipakai sebagai alternatif.
- **Pesan masuk**: setiap kali pengunjung mengisi form Kontak, pesannya otomatis
  tercatat di admin panel (bagian "Pesan Masuk") sebelum diarahkan ke WhatsApp —
  jadi kamu tetap punya riwayat siapa saja yang pernah menghubungi, meski mereka
  tidak jadi mengirim WhatsApp-nya.
- **Biaya**: paket gratis Firebase (Spark) mencakup Firestore dan Authentication
  dengan kuota yang lebih dari cukup untuk situs katalog kecil-menengah — kemungkinan
  besar Anda tidak akan dikenakan biaya sama sekali, dan tidak perlu memasukkan kartu
  kredit sama sekali.
- **Keamanan**: hanya akun yang terdaftar di Langkah 4 yang bisa login ke admin
  panel dan mengubah data. Tambahkan admin lain lewat Authentication → Users → Add user.
- File `assets/firebase-config.js` berisi `apiKey` publik — ini **normal dan aman**
  untuk Firebase (bukan rahasia), karena keamanan sesungguhnya diatur lewat
  **Firestore Rules** (Langkah 3), bukan API key.
