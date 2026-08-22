// PT Amora Global Distributor — lapisan data pesan masuk dari form Kontak.
// Setiap kiriman form disimpan di Firestore (koleksi "messages") supaya admin bisa
// melihat riwayat siapa saja yang pernah menghubungi, lalu pengunjung diarahkan ke
// WhatsApp. Berbagi koneksi Firebase yang sama dengan firebase-products.js.

import {
  collection, addDoc, deleteDoc, doc, updateDoc,
  query, orderBy, onSnapshot, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
import { firebaseReady, db } from "./firebase-products.js";

export { firebaseReady };

function messagesCol(){
  return collection(db, 'messages');
}

/** Simpan satu pesan masuk dari form Kontak. */
export async function addMessage(data){
  if(!firebaseReady) return null;
  return addDoc(messagesCol(), { ...data, read: false, createdAt: serverTimestamp() });
}

/** Dengarkan daftar pesan masuk secara real-time, terbaru lebih dulu.
 * Hanya bisa dibaca oleh admin yang sudah login (lihat Firestore Rules). */
export function listenMessages(callback){
  if(!firebaseReady) return () => {};
  const q = query(messagesCol(), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snap) => {
    const list = [];
    snap.forEach(d => list.push({ id: d.id, ...d.data() }));
    callback(list);
  }, (err) => {
    console.error('Gagal memuat pesan masuk:', err);
    callback([]);
  });
}

export async function markMessageRead(id, read){
  await updateDoc(doc(db, 'messages', id), { read });
}

export async function deleteMessage(id){
  await deleteDoc(doc(db, 'messages', id));
}
