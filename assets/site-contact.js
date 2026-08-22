// Menghubungkan info kontak publik (email, telepon/WA, alamat, peta) di index.html
// ke data real-time di Firestore. Kalau firebase-config.js belum diisi, situs tetap
// menampilkan data lokal (assets/site-settings.js) sebagai fallback — tidak kosong/rusak.

import { firebaseReady, listenSettings } from './firebase-settings.js';

function amoraApplySettings(s){
  if(!s) return;
  document.querySelectorAll('[data-bind="email"]').forEach(el => {
    el.textContent = s.email;
    if(el.tagName === 'A') el.href = 'mailto:' + s.email;
  });
  document.querySelectorAll('[data-bind="phone"]').forEach(el => {
    el.textContent = s.phoneDisplay || s.phone;
    if(el.tagName === 'A') el.href = 'tel:+' + String(s.phone || '').replace(/[^0-9]/g,'');
  });
  document.querySelectorAll('[data-bind="address"]').forEach(el => {
    el.textContent = s.address;
  });
  document.querySelectorAll('[data-bind="map"]').forEach(el => {
    el.src = 'https://www.google.com/maps?q=' + encodeURIComponent(s.address || '') + '&output=embed';
  });

  // Jadikan nomor ini nomor WhatsApp default untuk tombol "Pesan Sekarang"
  // pada produk yang tidak punya nomor WA khusus sendiri.
  if(s.phone){
    window.AMORA_WA_DEFAULT_NUMBER = String(s.phone).replace(/[^0-9]/g,'');
    if(window.amoraLastProductList && typeof window.amoraRenderCatalog === 'function'){
      window.amoraRenderCatalog(window.amoraLastProductList);
    }
  }
}
window.amoraApplySettings = amoraApplySettings;

// Render awal pakai data lokal (fallback) sambil menunggu Firestore merespons.
if(typeof AMORA_DEFAULT_SETTINGS !== 'undefined'){
  amoraApplySettings(AMORA_DEFAULT_SETTINGS);
}

if(firebaseReady){
  listenSettings((data) => {
    if(data) amoraApplySettings(data);
  });
}
