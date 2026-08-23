// PT Amora Global Distributor — lapisan data produk berbasis Firebase Firestore.
// Dipakai oleh index.html (baca real-time, publik) dan admin.html (baca+tulis, perlu login).

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import {
  getFirestore, collection, query, orderBy, onSnapshot,
  addDoc, updateDoc, deleteDoc, doc, getDocs, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
import {
  getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";
import { firebaseConfig } from "./firebase-config.js";

export const AMORA_WA_DEFAULT_NUMBER = '628000000000';

export const firebaseReady = !Object.values(firebaseConfig).some(v => String(v).startsWith('GANTI'));

let app, db, auth, productsCol;
if(firebaseReady){
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);
  productsCol = collection(db, 'products');
}

export { db, auth };


/** Dengarkan perubahan katalog produk secara real-time.
 * callback(list) dipanggil setiap kali data berubah (langsung, dan tiap ada update).
 * Mengembalikan fungsi unsubscribe. */
export function listenProducts(callback){
  if(!firebaseReady) return () => {};
  const q = query(productsCol, orderBy('order', 'asc'));
  return onSnapshot(q, (snap) => {
    const list = [];
    snap.forEach(d => list.push({ id: d.id, ...d.data() }));
    callback(list);
  }, (err) => {
    console.error('Gagal memuat produk dari Firestore:', err);
    callback([]);
  });
}

export async function getNextOrderValue(){
  const snap = await getDocs(productsCol);
  let max = 0;
  snap.forEach(d => { const o = d.data().order || 0; if(o > max) max = o; });
  return max + 1;
}

export async function addProduct(data){
  const order = await getNextOrderValue();
  await addDoc(productsCol, { ...data, order, createdAt: serverTimestamp() });
}

export async function updateProduct(id, data){
  await updateDoc(doc(db, 'products', id), data);
}

export async function deleteProduct(id){
  await deleteDoc(doc(db, 'products', id));
}

export async function swapOrder(productA, productB){
  await updateDoc(doc(db, 'products', productA.id), { order: productB.order });
  await updateDoc(doc(db, 'products', productB.id), { order: productA.order });
}

export function amoraWaLink(product){
  const globalDefault = (typeof window !== 'undefined' && window.AMORA_WA_DEFAULT_NUMBER) ? window.AMORA_WA_DEFAULT_NUMBER : AMORA_WA_DEFAULT_NUMBER;
  const number = (product.waNumber && product.waNumber.trim()) ? product.waNumber.trim() : globalDefault;
  const template = product.waMessage && product.waMessage.trim() ? product.waMessage : 'Halo Amora Global, saya ingin memesan {nama}';
  const text = template.replace('{nama}', product.name || '');
  return 'https://wa.me/' + number.replace(/[^0-9]/g,'') + '?text=' + encodeURIComponent(text);
}

// ---------- Auth (dipakai admin.html) ----------
export function loginAdmin(email, password){
  return signInWithEmailAndPassword(auth, email, password);
}
export function logoutAdmin(){
  return signOut(auth);
}
export function watchAuth(callback){
  if(!firebaseReady) return () => {};
  return onAuthStateChanged(auth, callback);
}
