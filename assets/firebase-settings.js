// PT Amora Global Distributor — lapisan data pengaturan situs (email, telepon/WA, alamat)
// berbasis Firebase Firestore. Dipakai oleh index.html (baca real-time, publik)
// dan admin.html (baca+tulis, perlu login). Berbagi koneksi Firebase yang sama
// dengan firebase-products.js supaya tidak inisialisasi app dua kali.

import { doc, getDoc, onSnapshot, setDoc } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
import { firebaseReady, db } from "./firebase-products.js";

export { firebaseReady };

const SETTINGS_DOC_ID = 'contact';

function settingsRef(){
  return doc(db, 'settings', SETTINGS_DOC_ID);
}

/** Dengarkan perubahan pengaturan kontak secara real-time.
 * callback(data|null) dipanggil langsung, lalu setiap kali data berubah.
 * Mengembalikan fungsi unsubscribe. */
export function listenSettings(callback){
  if(!firebaseReady) return () => {};
  return onSnapshot(settingsRef(), (snap) => {
    callback(snap.exists() ? snap.data() : null);
  }, (err) => {
    console.error('Gagal memuat pengaturan dari Firestore:', err);
    callback(null);
  });
}

export async function getSettingsOnce(){
  if(!firebaseReady) return null;
  const snap = await getDoc(settingsRef());
  return snap.exists() ? snap.data() : null;
}

export async function updateSettings(data){
  await setDoc(settingsRef(), data, { merge: true });
}
