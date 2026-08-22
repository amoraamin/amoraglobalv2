// Menangani form Kontak di index.html: menyimpan pesan pengunjung ke Firestore
// (supaya admin bisa lihat siapa saja yang pernah menghubungi), lalu mengarahkan
// pengunjung ke WhatsApp toko dengan pesan yang sudah terisi otomatis.
// Kalau Firebase belum dikonfigurasi, pengiriman tetap lanjut ke WhatsApp saja
// (pencatatan dilewati) — form tidak akan pernah gagal total untuk pengunjung.

import { addMessage } from './firebase-messages.js';

const form = document.getElementById('contactForm');
if(form){
  const statusEl = document.getElementById('contactFormStatus');
  const submitBtn = document.getElementById('contactSubmitBtn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
      nama: document.getElementById('nama').value.trim(),
      perusahaan: document.getElementById('perusahaan').value.trim(),
      telepon: document.getElementById('telp').value.trim(),
      email: document.getElementById('email').value.trim(),
      pesan: document.getElementById('pesan').value.trim()
    };

    submitBtn.disabled = true;
    statusEl.textContent = 'Mengirim...';

    try{
      await addMessage(data);
    }catch(err){
      console.error('Gagal menyimpan pesan (lanjut ke WhatsApp):', err);
    }

    const number = window.AMORA_WA_DEFAULT_NUMBER || '628000000000';
    let text = 'Halo Amora Global, saya ' + data.nama;
    if(data.perusahaan) text += ' dari ' + data.perusahaan;
    text += '.\n' + data.pesan;
    if(data.telepon) text += '\n\nNo. telepon saya: ' + data.telepon;
    if(data.email) text += '\nEmail saya: ' + data.email;

    const waUrl = 'https://wa.me/' + number + '?text=' + encodeURIComponent(text);
    window.open(waUrl, '_blank');

    statusEl.textContent = 'Pesan tercatat — melanjutkan ke WhatsApp...';
    form.reset();
    submitBtn.disabled = false;
    setTimeout(() => { statusEl.textContent = ''; }, 4000);
  });
}
