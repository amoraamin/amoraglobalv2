// Menghubungkan katalog publik (index.html) ke data produk real-time di Firestore.
// Kalau firebase-config.js belum diisi, otomatis pakai data lokal (assets/products.js) sebagai fallback.

import { firebaseReady, listenProducts, amoraWaLink } from './firebase-products.js';

window.amoraWaLink = amoraWaLink;

if(firebaseReady){
  listenProducts((list) => {
    if(list.length > 0 && window.amoraRenderCatalog){
      window.amoraRenderCatalog(list);
    }
  });
}
// Jika firebaseReady === false, index.html tetap menampilkan data lokal dari products.js
// (sudah dirender lebih dulu sebagai fallback) — situs tidak akan kosong/rusak.
