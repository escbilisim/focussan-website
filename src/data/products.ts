/**
 * Ürünlerimiz sayfası görselleri (public/images/urunler/).
 * Çanak antenlerde her ürün ön + arka fotoğraf çiftidir.
 * plate: fotoğrafın üzerinde yazan arka bağlantı ölçüsü (cm).
 */
export const DISHES = [
  { size: '60', plate: '14,5 × 16,5', front: '/images/urunler/canak-60-on.webp', back: '/images/urunler/canak-60-arka.webp' },
  { size: '70', plate: '14,5 × 16,5', front: '/images/urunler/canak-70-on.webp', back: '/images/urunler/canak-70-arka.webp' },
  { size: '80', plate: '14,5 × 16,5', front: '/images/urunler/canak-801-on.webp', back: '/images/urunler/canak-801-arka.webp' },
  { size: '80', plate: '19 × 19', front: '/images/urunler/canak-802-on.webp', back: '/images/urunler/canak-802-arka.webp' },
  { size: '80', plate: '24 × 24', front: '/images/urunler/canak-803-on.webp', back: '/images/urunler/canak-803-arka.webp' },
  { size: '90', plate: '24 × 24', front: '/images/urunler/canak-90-on.webp', back: '/images/urunler/canak-90-arka.webp' },
  { size: '110', plate: '24 × 24', front: '/images/urunler/canak-110-on.webp', back: '/images/urunler/canak-110-arka.webp' },
  { size: '120', plate: '24 × 24', front: '/images/urunler/canak-1201-on.webp', back: '/images/urunler/canak-1201-arka.webp' },
  { size: '120', plate: '30 × 30', front: '/images/urunler/canak-1202-on.webp', back: '/images/urunler/canak-1202-arka.webp' },
];

// DİKKAT: 65 cm geniş modelin görselindeki "Kol Boyu 26cm / Kalınlık 44mm" yazısı müşteriye doğrulatılacak.
export const TV_MOUNTS = [
  { width: 27, type: { tr: 'Dar', en: 'Narrow' }, src: '/images/urunler/aparat-dar-27.webp' },
  { width: 40, type: { tr: 'Dar', en: 'Narrow' }, src: '/images/urunler/aparat-dar-40.webp' },
  { width: 50, type: { tr: 'Dar', en: 'Narrow' }, src: '/images/urunler/aparat-dar-50.webp' },
  { width: 65, type: { tr: 'Dar', en: 'Narrow' }, src: '/images/urunler/aparat-dar-65.webp' },
  { width: 70, type: { tr: 'Dar', en: 'Narrow' }, src: '/images/urunler/aparat-dar-70.webp' },
  { width: 45, type: { tr: 'Geniş', en: 'Wide' }, src: '/images/urunler/aparat-genis-45.webp' },
  { width: 65, type: { tr: 'Geniş', en: 'Wide' }, src: '/images/urunler/aparat-genis-65.webp' },
  { width: 75, type: { tr: 'Geniş', en: 'Wide' }, src: '/images/urunler/aparat-genis-75.webp' },
  { width: 80, type: { tr: 'Geniş', en: 'Wide' }, src: '/images/urunler/aparat-genis-80.webp' },
  { width: 100, type: { tr: 'Geniş', en: 'Wide' }, src: '/images/urunler/aparat-genis-100.webp' },
];
