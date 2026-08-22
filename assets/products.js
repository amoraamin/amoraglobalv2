/* PT Amora Global Distributor — data produk bersama
   Dipakai oleh index.html (katalog publik) dan admin.html (panel admin).
   Data disimpan di localStorage browser (STORAGE_KEY). Tidak ada server/database:
   perubahan hanya tersimpan di browser yang sama. Lihat catatan di admin.html. */

const AMORA_STORAGE_KEY = 'amora_products_v1';
const AMORA_WA_DEFAULT_NUMBER = '628000000000';

const AMORA_DEFAULT_PRODUCTS = [
  {
    id: 'p1',
    kicker: 'Leci Kalengan',
    name: 'Herring Lychee 567gr',
    desc: 'Leci utuh dalam sirup dengan rasa manis segar yang konsisten, cocok untuk campuran minuman maupun dessert.',
    badge: 'Promo Ekstra',
    priceMode: 'contact',
    price: '',
    contactText: 'Hubungi untuk harga',
    rating: '5.0',
    location: 'Jakarta',
    photo: '',
    waNumber: '',
    waMessage: 'Halo Amora Global, saya ingin memesan {nama}'
  },
  {
    id: 'p2',
    kicker: 'Leci Premium',
    name: 'Red Boat Lychee 567gr',
    desc: 'Varian leci premium dengan tekstur buah yang lebih kenyal dan sirup yang lebih kental, favorit pelanggan horeca.',
    badge: 'Promo Ekstra',
    priceMode: 'contact',
    price: '',
    contactText: 'Hubungi untuk harga',
    rating: '5.0',
    location: 'Jakarta',
    photo: '',
    waNumber: '',
    waMessage: 'Halo Amora Global, saya ingin memesan {nama}'
  },
  {
    id: 'p3',
    kicker: 'Lini Lainnya',
    name: 'Buah Kaleng Lain',
    desc: 'Kelengkeng, koktail buah, nata de coco, dan pilihan buah kaleng lain — tersedia sesuai permintaan mitra.',
    badge: '',
    priceMode: 'contact',
    price: '',
    contactText: 'Tanya ketersediaan',
    rating: '5.0',
    location: 'Jakarta',
    photo: '',
    waNumber: '',
    waMessage: 'Halo Amora Global, saya ingin menanyakan {nama}'
  }
];

function amoraGetProducts(){
  try{
    const raw = localStorage.getItem(AMORA_STORAGE_KEY);
    if(!raw) return JSON.parse(JSON.stringify(AMORA_DEFAULT_PRODUCTS));
    const parsed = JSON.parse(raw);
    if(!Array.isArray(parsed) || parsed.length === 0) return JSON.parse(JSON.stringify(AMORA_DEFAULT_PRODUCTS));
    return parsed;
  }catch(e){
    return JSON.parse(JSON.stringify(AMORA_DEFAULT_PRODUCTS));
  }
}

function amoraSaveProducts(list){
  localStorage.setItem(AMORA_STORAGE_KEY, JSON.stringify(list));
}

function amoraResetProducts(){
  localStorage.removeItem(AMORA_STORAGE_KEY);
}

function amoraWaLink(product){
  const number = (product.waNumber && product.waNumber.trim()) ? product.waNumber.trim() : AMORA_WA_DEFAULT_NUMBER;
  const template = product.waMessage && product.waMessage.trim() ? product.waMessage : 'Halo Amora Global, saya ingin memesan {nama}';
  const text = template.replace('{nama}', product.name || '');
  return 'https://wa.me/' + number.replace(/[^0-9]/g,'') + '?text=' + encodeURIComponent(text);
}
