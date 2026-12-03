/* =========================================================
   PHONESHOP — Main Application Logic (Vanilla JavaScript)
   98 Real Smartphones | LocalStorage | Cart | Quick View | AI
   ========================================================= */

"use strict";

/**
 * Generates a crisp inline SVG fallback image if any external image fails to load.
 * Attached globally so inline onerror handlers can call it immediately.
 */
window.createPhoneFallback = function createPhoneFallback(name, brand) {
  const safeName = String(name || "Smartphone").slice(0, 26);
  const safeBrand = String(brand || "PHONESHOP").toUpperCase();
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="320" height="400" viewBox="0 0 320 400">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#3b82f6"/>
          <stop offset="100%" stop-color="#8b5cf6"/>
        </linearGradient>
      </defs>
      <rect width="320" height="400" rx="24" fill="#f8fafc"/>
      <rect x="85" y="42" width="150" height="290" rx="24" fill="#0f172a" stroke="#334155" stroke-width="4"/>
      <rect x="94" y="54" width="132" height="266" rx="18" fill="url(#g)" opacity="0.9"/>
      <rect x="136" y="62" width="48" height="10" rx="5" fill="#0f172a"/>
      <text x="160" y="185" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-size="13" font-weight="700">${safeBrand}</text>
      <text x="160" y="210" text-anchor="middle" fill="#e2e8f0" font-family="Arial,sans-serif" font-size="12">${safeName}</text>
      <text x="160" y="366" text-anchor="middle" fill="#475569" font-family="Arial,sans-serif" font-size="12" font-weight="700">PHONESHOP</text>
    </svg>
  `.trim();
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
};

/* =========================================================
   98 Real Smartphones Database (Verified Image URLs)
   ========================================================= */
const PHONES = [
  // ---------------- APPLE (15) ----------------
  {
    id: 1,
    name: "iPhone 16 Pro Max",
    brand: "Apple",
    price: 1199,
    oldPrice: 1299,
    ram: "8 GB",
    storage: "256 GB",
    camera: "48 MP + 48 MP + 12 MP (5x Telephoto)",
    battery: "4685 mAh",
    display: '6.9" LTPO Super Retina XDR OLED 120Hz',
    processor: "Apple A18 Pro (3nm)",
    rating: 4.9,
    popular: 100,
    tags: ["flagman", "camera", "gaming"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16-pro-max.jpg"
  },
  {
    id: 2,
    name: "iPhone 16 Pro",
    brand: "Apple",
    price: 999,
    oldPrice: 1099,
    ram: "8 GB",
    storage: "128 GB",
    camera: "48 MP + 48 MP + 12 MP (5x Telephoto)",
    battery: "3582 mAh",
    display: '6.3" LTPO Super Retina XDR OLED 120Hz',
    processor: "Apple A18 Pro (3nm)",
    rating: 4.9,
    popular: 97,
    tags: ["flagman", "camera", "gaming"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16-pro.jpg"
  },
  {
    id: 3,
    name: "iPhone 16 Plus",
    brand: "Apple",
    price: 899,
    oldPrice: 949,
    ram: "8 GB",
    storage: "128 GB",
    camera: "48 MP + 12 MP Dual Pixel",
    battery: "4674 mAh",
    display: '6.7" Super Retina XDR OLED',
    processor: "Apple A18 (3nm)",
    rating: 4.7,
    popular: 88,
    tags: ["flagman", "battery"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16-plus.jpg"
  },
  {
    id: 4,
    name: "iPhone 16",
    brand: "Apple",
    price: 799,
    oldPrice: 849,
    ram: "8 GB",
    storage: "128 GB",
    camera: "48 MP + 12 MP Fusion",
    battery: "3561 mAh",
    display: '6.1" Super Retina XDR OLED',
    processor: "Apple A18 (3nm)",
    rating: 4.8,
    popular: 93,
    tags: ["flagman"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16.jpg"
  },
  {
    id: 5,
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    price: 1049,
    oldPrice: 1199,
    ram: "8 GB",
    storage: "256 GB",
    camera: "48 MP + 12 MP + 12 MP (5x Optical)",
    battery: "4441 mAh",
    display: '6.7" LTPO OLED 120Hz',
    processor: "Apple A17 Pro (3nm)",
    rating: 4.9,
    popular: 96,
    tags: ["flagman", "camera", "gaming"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-pro-max.jpg"
  },
  {
    id: 6,
    name: "iPhone 15 Pro",
    brand: "Apple",
    price: 899,
    oldPrice: 999,
    ram: "8 GB",
    storage: "128 GB",
    camera: "48 MP + 12 MP + 12 MP (3x Telephoto)",
    battery: "3274 mAh",
    display: '6.1" LTPO OLED 120Hz',
    processor: "Apple A17 Pro (3nm)",
    rating: 4.8,
    popular: 92,
    tags: ["flagman", "camera"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-pro.jpg"
  },
  {
    id: 7,
    name: "iPhone 15 Plus",
    brand: "Apple",
    price: 769,
    oldPrice: 899,
    ram: "6 GB",
    storage: "128 GB",
    camera: "48 MP + 12 MP",
    battery: "4383 mAh",
    display: '6.7" Super Retina XDR OLED',
    processor: "Apple A16 Bionic",
    rating: 4.7,
    popular: 83,
    tags: ["battery"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-plus-.jpg"
  },
  {
    id: 8,
    name: "iPhone 15",
    brand: "Apple",
    price: 689,
    oldPrice: 799,
    ram: "6 GB",
    storage: "128 GB",
    camera: "48 MP + 12 MP",
    battery: "3349 mAh",
    display: '6.1" Super Retina XDR OLED',
    processor: "Apple A16 Bionic",
    rating: 4.8,
    popular: 91,
    tags: ["camera"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15.jpg"
  },
  {
    id: 9,
    name: "iPhone 14 Pro Max",
    brand: "Apple",
    price: 849,
    oldPrice: 1049,
    ram: "6 GB",
    storage: "128 GB",
    camera: "48 MP + 12 MP + 12 MP",
    battery: "4323 mAh",
    display: '6.7" LTPO OLED 120Hz',
    processor: "Apple A16 Bionic",
    rating: 4.8,
    popular: 89,
    tags: ["camera"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14-pro-max-.jpg"
  },
  {
    id: 10,
    name: "iPhone 14 Pro",
    brand: "Apple",
    price: 749,
    oldPrice: 929,
    ram: "6 GB",
    storage: "128 GB",
    camera: "48 MP + 12 MP + 12 MP",
    battery: "3200 mAh",
    display: '6.1" LTPO OLED 120Hz',
    processor: "Apple A16 Bionic",
    rating: 4.7,
    popular: 85,
    tags: ["camera"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14-pro.jpg"
  },
  {
    id: 11,
    name: "iPhone 14",
    brand: "Apple",
    price: 579,
    oldPrice: 699,
    ram: "6 GB",
    storage: "128 GB",
    camera: "12 MP + 12 MP Dual",
    battery: "3279 mAh",
    display: '6.1" Super Retina XDR OLED',
    processor: "Apple A15 Bionic",
    rating: 4.6,
    popular: 82,
    tags: [],
    image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14.jpg"
  },
  {
    id: 12,
    name: "iPhone 13 Pro Max",
    brand: "Apple",
    price: 649,
    oldPrice: 799,
    ram: "6 GB",
    storage: "128 GB",
    camera: "12 MP + 12 MP + 12 MP",
    battery: "4352 mAh",
    display: '6.7" Super Retina XDR 120Hz',
    processor: "Apple A15 Bionic",
    rating: 4.8,
    popular: 84,
    tags: ["battery"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13-pro-max.jpg"
  },
  {
    id: 13,
    name: "iPhone 13",
    brand: "Apple",
    price: 499,
    oldPrice: 599,
    ram: "4 GB",
    storage: "128 GB",
    camera: "12 MP + 12 MP Dual",
    battery: "3240 mAh",
    display: '6.1" Super Retina XDR OLED',
    processor: "Apple A15 Bionic",
    rating: 4.7,
    popular: 90,
    tags: [],
    image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13.jpg"
  },
  {
    id: 14,
    name: "iPhone 12",
    brand: "Apple",
    price: 389,
    oldPrice: 479,
    ram: "4 GB",
    storage: "128 GB",
    camera: "12 MP + 12 MP Dual",
    battery: "2815 mAh",
    display: '6.1" Super Retina XDR OLED',
    processor: "Apple A14 Bionic",
    rating: 4.5,
    popular: 74,
    tags: [],
    image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-12.jpg"
  },
  {
    id: 15,
    name: "iPhone 11",
    brand: "Apple",
    price: 299,
    oldPrice: 379,
    ram: "4 GB",
    storage: "128 GB",
    camera: "12 MP + 12 MP Dual",
    battery: "3110 mAh",
    display: '6.1" Liquid Retina IPS LCD',
    processor: "Apple A13 Bionic",
    rating: 4.5,
    popular: 76,
    tags: ["budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-11.jpg"
  },

  // ---------------- SAMSUNG (16) ----------------
  {
    id: 16,
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    price: 1149,
    oldPrice: 1299,
    ram: "12 GB",
    storage: "256 GB",
    camera: "200 MP + 50 MP + 12 MP + 10 MP (5x)",
    battery: "5000 mAh",
    display: '6.8" Dynamic LTPO AMOLED 2X 120Hz',
    processor: "Snapdragon 8 Gen 3 for Galaxy",
    rating: 4.9,
    popular: 99,
    tags: ["flagman", "camera", "gaming", "battery"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s24-ultra-5g-sm-s928.jpg"
  },
  {
    id: 17,
    name: "Samsung Galaxy S24+",
    brand: "Samsung",
    price: 899,
    oldPrice: 999,
    ram: "12 GB",
    storage: "256 GB",
    camera: "50 MP + 10 MP + 12 MP",
    battery: "4900 mAh",
    display: '6.7" QHD+ Dynamic AMOLED 2X 120Hz',
    processor: "Exynos 2400 / Snapdragon 8 Gen 3",
    rating: 4.8,
    popular: 89,
    tags: ["flagman"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s24-plus-5g-sm-s926.jpg"
  },
  {
    id: 18,
    name: "Samsung Galaxy S24",
    brand: "Samsung",
    price: 729,
    oldPrice: 799,
    ram: "8 GB",
    storage: "256 GB",
    camera: "50 MP + 10 MP + 12 MP",
    battery: "4000 mAh",
    display: '6.2" Dynamic LTPO AMOLED 2X 120Hz',
    processor: "Exynos 2400 / Snapdragon 8 Gen 3",
    rating: 4.7,
    popular: 88,
    tags: ["flagman"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s24-5g-sm-s921.jpg"
  },
  {
    id: 19,
    name: "Samsung Galaxy S24 FE",
    brand: "Samsung",
    price: 589,
    oldPrice: 649,
    ram: "8 GB",
    storage: "256 GB",
    camera: "50 MP + 8 MP + 12 MP",
    battery: "4700 mAh",
    display: '6.7" Dynamic AMOLED 2X 120Hz',
    processor: "Exynos 2400e",
    rating: 4.6,
    popular: 84,
    tags: [],
    image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s24-fe-r1.jpg"
  },
  {
    id: 20,
    name: "Samsung Galaxy S23 Ultra",
    brand: "Samsung",
    price: 879,
    oldPrice: 1099,
    ram: "12 GB",
    storage: "256 GB",
    camera: "200 MP + 10 MP + 10 MP + 12 MP (10x)",
    battery: "5000 mAh",
    display: '6.8" Dynamic AMOLED 2X 120Hz',
    processor: "Snapdragon 8 Gen 2",
    rating: 4.9,
    popular: 94,
    tags: ["flagman", "camera", "battery"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s23-ultra-5g.jpg"
  },
  {
    id: 21,
    name: "Samsung Galaxy S23",
    brand: "Samsung",
    price: 549,
    oldPrice: 699,
    ram: "8 GB",
    storage: "256 GB",
    camera: "50 MP + 10 MP + 12 MP",
    battery: "3900 mAh",
    display: '6.1" Dynamic AMOLED 2X 120Hz',
    processor: "Snapdragon 8 Gen 2",
    rating: 4.7,
    popular: 86,
    tags: ["gaming"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s23-5g.jpg"
  },
  {
    id: 22,
    name: "Samsung Galaxy Z Fold6",
    brand: "Samsung",
    price: 1649,
    oldPrice: 1899,
    ram: "12 GB",
    storage: "512 GB",
    camera: "50 MP + 10 MP + 12 MP",
    battery: "4400 mAh",
    display: '7.6" Foldable Dynamic AMOLED 2X 120Hz',
    processor: "Snapdragon 8 Gen 3",
    rating: 4.8,
    popular: 91,
    tags: ["flagman", "foldable"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-fold6.jpg"
  },
  {
    id: 23,
    name: "Samsung Galaxy Z Flip6",
    brand: "Samsung",
    price: 949,
    oldPrice: 1099,
    ram: "12 GB",
    storage: "256 GB",
    camera: "50 MP + 12 MP Dual",
    battery: "4000 mAh",
    display: '6.7" Foldable AMOLED 120Hz',
    processor: "Snapdragon 8 Gen 3",
    rating: 4.7,
    popular: 87,
    tags: ["foldable"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-flip6.jpg"
  },
  {
    id: 24,
    name: "Samsung Galaxy Z Fold5",
    brand: "Samsung",
    price: 1299,
    oldPrice: 1699,
    ram: "12 GB",
    storage: "256 GB",
    camera: "50 MP + 10 MP + 12 MP",
    battery: "4400 mAh",
    display: '7.6" Foldable Dynamic AMOLED 2X',
    processor: "Snapdragon 8 Gen 2",
    rating: 4.7,
    popular: 80,
    tags: ["foldable"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-fold5-5g.jpg"
  },
  {
    id: 25,
    name: "Samsung Galaxy Z Flip5",
    brand: "Samsung",
    price: 729,
    oldPrice: 999,
    ram: "8 GB",
    storage: "256 GB",
    camera: "12 MP + 12 MP",
    battery: "3700 mAh",
    display: '6.7" Foldable AMOLED 120Hz',
    processor: "Snapdragon 8 Gen 2",
    rating: 4.6,
    popular: 78,
    tags: ["foldable"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-flip5-5g.jpg"
  },
  {
    id: 26,
    name: "Samsung Galaxy A55 5G",
    brand: "Samsung",
    price: 389,
    oldPrice: 449,
    ram: "8 GB",
    storage: "256 GB",
    camera: "50 MP + 12 MP + 5 MP OIS",
    battery: "5000 mAh",
    display: '6.6" Super AMOLED 120Hz',
    processor: "Exynos 1480",
    rating: 4.7,
    popular: 95,
    tags: ["battery", "budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a55.jpg"
  },
  {
    id: 27,
    name: "Samsung Galaxy A54 5G",
    brand: "Samsung",
    price: 329,
    oldPrice: 399,
    ram: "8 GB",
    storage: "128 GB",
    camera: "50 MP + 12 MP + 5 MP",
    battery: "5000 mAh",
    display: '6.4" Super AMOLED 120Hz',
    processor: "Exynos 1380",
    rating: 4.6,
    popular: 85,
    tags: ["battery", "budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a54.jpg"
  },
  {
    id: 28,
    name: "Samsung Galaxy A35 5G",
    brand: "Samsung",
    price: 299,
    oldPrice: 359,
    ram: "8 GB",
    storage: "128 GB",
    camera: "50 MP + 8 MP + 5 MP OIS",
    battery: "5000 mAh",
    display: '6.6" Super AMOLED 120Hz',
    processor: "Exynos 1380",
    rating: 4.6,
    popular: 87,
    tags: ["battery", "budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a35.jpg"
  },
  {
    id: 29,
    name: "Samsung Galaxy A25 5G",
    brand: "Samsung",
    price: 229,
    oldPrice: 279,
    ram: "6 GB",
    storage: "128 GB",
    camera: "50 MP + 8 MP + 2 MP",
    battery: "5000 mAh",
    display: '6.5" Super AMOLED 120Hz',
    processor: "Exynos 1280",
    rating: 4.4,
    popular: 79,
    tags: ["budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a25.jpg"
  },
  {
    id: 30,
    name: "Samsung Galaxy A15 5G",
    brand: "Samsung",
    price: 179,
    oldPrice: 219,
    ram: "6 GB",
    storage: "128 GB",
    camera: "50 MP + 5 MP + 2 MP",
    battery: "5000 mAh",
    display: '6.5" Super AMOLED 90Hz',
    processor: "Dimensity 6100+",
    rating: 4.4,
    popular: 81,
    tags: ["budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a15-5g.jpg"
  },
  {
    id: 31,
    name: "Samsung Galaxy M55 5G",
    brand: "Samsung",
    price: 349,
    oldPrice: 419,
    ram: "8 GB",
    storage: "256 GB",
    camera: "50 MP + 8 MP + 2 MP + 50 MP Selfie",
    battery: "5000 mAh (45W)",
    display: '6.7" Super AMOLED+ 120Hz',
    processor: "Snapdragon 7 Gen 1",
    rating: 4.5,
    popular: 77,
    tags: ["battery", "budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-m55.jpg"
  },

  // ---------------- XIAOMI (14) ----------------
  {
    id: 32,
    name: "Xiaomi 14 Ultra",
    brand: "Xiaomi",
    price: 999,
    oldPrice: 1199,
    ram: "16 GB",
    storage: "512 GB",
    camera: "50 MP Quad Leica (1-inch Sensor)",
    battery: "5000 mAh (90W)",
    display: '6.73" LTPO AMOLED 120Hz',
    processor: "Snapdragon 8 Gen 3",
    rating: 4.9,
    popular: 98,
    tags: ["flagman", "camera"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-14-ultra-new.jpg"
  },
  {
    id: 33,
    name: "Xiaomi 14 Pro",
    brand: "Xiaomi",
    price: 849,
    oldPrice: 949,
    ram: "12 GB",
    storage: "256 GB",
    camera: "50 MP Triple Leica",
    battery: "4880 mAh (120W)",
    display: '6.73" LTPO AMOLED 120Hz',
    processor: "Snapdragon 8 Gen 3",
    rating: 4.8,
    popular: 87,
    tags: ["flagman", "camera", "gaming"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-14-pro.jpg"
  },
  {
    id: 34,
    name: "Xiaomi 14",
    brand: "Xiaomi",
    price: 699,
    oldPrice: 799,
    ram: "12 GB",
    storage: "256 GB",
    camera: "50 MP Triple Leica",
    battery: "4610 mAh (90W)",
    display: '6.36" LTPO OLED 120Hz',
    processor: "Snapdragon 8 Gen 3",
    rating: 4.8,
    popular: 92,
    tags: ["flagman", "camera", "gaming"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-14.jpg"
  },
  {
    id: 35,
    name: "Xiaomi 14T Pro",
    brand: "Xiaomi",
    price: 649,
    oldPrice: 749,
    ram: "12 GB",
    storage: "512 GB",
    camera: "50 MP Triple Leica",
    battery: "5000 mAh (120W)",
    display: '6.67" AMOLED 144Hz',
    processor: "Dimensity 9300+",
    rating: 4.8,
    popular: 91,
    tags: ["gaming", "camera", "battery"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-14t-pro.jpg"
  },
  {
    id: 36,
    name: "Xiaomi 14T",
    brand: "Xiaomi",
    price: 499,
    oldPrice: 579,
    ram: "12 GB",
    storage: "256 GB",
    camera: "50 MP Triple Leica",
    battery: "5000 mAh (67W)",
    display: '6.67" AMOLED 144Hz',
    processor: "Dimensity 8300 Ultra",
    rating: 4.7,
    popular: 86,
    tags: ["camera", "gaming"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-14t.jpg"
  },
  {
    id: 37,
    name: "Xiaomi 13 Ultra",
    brand: "Xiaomi",
    price: 799,
    oldPrice: 999,
    ram: "12 GB",
    storage: "256 GB",
    camera: "50 MP Quad Leica",
    battery: "5000 mAh (90W)",
    display: '6.73" LTPO AMOLED 120Hz',
    processor: "Snapdragon 8 Gen 2",
    rating: 4.8,
    popular: 83,
    tags: ["camera"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-13-ultra.jpg"
  },
  {
    id: 38,
    name: "Xiaomi 13T Pro",
    brand: "Xiaomi",
    price: 529,
    oldPrice: 649,
    ram: "12 GB",
    storage: "512 GB",
    camera: "50 MP Leica",
    battery: "5000 mAh (120W)",
    display: '6.67" AMOLED 144Hz',
    processor: "Dimensity 9200+",
    rating: 4.7,
    popular: 85,
    tags: ["gaming", "battery"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-13t-pro.jpg"
  },
  {
    id: 39,
    name: "Xiaomi 13 Lite",
    brand: "Xiaomi",
    price: 339,
    oldPrice: 419,
    ram: "8 GB",
    storage: "256 GB",
    camera: "50 MP + 8 MP + 2 MP",
    battery: "4500 mAh (67W)",
    display: '6.55" AMOLED 120Hz',
    processor: "Snapdragon 7 Gen 1",
    rating: 4.5,
    popular: 74,
    tags: ["budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-13-lite.jpg"
  },
  {
    id: 40,
    name: "Xiaomi Redmi Note 13 Pro+",
    brand: "Xiaomi",
    price: 369,
    oldPrice: 449,
    ram: "12 GB",
    storage: "512 GB",
    camera: "200 MP + 8 MP + 2 MP OIS",
    battery: "5000 mAh (120W)",
    display: '6.67" Curved AMOLED 120Hz',
    processor: "Dimensity 7200 Ultra",
    rating: 4.8,
    popular: 94,
    tags: ["camera", "battery", "budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-13-pro-plus.jpg"
  },
  {
    id: 41,
    name: "Xiaomi Redmi Note 13 Pro",
    brand: "Xiaomi",
    price: 289,
    oldPrice: 349,
    ram: "8 GB",
    storage: "256 GB",
    camera: "200 MP + 8 MP + 2 MP OIS",
    battery: "5100 mAh (67W)",
    display: '6.67" AMOLED 120Hz',
    processor: "Snapdragon 7s Gen 2",
    rating: 4.7,
    popular: 90,
    tags: ["camera", "budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-13-pro-5g.jpg"
  },
  {
    id: 42,
    name: "Xiaomi Redmi Note 13 5G",
    brand: "Xiaomi",
    price: 209,
    oldPrice: 249,
    ram: "8 GB",
    storage: "256 GB",
    camera: "108 MP + 8 MP + 2 MP",
    battery: "5000 mAh (33W)",
    display: '6.67" AMOLED 120Hz',
    processor: "Dimensity 6080",
    rating: 4.5,
    popular: 86,
    tags: ["budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-13-5g.jpg"
  },
  {
    id: 43,
    name: "Xiaomi Redmi Note 12 Pro",
    brand: "Xiaomi",
    price: 229,
    oldPrice: 289,
    ram: "8 GB",
    storage: "256 GB",
    camera: "108 MP + 8 MP + 2 MP",
    battery: "5000 mAh (67W)",
    display: '6.67" AMOLED 120Hz',
    processor: "Snapdragon 732G",
    rating: 4.5,
    popular: 76,
    tags: ["budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-12-pro-4g.jpg"
  },
  {
    id: 44,
    name: "Xiaomi Redmi 13C",
    brand: "Xiaomi",
    price: 129,
    oldPrice: 159,
    ram: "6 GB",
    storage: "128 GB",
    camera: "50 MP AI Dual",
    battery: "5000 mAh",
    display: '6.74" IPS LCD 90Hz',
    processor: "Helio G85",
    rating: 4.3,
    popular: 80,
    tags: ["budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-13c.jpg"
  },
  {
    id: 45,
    name: "Xiaomi Mix Fold 3",
    brand: "Xiaomi",
    price: 1199,
    oldPrice: 1450,
    ram: "16 GB",
    storage: "512 GB",
    camera: "50 MP Quad Leica",
    battery: "4800 mAh (67W)",
    display: '8.03" Foldable LTPO OLED+ 120Hz',
    processor: "Snapdragon 8 Gen 2",
    rating: 4.8,
    popular: 78,
    tags: ["foldable", "flagman"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-mix-fold3-.jpg"
  },

  // ---------------- GOOGLE PIXEL (9) ----------------
  {
    id: 46,
    name: "Google Pixel 9 Pro XL",
    brand: "Google Pixel",
    price: 1099,
    oldPrice: 1199,
    ram: "16 GB",
    storage: "256 GB",
    camera: "50 MP + 48 MP + 48 MP (5x Telephoto)",
    battery: "5060 mAh",
    display: '6.8" LTPO Super Actua OLED 120Hz',
    processor: "Google Tensor G4",
    rating: 4.9,
    popular: 95,
    tags: ["flagman", "camera", "battery"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/google-pixel-9-pro-xl-.jpg"
  },
  {
    id: 47,
    name: "Google Pixel 9 Pro",
    brand: "Google Pixel",
    price: 979,
    oldPrice: 1049,
    ram: "16 GB",
    storage: "256 GB",
    camera: "50 MP + 48 MP + 48 MP (5x)",
    battery: "4700 mAh",
    display: '6.3" LTPO Super Actua OLED 120Hz',
    processor: "Google Tensor G4",
    rating: 4.8,
    popular: 91,
    tags: ["flagman", "camera"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/google-pixel-9-pro-.jpg"
  },
  {
    id: 48,
    name: "Google Pixel 9",
    brand: "Google Pixel",
    price: 769,
    oldPrice: 849,
    ram: "12 GB",
    storage: "128 GB",
    camera: "50 MP + 48 MP Ultrawide",
    battery: "4700 mAh",
    display: '6.3" Actua OLED 120Hz',
    processor: "Google Tensor G4",
    rating: 4.7,
    popular: 87,
    tags: ["camera"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/google-pixel-9-.jpg"
  },
  {
    id: 49,
    name: "Google Pixel 9 Pro Fold",
    brand: "Google Pixel",
    price: 1699,
    oldPrice: 1799,
    ram: "16 GB",
    storage: "256 GB",
    camera: "48 MP + 10.8 MP + 10.5 MP (5x)",
    battery: "4650 mAh",
    display: '8.0" Super Actua Flex LTPO OLED 120Hz',
    processor: "Google Tensor G4",
    rating: 4.8,
    popular: 82,
    tags: ["foldable", "flagman"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/google-pixel-9-pro-fold-.jpg"
  },
  {
    id: 50,
    name: "Google Pixel 8 Pro",
    brand: "Google Pixel",
    price: 699,
    oldPrice: 999,
    ram: "12 GB",
    storage: "256 GB",
    camera: "50 MP + 48 MP + 48 MP",
    battery: "5050 mAh",
    display: '6.7" LTPO OLED 120Hz',
    processor: "Google Tensor G3",
    rating: 4.8,
    popular: 89,
    tags: ["camera", "battery"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/google-pixel-8-pro.jpg"
  },
  {
    id: 51,
    name: "Google Pixel 8",
    brand: "Google Pixel",
    price: 519,
    oldPrice: 699,
    ram: "8 GB",
    storage: "128 GB",
    camera: "50 MP + 12 MP",
    battery: "4575 mAh",
    display: '6.2" Actua OLED 120Hz',
    processor: "Google Tensor G3",
    rating: 4.7,
    popular: 85,
    tags: ["camera"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/google-pixel-8.jpg"
  },
  {
    id: 52,
    name: "Google Pixel 8a",
    brand: "Google Pixel",
    price: 429,
    oldPrice: 499,
    ram: "8 GB",
    storage: "128 GB",
    camera: "64 MP + 13 MP",
    battery: "4492 mAh",
    display: '6.1" OLED 120Hz',
    processor: "Google Tensor G3",
    rating: 4.7,
    popular: 88,
    tags: ["camera", "budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/google-pixel-8a.jpg"
  },
  {
    id: 53,
    name: "Google Pixel 7 Pro",
    brand: "Google Pixel",
    price: 469,
    oldPrice: 749,
    ram: "12 GB",
    storage: "128 GB",
    camera: "50 MP + 48 MP + 12 MP (5x)",
    battery: "5000 mAh",
    display: '6.7" LTPO AMOLED 120Hz',
    processor: "Google Tensor G2",
    rating: 4.6,
    popular: 80,
    tags: ["camera"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/google-pixel7-pro-new.jpg"
  },
  {
    id: 54,
    name: "Google Pixel 7a",
    brand: "Google Pixel",
    price: 339,
    oldPrice: 449,
    ram: "8 GB",
    storage: "128 GB",
    camera: "64 MP + 13 MP",
    battery: "4385 mAh",
    display: '6.1" OLED 90Hz',
    processor: "Google Tensor G2",
    rating: 4.6,
    popular: 78,
    tags: ["camera", "budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/google-pixel-7a.jpg"
  },

  // ---------------- ONEPLUS (8) ----------------
  {
    id: 55,
    name: "OnePlus 12",
    brand: "OnePlus",
    price: 749,
    oldPrice: 849,
    ram: "16 GB",
    storage: "512 GB",
    camera: "50 MP + 64 MP + 48 MP Hasselblad",
    battery: "5400 mAh (100W)",
    display: '6.82" LTPO AMOLED 120Hz',
    processor: "Snapdragon 8 Gen 3",
    rating: 4.9,
    popular: 94,
    tags: ["flagman", "gaming", "battery", "camera"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/oneplus-12.jpg"
  },
  {
    id: 56,
    name: "OnePlus 12R",
    brand: "OnePlus",
    price: 479,
    oldPrice: 549,
    ram: "16 GB",
    storage: "256 GB",
    camera: "50 MP + 8 MP + 2 MP",
    battery: "5500 mAh (100W)",
    display: '6.78" LTPO4 AMOLED 120Hz',
    processor: "Snapdragon 8 Gen 2",
    rating: 4.8,
    popular: 90,
    tags: ["gaming", "battery"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/oneplus-12r.jpg"
  },
  {
    id: 57,
    name: "OnePlus 11",
    brand: "OnePlus",
    price: 539,
    oldPrice: 699,
    ram: "16 GB",
    storage: "256 GB",
    camera: "50 MP + 32 MP + 48 MP Hasselblad",
    battery: "5000 mAh (100W)",
    display: '6.7" LTPO3 Fluid AMOLED 120Hz',
    processor: "Snapdragon 8 Gen 2",
    rating: 4.7,
    popular: 82,
    tags: ["gaming"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/oneplus-11.jpg"
  },
  {
    id: 58,
    name: "OnePlus Open",
    brand: "OnePlus",
    price: 1349,
    oldPrice: 1699,
    ram: "16 GB",
    storage: "512 GB",
    camera: "48 MP + 64 MP + 48 MP Hasselblad",
    battery: "4805 mAh (67W)",
    display: '7.82" Foldable LTPO3 OLED 120Hz',
    processor: "Snapdragon 8 Gen 2",
    rating: 4.9,
    popular: 85,
    tags: ["foldable", "flagman", "camera"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/oneplus-open-10.jpg"
  },
  {
    id: 59,
    name: "OnePlus Nord 4",
    brand: "OnePlus",
    price: 429,
    oldPrice: 499,
    ram: "12 GB",
    storage: "256 GB",
    camera: "50 MP + 8 MP OIS",
    battery: "5500 mAh (100W)",
    display: '6.74" Fluid AMOLED 120Hz',
    processor: "Snapdragon 7+ Gen 3",
    rating: 4.7,
    popular: 88,
    tags: ["battery", "gaming", "budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/oneplus-nord4.jpg"
  },
  {
    id: 60,
    name: "OnePlus Nord CE4",
    brand: "OnePlus",
    price: 299,
    oldPrice: 349,
    ram: "8 GB",
    storage: "256 GB",
    camera: "50 MP + 8 MP OIS",
    battery: "5500 mAh (100W)",
    display: '6.7" Fluid AMOLED 120Hz',
    processor: "Snapdragon 7 Gen 3",
    rating: 4.6,
    popular: 83,
    tags: ["battery", "budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/oneplus-nord-ce4-.jpg"
  },
  {
    id: 61,
    name: "OnePlus Nord 3",
    brand: "OnePlus",
    price: 349,
    oldPrice: 429,
    ram: "16 GB",
    storage: "256 GB",
    camera: "50 MP + 8 MP + 2 MP",
    battery: "5000 mAh (80W)",
    display: '6.74" Fluid AMOLED 120Hz',
    processor: "Dimensity 9000",
    rating: 4.6,
    popular: 79,
    tags: ["gaming", "budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/oneplus-nord-3r.jpg"
  },
  {
    id: 62,
    name: "OnePlus 10 Pro",
    brand: "OnePlus",
    price: 439,
    oldPrice: 649,
    ram: "12 GB",
    storage: "256 GB",
    camera: "48 MP + 8 MP + 50 MP Hasselblad",
    battery: "5000 mAh (80W)",
    display: '6.7" LTPO2 Fluid AMOLED 120Hz',
    processor: "Snapdragon 8 Gen 1",
    rating: 4.5,
    popular: 72,
    tags: [],
    image: "https://fdn2.gsmarena.com/vv/bigpic/oneplus-10-pro.jpg"
  },

  // ---------------- HONOR (7) ----------------
  {
    id: 63,
    name: "Honor Magic6 Pro",
    brand: "Honor",
    price: 949,
    oldPrice: 1099,
    ram: "12 GB",
    storage: "512 GB",
    camera: "50 MP + 180 MP Periscope + 50 MP",
    battery: "5600 mAh (80W)",
    display: '6.8" LTPO OLED 120Hz',
    processor: "Snapdragon 8 Gen 3",
    rating: 4.9,
    popular: 92,
    tags: ["flagman", "camera", "battery"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/honor-magic6-pro.jpg"
  },
  {
    id: 64,
    name: "Honor Magic6",
    brand: "Honor",
    price: 689,
    oldPrice: 779,
    ram: "12 GB",
    storage: "256 GB",
    camera: "50 MP + 32 MP + 50 MP",
    battery: "5450 mAh (66W)",
    display: '6.78" LTPO OLED 120Hz',
    processor: "Snapdragon 8 Gen 3",
    rating: 4.7,
    popular: 80,
    tags: ["flagman", "battery"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/honor-magic6.jpg"
  },
  {
    id: 65,
    name: "Honor Magic V3",
    brand: "Honor",
    price: 1499,
    oldPrice: 1699,
    ram: "12 GB",
    storage: "512 GB",
    camera: "50 MP + 50 MP Periscope + 40 MP",
    battery: "5150 mAh (66W)",
    display: '7.92" Ultra-Thin Foldable OLED 120Hz',
    processor: "Snapdragon 8 Gen 3",
    rating: 4.9,
    popular: 88,
    tags: ["foldable", "flagman"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/honor-magic-v3.jpg"
  },
  {
    id: 66,
    name: "Honor 200 Pro",
    brand: "Honor",
    price: 599,
    oldPrice: 699,
    ram: "12 GB",
    storage: "512 GB",
    camera: "50 MP + 50 MP Telephoto + 12 MP",
    battery: "5200 mAh (100W)",
    display: '6.78" OLED 120Hz',
    processor: "Snapdragon 8s Gen 3",
    rating: 4.8,
    popular: 86,
    tags: ["camera", "battery"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/honor-200-pro-.jpg"
  },
  {
    id: 67,
    name: "Honor 200",
    brand: "Honor",
    price: 419,
    oldPrice: 489,
    ram: "12 GB",
    storage: "256 GB",
    camera: "50 MP + 50 MP + 12 MP Studio Portrait",
    battery: "5200 mAh (100W)",
    display: '6.7" OLED 120Hz',
    processor: "Snapdragon 7 Gen 3",
    rating: 4.7,
    popular: 83,
    tags: ["camera", "battery"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/honor-200-.jpg"
  },
  {
    id: 68,
    name: "Honor 90",
    brand: "Honor",
    price: 329,
    oldPrice: 399,
    ram: "12 GB",
    storage: "512 GB",
    camera: "200 MP + 12 MP + 2 MP",
    battery: "5000 mAh (66W)",
    display: '6.7" AMOLED 120Hz',
    processor: "Snapdragon 7 Gen 1 AE",
    rating: 4.6,
    popular: 79,
    tags: ["camera", "budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/honor-90.jpg"
  },
  {
    id: 69,
    name: "Honor X9b",
    brand: "Honor",
    price: 279,
    oldPrice: 339,
    ram: "12 GB",
    storage: "256 GB",
    camera: "108 MP + 5 MP + 2 MP",
    battery: "5800 mAh (35W)",
    display: '6.78" Ultra-Bounce AMOLED 120Hz',
    processor: "Snapdragon 6 Gen 1",
    rating: 4.7,
    popular: 89,
    tags: ["battery", "budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/honor-x9b.jpg"
  },

  // ---------------- HUAWEI (7) ----------------
  {
    id: 70,
    name: "Huawei Pura 70 Ultra",
    brand: "Huawei",
    price: 1249,
    oldPrice: 1399,
    ram: "16 GB",
    storage: "512 GB",
    camera: "50 MP Retractable 1-inch + 50 MP + 40 MP",
    battery: "5200 mAh (100W)",
    display: '6.8" LTPO OLED 120Hz',
    processor: "Kirin 9010",
    rating: 4.9,
    popular: 93,
    tags: ["flagman", "camera"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/huawei-pura70-ultra.jpg"
  },
  {
    id: 71,
    name: "Huawei Pura 70 Pro",
    brand: "Huawei",
    price: 949,
    oldPrice: 1099,
    ram: "12 GB",
    storage: "512 GB",
    camera: "50 MP + 48 MP Macro Telephoto + 12.5 MP",
    battery: "5050 mAh (100W)",
    display: '6.8" LTPO OLED 120Hz',
    processor: "Kirin 9010",
    rating: 4.8,
    popular: 85,
    tags: ["flagman", "camera"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/huawei-pura70-pro.jpg"
  },
  {
    id: 72,
    name: "Huawei Pura 70",
    brand: "Huawei",
    price: 749,
    oldPrice: 849,
    ram: "12 GB",
    storage: "256 GB",
    camera: "50 MP + 12 MP + 13 MP",
    battery: "4900 mAh (66W)",
    display: '6.6" LTPO OLED 120Hz',
    processor: "Kirin 9000S1",
    rating: 4.7,
    popular: 81,
    tags: ["camera"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/huawei-pura70.jpg"
  },
  {
    id: 73,
    name: "Huawei Mate 60 Pro",
    brand: "Huawei",
    price: 899,
    oldPrice: 1049,
    ram: "12 GB",
    storage: "512 GB",
    camera: "50 MP + 48 MP + 12 MP",
    battery: "5000 mAh (88W)",
    display: '6.82" LTPO OLED 120Hz',
    processor: "Kirin 9000S",
    rating: 4.8,
    popular: 84,
    tags: ["flagman", "camera"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/huawei-mate-60-pro.jpg"
  },
  {
    id: 74,
    name: "Huawei P60 Pro",
    brand: "Huawei",
    price: 729,
    oldPrice: 929,
    ram: "8 GB",
    storage: "256 GB",
    camera: "48 MP + 48 MP Telephoto + 13 MP",
    battery: "4815 mAh (88W)",
    display: '6.67" LTPO OLED 120Hz',
    processor: "Snapdragon 8+ Gen 1",
    rating: 4.7,
    popular: 79,
    tags: ["camera"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/huawei-p60-pro.jpg"
  },
  {
    id: 75,
    name: "Huawei Nova 12 Pro",
    brand: "Huawei",
    price: 499,
    oldPrice: 579,
    ram: "12 GB",
    storage: "256 GB",
    camera: "50 MP + 8 MP + 60 MP Dual Selfie",
    battery: "4600 mAh (100W)",
    display: '6.76" LTPO OLED 120Hz',
    processor: "Kirin 8000",
    rating: 4.5,
    popular: 74,
    tags: [],
    image: "https://fdn2.gsmarena.com/vv/bigpic/huawei-nova-12-pro.jpg"
  },
  {
    id: 76,
    name: "Huawei Mate X5",
    brand: "Huawei",
    price: 1599,
    oldPrice: 1849,
    ram: "16 GB",
    storage: "512 GB",
    camera: "50 MP + 12 MP Periscope + 13 MP",
    battery: "5060 mAh (66W)",
    display: '7.85" Foldable LTPO OLED 120Hz',
    processor: "Kirin 9000S",
    rating: 4.8,
    popular: 77,
    tags: ["foldable", "flagman"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/huawei-mate-x5.jpg"
  },

  // ---------------- ASUS ROG (6) ----------------
  {
    id: 77,
    name: "Asus ROG Phone 8 Pro",
    brand: "Asus ROG",
    price: 1149,
    oldPrice: 1299,
    ram: "24 GB",
    storage: "1 TB",
    camera: "50 MP + 32 MP + 13 MP Gimbal OIS",
    battery: "5500 mAh (65W)",
    display: '6.78" LTPO AMOLED 165Hz',
    processor: "Snapdragon 8 Gen 3",
    rating: 4.9,
    popular: 95,
    tags: ["gaming", "flagman", "battery"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/asus-rog-phone-8-pro.jpg"
  },
  {
    id: 78,
    name: "Asus ROG Phone 8",
    brand: "Asus ROG",
    price: 949,
    oldPrice: 1099,
    ram: "16 GB",
    storage: "256 GB",
    camera: "50 MP + 32 MP + 13 MP",
    battery: "5500 mAh (65W)",
    display: '6.78" LTPO AMOLED 165Hz',
    processor: "Snapdragon 8 Gen 3",
    rating: 4.8,
    popular: 89,
    tags: ["gaming", "battery"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/asus-rog-phone-8.jpg"
  },
  {
    id: 79,
    name: "Asus ROG Phone 7 Ultimate",
    brand: "Asus ROG",
    price: 999,
    oldPrice: 1249,
    ram: "16 GB",
    storage: "512 GB",
    camera: "50 MP + 13 MP + 5 MP",
    battery: "6000 mAh (65W)",
    display: '6.78" AMOLED 165Hz',
    processor: "Snapdragon 8 Gen 2",
    rating: 4.9,
    popular: 86,
    tags: ["gaming", "battery"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/asus-rog-phone-7-ultimate.jpg"
  },
  {
    id: 80,
    name: "Asus ROG Phone 7",
    brand: "Asus ROG",
    price: 769,
    oldPrice: 949,
    ram: "16 GB",
    storage: "512 GB",
    camera: "50 MP + 13 MP + 5 MP",
    battery: "6000 mAh (65W)",
    display: '6.78" AMOLED 165Hz',
    processor: "Snapdragon 8 Gen 2",
    rating: 4.8,
    popular: 83,
    tags: ["gaming", "battery"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/asus-rog-phone-7.jpg"
  },
  {
    id: 81,
    name: "Asus ROG Phone 6 Pro",
    brand: "Asus ROG",
    price: 649,
    oldPrice: 899,
    ram: "18 GB",
    storage: "512 GB",
    camera: "50 MP + 13 MP + 5 MP",
    battery: "6000 mAh (65W)",
    display: '6.78" AMOLED 165Hz',
    processor: "Snapdragon 8+ Gen 1",
    rating: 4.7,
    popular: 78,
    tags: ["gaming", "battery"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/asus-rog-phone6-pro.jpg"
  },
  {
    id: 82,
    name: "Asus Zenfone 11 Ultra",
    brand: "Asus ROG",
    price: 799,
    oldPrice: 899,
    ram: "16 GB",
    storage: "512 GB",
    camera: "50 MP + 32 MP + 13 MP",
    battery: "5500 mAh (65W)",
    display: '6.78" LTPO AMOLED 144Hz',
    processor: "Snapdragon 8 Gen 3",
    rating: 4.7,
    popular: 80,
    tags: ["flagman", "gaming", "battery"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/asus-zenfone-11-ultra.jpg"
  },

  // ---------------- POCO (6) ----------------
  {
    id: 83,
    name: "Poco F6 Pro",
    brand: "Poco",
    price: 469,
    oldPrice: 549,
    ram: "12 GB",
    storage: "512 GB",
    camera: "50 MP + 8 MP + 2 MP OIS",
    battery: "5000 mAh (120W)",
    display: '6.67" WQHD+ AMOLED 120Hz',
    processor: "Snapdragon 8 Gen 2",
    rating: 4.8,
    popular: 93,
    tags: ["gaming", "budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-poco-f6-pro.jpg"
  },
  {
    id: 84,
    name: "Poco F6",
    brand: "Poco",
    price: 369,
    oldPrice: 429,
    ram: "12 GB",
    storage: "512 GB",
    camera: "50 MP + 8 MP OIS",
    battery: "5000 mAh (90W)",
    display: '6.67" CrystalRes AMOLED 120Hz',
    processor: "Snapdragon 8s Gen 3",
    rating: 4.8,
    popular: 92,
    tags: ["gaming", "budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-poco-f6.jpg"
  },
  {
    id: 85,
    name: "Poco X6 Pro",
    brand: "Poco",
    price: 319,
    oldPrice: 379,
    ram: "12 GB",
    storage: "512 GB",
    camera: "64 MP + 8 MP + 2 MP OIS",
    battery: "5000 mAh (67W)",
    display: '6.67" Flow AMOLED 120Hz',
    processor: "Dimensity 8300 Ultra",
    rating: 4.8,
    popular: 94,
    tags: ["gaming", "budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-poco-x6-pro.jpg"
  },
  {
    id: 86,
    name: "Poco X6",
    brand: "Poco",
    price: 249,
    oldPrice: 299,
    ram: "8 GB",
    storage: "256 GB",
    camera: "64 MP + 8 MP + 2 MP",
    battery: "5100 mAh (67W)",
    display: '6.67" AMOLED 120Hz',
    processor: "Snapdragon 7s Gen 2",
    rating: 4.6,
    popular: 84,
    tags: ["budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-poco-x6.jpg"
  },
  {
    id: 87,
    name: "Poco M6 Pro",
    brand: "Poco",
    price: 199,
    oldPrice: 249,
    ram: "8 GB",
    storage: "256 GB",
    camera: "64 MP + 8 MP + 2 MP OIS",
    battery: "5000 mAh (67W)",
    display: '6.67" Flow AMOLED 120Hz',
    processor: "Helio G99 Ultra",
    rating: 4.5,
    popular: 82,
    tags: ["budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-poco-m6-pro.jpg"
  },
  {
    id: 88,
    name: "Poco F5",
    brand: "Poco",
    price: 329,
    oldPrice: 399,
    ram: "12 GB",
    storage: "256 GB",
    camera: "64 MP + 8 MP + 2 MP OIS",
    battery: "5000 mAh (67W)",
    display: '6.67" Flow AMOLED 120Hz',
    processor: "Snapdragon 7+ Gen 2",
    rating: 4.7,
    popular: 81,
    tags: ["gaming", "budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-poco-f5-2.jpg"
  },

  // ---------------- REALME (6) ----------------
  {
    id: 89,
    name: "Realme GT 6",
    brand: "Realme",
    price: 569,
    oldPrice: 649,
    ram: "16 GB",
    storage: "512 GB",
    camera: "50 MP + 50 MP + 8 MP Sony LYT-808",
    battery: "5500 mAh (120W)",
    display: '6.78" LTPO AMOLED 120Hz (6000 nits)',
    processor: "Snapdragon 8s Gen 3",
    rating: 4.8,
    popular: 89,
    tags: ["gaming", "battery", "camera"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/realme-gt6.jpg"
  },
  {
    id: 90,
    name: "Realme GT 6T",
    brand: "Realme",
    price: 419,
    oldPrice: 489,
    ram: "12 GB",
    storage: "256 GB",
    camera: "50 MP + 8 MP Sony LYT-600",
    battery: "5500 mAh (120W)",
    display: '6.78" LTPO AMOLED 120Hz',
    processor: "Snapdragon 7+ Gen 3",
    rating: 4.7,
    popular: 85,
    tags: ["gaming", "battery"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/realme-gt-neo6-se.jpg"
  },
  {
    id: 91,
    name: "Realme GT5 Pro",
    brand: "Realme",
    price: 599,
    oldPrice: 699,
    ram: "16 GB",
    storage: "512 GB",
    camera: "50 MP + 50 MP Periscope + 8 MP",
    battery: "5400 mAh (100W)",
    display: '6.78" LTPO AMOLED 144Hz',
    processor: "Snapdragon 8 Gen 3",
    rating: 4.8,
    popular: 84,
    tags: ["flagman", "gaming", "camera"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/realme-gt5-pro.jpg"
  },
  {
    id: 92,
    name: "Realme 12 Pro+",
    brand: "Realme",
    price: 389,
    oldPrice: 449,
    ram: "12 GB",
    storage: "512 GB",
    camera: "50 MP + 64 MP Periscope + 8 MP",
    battery: "5000 mAh (67W)",
    display: '6.7" Curved AMOLED 120Hz',
    processor: "Snapdragon 7s Gen 2",
    rating: 4.7,
    popular: 86,
    tags: ["camera", "budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/realme-12-pro-plus.jpg"
  },
  {
    id: 93,
    name: "Realme 12 Pro",
    brand: "Realme",
    price: 319,
    oldPrice: 379,
    ram: "8 GB",
    storage: "256 GB",
    camera: "50 MP + 32 MP Telephoto + 8 MP",
    battery: "5000 mAh (67W)",
    display: '6.7" Curved AMOLED 120Hz',
    processor: "Snapdragon 6 Gen 1",
    rating: 4.5,
    popular: 77,
    tags: ["camera", "budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/realme-12-pro.jpg"
  },
  {
    id: 94,
    name: "Realme C67",
    brand: "Realme",
    price: 169,
    oldPrice: 199,
    ram: "8 GB",
    storage: "256 GB",
    camera: "108 MP + 2 MP",
    battery: "5000 mAh (33W)",
    display: '6.72" IPS LCD 90Hz',
    processor: "Snapdragon 685",
    rating: 4.4,
    popular: 75,
    tags: ["budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/realme-c67-5g.jpg"
  },

  // ---------------- NOTHING (4) ----------------
  {
    id: 95,
    name: "Nothing Phone (2)",
    brand: "Nothing",
    price: 549,
    oldPrice: 649,
    ram: "12 GB",
    storage: "256 GB",
    camera: "50 MP + 50 MP Dual",
    battery: "4700 mAh (45W)",
    display: '6.7" LTPO OLED 120Hz + Glyph LED',
    processor: "Snapdragon 8+ Gen 1",
    rating: 4.8,
    popular: 89,
    tags: ["gaming"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/nothing-phone2.jpg"
  },
  {
    id: 96,
    name: "Nothing Phone (2a)",
    brand: "Nothing",
    price: 329,
    oldPrice: 379,
    ram: "12 GB",
    storage: "256 GB",
    camera: "50 MP + 50 MP OIS",
    battery: "5000 mAh (45W)",
    display: '6.7" Flexible AMOLED 120Hz',
    processor: "Dimensity 7200 Pro",
    rating: 4.7,
    popular: 91,
    tags: ["battery", "budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/nothing-phone-2a.jpg"
  },
  {
    id: 97,
    name: "Nothing Phone (2a) Plus",
    brand: "Nothing",
    price: 399,
    oldPrice: 449,
    ram: "12 GB",
    storage: "256 GB",
    camera: "50 MP + 50 MP + 50 MP Selfie",
    battery: "5000 mAh (50W)",
    display: '6.7" AMOLED 120Hz + Glyph',
    processor: "Dimensity 7350 Pro",
    rating: 4.7,
    popular: 87,
    tags: ["battery", "budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/nothing-phone-2a-plus.jpg"
  },
  {
    id: 98,
    name: "Nothing Phone (1)",
    brand: "Nothing",
    price: 289,
    oldPrice: 369,
    ram: "8 GB",
    storage: "256 GB",
    camera: "50 MP + 50 MP Dual",
    battery: "4500 mAh (33W)",
    display: '6.55" OLED 120Hz + Glyph',
    processor: "Snapdragon 778G+",
    rating: 4.5,
    popular: 76,
    tags: ["budget"],
    image: "https://fdn2.gsmarena.com/vv/bigpic/nothing-phone-1.jpg"
  }
];

/* =========================================================
   State Management & LocalStorage
   ========================================================= */
const STORAGE_KEYS = {
  THEME: "phoneshop_theme_v1",
  CART: "phoneshop_cart_v1",
  WISHLIST: "phoneshop_wishlist_v1"
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues safely
  }
}

const state = {
  theme: localStorage.getItem(STORAGE_KEYS.THEME) || "dark",
  cart: loadJSON(STORAGE_KEYS.CART, []),
  wishlist: loadJSON(STORAGE_KEYS.WISHLIST, []),
  brand: "all",
  sort: "popular",
  search: "",
  dealsOnly: false
};

/* =========================================================
   DOM Elements
   ========================================================= */
const el = {
  html: document.documentElement,
  themeToggle: document.getElementById("themeToggle"),
  searchInput: document.getElementById("searchInput"),
  mobileSearchInput: document.getElementById("mobileSearchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  brandFilters: document.getElementById("brandFilters"),
  sortSelect: document.getElementById("sortSelect"),
  dealsOnlyToggle: document.getElementById("dealsOnlyToggle"),
  productsGrid: document.getElementById("productsGrid"),
  emptyState: document.getElementById("emptyState"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  resultsCount: document.getElementById("resultsCount"),
  heroPhoneCount: document.getElementById("heroPhoneCount"),

  // Navigation & Mobile Menu
  burgerBtn: document.getElementById("burgerBtn"),
  mobileMenu: document.getElementById("mobileMenu"),
  navDealsLink: document.getElementById("navDealsLink"),
  mobileDealsLink: document.getElementById("mobileDealsLink"),
  footerDealsLink: document.getElementById("footerDealsLink"),

  // Quick View Modal
  quickViewModal: document.getElementById("quickViewModal"),
  qvContent: document.getElementById("qvContent"),
  qvCloseBtn: document.getElementById("qvCloseBtn"),

  // Cart Drawer
  cartBtn: document.getElementById("cartBtn"),
  cartCount: document.getElementById("cartCount"),
  cartDrawer: document.getElementById("cartDrawer"),
  cartBackdrop: document.getElementById("cartBackdrop"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  cartItemsContainer: document.getElementById("cartItemsContainer"),
  cartDrawerSubtitle: document.getElementById("cartDrawerSubtitle"),
  cartFooter: document.getElementById("cartFooter"),
  cartSavings: document.getElementById("cartSavings"),
  cartTotal: document.getElementById("cartTotal"),
  clearCartBtn: document.getElementById("clearCartBtn"),
  checkoutOpenBtn: document.getElementById("checkoutOpenBtn"),

  // Wishlist Drawer
  wishlistBtn: document.getElementById("wishlistBtn"),
  footerWishlistBtn: document.getElementById("footerWishlistBtn"),
  wishlistCount: document.getElementById("wishlistCount"),
  wishlistDrawer: document.getElementById("wishlistDrawer"),
  wishlistBackdrop: document.getElementById("wishlistBackdrop"),
  closeWishlistBtn: document.getElementById("closeWishlistBtn"),
  wishlistItemsContainer: document.getElementById("wishlistItemsContainer"),
  wishlistDrawerSubtitle: document.getElementById("wishlistDrawerSubtitle"),

  // Checkout Modal
  checkoutModal: document.getElementById("checkoutModal"),
  checkoutCloseBtn: document.getElementById("checkoutCloseBtn"),
  checkoutFormWrap: document.getElementById("checkoutFormWrap"),
  checkoutForm: document.getElementById("checkoutForm"),
  checkoutCount: document.getElementById("checkoutCount"),
  checkoutTotal: document.getElementById("checkoutTotal"),
  checkoutSuccess: document.getElementById("checkoutSuccess"),
  orderSuccessDetails: document.getElementById("orderSuccessDetails"),
  checkoutDoneBtn: document.getElementById("checkoutDoneBtn"),

  // AI Assistant
  aiToggleBtn: document.getElementById("aiToggleBtn"),
  heroAiBtn: document.getElementById("heroAiBtn"),
  footerAiBtn: document.getElementById("footerAiBtn"),
  aiChatWindow: document.getElementById("aiChatWindow"),
  aiCloseBtn: document.getElementById("aiCloseBtn"),
  aiResetBtn: document.getElementById("aiResetBtn"),
  aiMessages: document.getElementById("aiMessages"),
  aiQuickPrompts: document.getElementById("aiQuickPrompts"),
  aiForm: document.getElementById("aiForm"),
  aiInput: document.getElementById("aiInput"),

  // Misc
  toastContainer: document.getElementById("toastContainer"),
  footerYear: document.getElementById("footerYear")
};

/* =========================================================
   Helpers & Formatting
   ========================================================= */
function getPhoneById(id) {
  return PHONES.find((p) => p.id === Number(id));
}

function getDiscountPercent(phone) {
  if (!phone.oldPrice || phone.oldPrice <= phone.price) return 0;
  return Math.round(((phone.oldPrice - phone.price) / phone.oldPrice) * 100);
}

function formatPrice(amount) {
  return "$" + Number(amount).toLocaleString("en-US");
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span class="toast-dot"></span><span>${escapeHTML(message)}</span>`;
  el.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(20px)";
    toast.style.transition = "all 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 2400);
}

/* =========================================================
   Theme Switcher
   ========================================================= */
function applyTheme(theme) {
  state.theme = theme === "light" ? "light" : "dark";
  el.html.setAttribute("data-theme", state.theme);
  localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
}

/* =========================================================
   Catalog Filtering, Sorting & Rendering
   ========================================================= */
function getFilteredPhones() {
  const q = state.search.trim().toLowerCase();

  let list = PHONES.filter((phone) => {
    const matchesBrand = state.brand === "all" || phone.brand === state.brand;
    const matchesDeals = !state.dealsOnly || getDiscountPercent(phone) >= 12;
    if (!matchesBrand || !matchesDeals) return false;
    if (!q) return true;

    const searchable = `${phone.name} ${phone.brand} ${phone.processor} ${phone.ram} ${phone.storage} ${phone.camera}`.toLowerCase();
    return searchable.includes(q);
  });

  if (state.sort === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (state.sort === "discount") {
    list = [...list].sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a));
  } else {
    list = [...list].sort((a, b) => b.popular - a.popular);
  }

  return list;
}

function renderCatalog() {
  const phones = getFilteredPhones();
  el.resultsCount.textContent = `${phones.length} ta model ko'rsatilmoqda`;

  if (phones.length === 0) {
    el.productsGrid.innerHTML = "";
    el.emptyState.hidden = false;
    return;
  }

  el.emptyState.hidden = true;
  el.productsGrid.innerHTML = phones
    .map((phone) => {
      const discount = getDiscountPercent(phone);
      const isWished = state.wishlist.includes(phone.id);
      const shortCam = phone.camera.split(" ")[0] + " " + phone.camera.split(" ")[1];

      return `
        <article class="product-card" data-id="${phone.id}">
          <div class="card-top-bar">
            <div class="card-badges">
              <span class="brand-badge">${escapeHTML(phone.brand)}</span>
              ${discount > 0 ? `<span class="discount-badge">-${discount}%</span>` : ""}
            </div>
            <button
              type="button"
              class="wish-icon-btn ${isWished ? "active" : ""}"
              data-action="toggle-wish"
              data-id="${phone.id}"
              aria-label="${escapeHTML(phone.name)} sevimlilarga qo'shish"
              title="Sevimlilarga qo'shish"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>

          <div class="card-image-wrap" data-action="quick-view" data-id="${phone.id}">
            <img
              src="${escapeHTML(phone.image)}"
              alt="${escapeHTML(phone.name)}"
              loading="lazy"
              referrerpolicy="no-referrer"
              onerror="this.onerror=null;this.src=window.createPhoneFallback('${escapeHTML(phone.name)}','${escapeHTML(phone.brand)}')"
            />
          </div>

          <h3 class="card-title" data-action="quick-view" data-id="${phone.id}">${escapeHTML(phone.name)}</h3>

          <div class="card-specs">
            <span class="spec-chip">${escapeHTML(phone.ram)} / ${escapeHTML(phone.storage)}</span>
            <span class="spec-chip">${escapeHTML(shortCam)}</span>
            <span class="spec-chip">${escapeHTML(phone.battery.split(" ")[0])} mAh</span>
          </div>

          <div class="card-price-row">
            <div class="price-group">
              <span class="current-price">${formatPrice(phone.price)}</span>
              ${phone.oldPrice > phone.price ? `<span class="old-price">${formatPrice(phone.oldPrice)}</span>` : ""}
            </div>
            <span class="rating-pill">&#9733; ${phone.rating.toFixed(1)}</span>
          </div>

          <div class="card-actions">
            <button type="button" class="btn btn-glass" data-action="quick-view" data-id="${phone.id}">
              Batafsil
            </button>
            <button type="button" class="btn btn-primary" data-action="add-cart" data-id="${phone.id}">
              Savatga
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function selectBrand(brand, scrollToCatalog = false) {
  state.brand = brand;
  document.querySelectorAll("#brandFilters .brand-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.brand === brand);
  });
  renderCatalog();
  if (scrollToCatalog) {
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  }
}

/* =========================================================
   Quick View Modal
   ========================================================= */
function openQuickView(id) {
  const phone = getPhoneById(id);
  if (!phone) return;
  const discount = getDiscountPercent(phone);
  const isWished = state.wishlist.includes(phone.id);

  el.qvContent.innerHTML = `
    <div class="qv-image-box">
      <img
        src="${escapeHTML(phone.image)}"
        alt="${escapeHTML(phone.name)}"
        referrerpolicy="no-referrer"
        onerror="this.onerror=null;this.src=window.createPhoneFallback('${escapeHTML(phone.name)}','${escapeHTML(phone.brand)}')"
      />
    </div>
    <div>
      <div class="qv-header-tags">
        <span class="brand-badge">${escapeHTML(phone.brand)}</span>
        ${discount > 0 ? `<span class="discount-badge">-${discount}% Chegirma</span>` : ""}
        <span class="rating-pill">&#9733; ${phone.rating.toFixed(1)}</span>
      </div>
      <h2 id="qvTitle" class="qv-title">${escapeHTML(phone.name)}</h2>
      <div class="qv-price-line">
        <span class="qv-price">${formatPrice(phone.price)}</span>
        ${phone.oldPrice > phone.price ? `<span class="old-price">${formatPrice(phone.oldPrice)}</span>` : ""}
      </div>

      <div class="qv-specs-grid">
        <div class="qv-spec-item">
          <small>Ekran</small>
          <strong>${escapeHTML(phone.display)}</strong>
        </div>
        <div class="qv-spec-item">
          <small>Protsessor</small>
          <strong>${escapeHTML(phone.processor)}</strong>
        </div>
        <div class="qv-spec-item">
          <small>Kamera</small>
          <strong>${escapeHTML(phone.camera)}</strong>
        </div>
        <div class="qv-spec-item">
          <small>Batareya</small>
          <strong>${escapeHTML(phone.battery)}</strong>
        </div>
        <div class="qv-spec-item">
          <small>Operativ xotira (RAM)</small>
          <strong>${escapeHTML(phone.ram)}</strong>
        </div>
        <div class="qv-spec-item">
          <small>Ichki xotira</small>
          <strong>${escapeHTML(phone.storage)}</strong>
        </div>
      </div>

      <div class="qv-actions">
        <button type="button" class="btn btn-primary" data-qv-add="${phone.id}">
          Savatga qo'shish — ${formatPrice(phone.price)}
        </button>
        <button type="button" class="btn btn-glass" data-qv-wish="${phone.id}">
          ${isWished ? "Sevimlilardan olish" : "Sevimlilarga"}
        </button>
      </div>
    </div>
  `;

  el.quickViewModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeQuickView() {
  el.quickViewModal.hidden = true;
  document.body.style.overflow = "";
}

/* =========================================================
   Cart Management & Drawer
   ========================================================= */
function addToCart(id) {
  const phone = getPhoneById(id);
  if (!phone) return;
  const existing = state.cart.find((item) => item.id === phone.id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: phone.id, qty: 1 });
  }
  saveJSON(STORAGE_KEYS.CART, state.cart);
  updateBadges();
  renderCartDrawer();
  showToast(`${phone.name} savatga qo'shildi`);
}

function changeCartQty(id, delta) {
  const item = state.cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.id !== id);
  }
  saveJSON(STORAGE_KEYS.CART, state.cart);
  updateBadges();
  renderCartDrawer();
}

function removeFromCart(id) {
  state.cart = state.cart.filter((i) => i.id !== id);
  saveJSON(STORAGE_KEYS.CART, state.cart);
  updateBadges();
  renderCartDrawer();
}

function clearCart() {
  state.cart = [];
  saveJSON(STORAGE_KEYS.CART, state.cart);
  updateBadges();
  renderCartDrawer();
}

function getCartTotals() {
  let count = 0;
  let total = 0;
  let savings = 0;

  state.cart.forEach((item) => {
    const phone = getPhoneById(item.id);
    if (!phone) return;
    count += item.qty;
    total += phone.price * item.qty;
    if (phone.oldPrice > phone.price) {
      savings += (phone.oldPrice - phone.price) * item.qty;
    }
  });

  return { count, total, savings };
}

function renderCartDrawer() {
  const { count, total, savings } = getCartTotals();
  el.cartDrawerSubtitle.textContent = `${count} ta mahsulot`;
  el.cartSavings.textContent = formatPrice(savings);
  el.cartTotal.textContent = formatPrice(total);

  if (state.cart.length === 0) {
    el.cartFooter.hidden = true;
    el.cartItemsContainer.innerHTML = `
      <div class="drawer-empty">
        <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
          <circle cx="9" cy="21" r="1"/>
          <circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
        <h4>Savatchangiz bo'sh</h4>
        <p>Yoqqan smartfonlarni savatchaga qo'shing va buyurtma bering.</p>
        <button type="button" class="btn btn-primary" id="cartGoCatalogBtn">Katalogga o'tish</button>
      </div>
    `;
    return;
  }

  el.cartFooter.hidden = false;
  el.cartItemsContainer.innerHTML = state.cart
    .map((item) => {
      const phone = getPhoneById(item.id);
      if (!phone) return "";
      return `
        <div class="drawer-item">
          <img
            class="drawer-item-img"
            src="${escapeHTML(phone.image)}"
            alt="${escapeHTML(phone.name)}"
            referrerpolicy="no-referrer"
            onerror="this.onerror=null;this.src=window.createPhoneFallback('${escapeHTML(phone.name)}','${escapeHTML(phone.brand)}')"
          />
          <div class="drawer-item-info">
            <div class="drawer-item-top">
              <div>
                <div class="drawer-item-title">${escapeHTML(phone.name)}</div>
                <small style="color:var(--text-muted)">${escapeHTML(phone.ram)} / ${escapeHTML(phone.storage)}</small>
              </div>
              <button type="button" class="remove-item-btn" data-cart-remove="${phone.id}" aria-label="O'chirish" title="O'chirish">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"/>
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                  <path d="M10 11v6"/>
                  <path d="M14 11v6"/>
                </svg>
              </button>
            </div>
            <div class="drawer-item-bottom">
              <div class="qty-control">
                <button type="button" data-cart-dec="${phone.id}" aria-label="Kamaytirish">−</button>
                <span>${item.qty}</span>
                <button type="button" data-cart-inc="${phone.id}" aria-label="Oshirish">+</button>
              </div>
              <span class="drawer-item-price">${formatPrice(phone.price * item.qty)}</span>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

function openCartDrawer() {
  closeWishlistDrawer();
  renderCartDrawer();
  el.cartBackdrop.hidden = false;
  el.cartDrawer.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCartDrawer() {
  el.cartBackdrop.hidden = true;
  el.cartDrawer.hidden = true;
  document.body.style.overflow = "";
}

/* =========================================================
   Wishlist Management & Drawer
   ========================================================= */
function toggleWishlist(id) {
  const phone = getPhoneById(id);
  if (!phone) return;
  const idx = state.wishlist.indexOf(phone.id);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast(`${phone.name} sevimlilardan olib tashlandi`);
  } else {
    state.wishlist.push(phone.id);
    showToast(`${phone.name} sevimlilarga qo'shildi`);
  }
  saveJSON(STORAGE_KEYS.WISHLIST, state.wishlist);
  updateBadges();
  renderCatalog();
  if (!el.wishlistDrawer.hidden) {
    renderWishlistDrawer();
  }
}

function renderWishlistDrawer() {
  el.wishlistDrawerSubtitle.textContent = `${state.wishlist.length} ta model`;

  if (state.wishlist.length === 0) {
    el.wishlistItemsContainer.innerHTML = `
      <div class="drawer-empty">
        <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
        <h4>Sevimlilar ro'yxati bo'sh</h4>
        <p>Yoqtirgan smartfonlaringizdagi yurakcha tugmasini bosing.</p>
      </div>
    `;
    return;
  }

  el.wishlistItemsContainer.innerHTML = state.wishlist
    .map((id) => {
      const phone = getPhoneById(id);
      if (!phone) return "";
      return `
        <div class="drawer-item">
          <img
            class="drawer-item-img"
            src="${escapeHTML(phone.image)}"
            alt="${escapeHTML(phone.name)}"
            referrerpolicy="no-referrer"
            onerror="this.onerror=null;this.src=window.createPhoneFallback('${escapeHTML(phone.name)}','${escapeHTML(phone.brand)}')"
          />
          <div class="drawer-item-info">
            <div class="drawer-item-top">
              <div>
                <div class="drawer-item-title">${escapeHTML(phone.name)}</div>
                <small style="color:var(--text-muted)">${formatPrice(phone.price)} • ${escapeHTML(phone.storage)}</small>
              </div>
              <button type="button" class="remove-item-btn" data-wish-remove="${phone.id}" aria-label="O'chirish">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div class="drawer-item-bottom">
              <button type="button" class="btn btn-glass" style="padding:6px 10px;font-size:0.78rem" data-wish-view="${phone.id}">Batafsil</button>
              <button type="button" class="btn btn-primary" style="padding:6px 12px;font-size:0.78rem" data-wish-add="${phone.id}">Savatga</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

function openWishlistDrawer() {
  closeCartDrawer();
  renderWishlistDrawer();
  el.wishlistBackdrop.hidden = false;
  el.wishlistDrawer.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeWishlistDrawer() {
  el.wishlistBackdrop.hidden = true;
  el.wishlistDrawer.hidden = true;
  document.body.style.overflow = "";
}

function updateBadges() {
  const { count } = getCartTotals();
  el.cartCount.textContent = count;
  el.wishlistCount.textContent = state.wishlist.length;
}

/* =========================================================
   Checkout Modal
   ========================================================= */
function openCheckoutModal() {
  const { count, total } = getCartTotals();
  if (count === 0) {
    showToast("Buyurtma berish uchun avval savatga telefon qo'shing");
    return;
  }
  closeCartDrawer();
  el.checkoutCount.textContent = `${count} ta smartfon`;
  el.checkoutTotal.textContent = formatPrice(total);
  el.checkoutFormWrap.hidden = false;
  el.checkoutSuccess.hidden = true;
  el.checkoutModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCheckoutModal() {
  el.checkoutModal.hidden = true;
  document.body.style.overflow = "";
}

/* =========================================================
   Smart PHONESHOP AI Assistant
   ========================================================= */
function getBatteryMah(phone) {
  const m = phone.battery.match(/(\d{4})/);
  return m ? Number(m[1]) : 4000;
}

function getCameraMp(phone) {
  const m = phone.camera.match(/(\d+)\s*MP/);
  return m ? Number(m[1]) : 12;
}

function formatAiPhoneCards(phones) {
  if (!phones || phones.length === 0) return "";
  return `
    <div class="ai-rec-list">
      ${phones
        .map(
          (p) => `
        <div class="ai-rec-card">
          <img
            src="${escapeHTML(p.image)}"
            alt="${escapeHTML(p.name)}"
            referrerpolicy="no-referrer"
            onerror="this.onerror=null;this.src=window.createPhoneFallback('${escapeHTML(p.name)}','${escapeHTML(p.brand)}')"
          />
          <div class="ai-rec-info">
            <strong>${escapeHTML(p.name)}</strong>
            <span>${escapeHTML(p.ram)}/${escapeHTML(p.storage)} • ${escapeHTML(p.camera.split("+")[0].trim())}</span>
          </div>
          <div class="ai-rec-actions">
            <span class="ai-rec-price">${formatPrice(p.price)}</span>
            <div style="display:flex;gap:4px">
              <button type="button" class="ai-mini-btn" data-ai-view="${p.id}">Ko'rish</button>
              <button type="button" class="ai-mini-btn" data-ai-add="${p.id}">+Savat</button>
            </div>
          </div>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

function generateAiResponse(query) {
  const q = query.toLowerCase().trim();

  // Extract budget if user mentions a price/number (e.g., 500, 500$, 300-600)
  const rangeMatch = q.match(/(\d{2,4})\s*[-–]\s*(\d{2,4})/);
  const singleNumMatch = q.match(/(\d{2,4})/);
  let maxBudget = null;
  let minBudget = 0;

  if (rangeMatch) {
    minBudget = Number(rangeMatch[1]);
    maxBudget = Number(rangeMatch[2]);
  } else if (singleNumMatch) {
    const val = Number(singleNumMatch[1]);
    if (val >= 100 && val <= 3000) {
      if (q.includes("dan yuqori") || q.includes("dan qimmat") || q.includes("dan baland")) {
        minBudget = val;
      } else if (q.includes("atrof") || q.includes("yaqin")) {
        minBudget = Math.max(0, Math.round(val * 0.8));
        maxBudget = Math.round(val * 1.15);
      } else {
        maxBudget = val;
      }
    }
  }

  // Brand detection
  const brandAliases = [
    { brand: "Apple", keys: ["apple", "iphone", "ayfon"] },
    { brand: "Samsung", keys: ["samsung", "galaxy"] },
    { brand: "Xiaomi", keys: ["xiaomi", "redmi", "mi ", "siyomi"] },
    { brand: "Google Pixel", keys: ["pixel", "google"] },
    { brand: "OnePlus", keys: ["oneplus", "one plus"] },
    { brand: "Honor", keys: ["honor"] },
    { brand: "Huawei", keys: ["huawei", "pura", "mate"] },
    { brand: "Asus ROG", keys: ["asus", "rog", "zenfone"] },
    { brand: "Poco", keys: ["poco"] },
    { brand: "Realme", keys: ["realme"] },
    { brand: "Nothing", keys: ["nothing"] }
  ];

  const matchedBrands = brandAliases
    .filter((b) => b.keys.some((k) => q.includes(k)))
    .map((b) => b.brand);

  // 1. Comparison query (e.g. "iPhone va Samsung solishtir" or "X vs Y")
  if (q.includes("solishtir") || q.includes("vs") || q.includes("farqi") || matchedBrands.length >= 2) {
    if (matchedBrands.includes("Apple") && matchedBrands.includes("Samsung")) {
      const topApple = getPhoneById(1);
      const topSam = getPhoneById(16);
      return {
        text: `<strong>Apple vs Samsung flagmanlari solishtiruvi:</strong><br/>
        • <strong>iPhone 16 Pro Max ($1,199):</strong> Apple A18 Pro chip, iOS ekotizimi, 4K120 Dolby Vision video va uzoq muddatli qo'llab-quvvatlash.<br/>
        • <strong>Galaxy S24 Ultra ($1,149):</strong> 200 MP kamera + 5x/10x zoom, S-Pen stilus, Galaxy AI funksiyalari va 5000 mAh batareya.<br/>
        Video va barqaror iOS uchun <em>Apple</em>, ko'p funksiyali kamera, zoom va S-Pen uchun <em>Samsung</em> ideal tanlov!`,
        phones: [topApple, topSam]
      };
    }

    if (matchedBrands.length >= 2) {
      const p1 = PHONES.filter((p) => p.brand === matchedBrands[0]).sort((a, b) => b.popular - a.popular)[0];
      const p2 = PHONES.filter((p) => p.brand === matchedBrands[1]).sort((a, b) => b.popular - a.popular)[0];
      return {
        text: `<strong>${p1.brand} vs ${p2.brand}</strong> bo'yicha eng ommabop modellar taqqoslovi:<br/>
        • <strong>${p1.name} (${formatPrice(p1.price)}):</strong> ${p1.processor}, ${p1.camera}, ${p1.battery}.<br/>
        • <strong>${p2.name} (${formatPrice(p2.price)}):</strong> ${p2.processor}, ${p2.camera}, ${p2.battery}.`,
        phones: [p1, p2]
      };
    }
  }

  // Filter pool by budget and brand if given
  let pool = PHONES.filter((p) => {
    if (maxBudget !== null && p.price > maxBudget) return false;
    if (minBudget > 0 && p.price < minBudget) return false;
    if (matchedBrands.length === 1 && p.brand !== matchedBrands[0]) return false;
    return true;
  });

  // 2. Camera query
  if (q.includes("kamera") || q.includes("foto") || q.includes("rasm") || q.includes("video") || q.includes("zoom")) {
    const camPool = (pool.length ? pool : PHONES)
      .filter((p) => p.tags.includes("camera") || getCameraMp(p) >= 50)
      .sort((a, b) => b.rating - a.rating || getCameraMp(b) - getCameraMp(a) || b.popular - a.popular)
      .slice(0, 3);

    const budgetNote = maxBudget ? ` ($${maxBudget} gacha byudjetda)` : "";
    return {
      text: `Eng zo'r kamerali smartfonlar${budgetNote}: Leica, Hasselblad, 200 MP va Google Pixel AI algoritmlari bilan eng yuqori sifatni beradi:`,
      phones: camPool
    };
  }

  // 3. Gaming query
  if (q.includes("o'yin") || q.includes("oyin") || q.includes("gaming") || q.includes("pubg") || q.includes("fps") || q.includes("kuchli")) {
    const gamePool = (pool.length ? pool : PHONES)
      .filter((p) => p.tags.includes("gaming") || p.processor.includes("Gen 3") || p.processor.includes("Gen 2") || p.processor.includes("A18"))
      .sort((a, b) => b.popular - a.popular)
      .slice(0, 3);

    const budgetNote = maxBudget ? ` ($${maxBudget} gacha)` : "";
    return {
      text: `O'yinlar (PUBG Mobile, Genshin Impact, CODM) uchun yuqori FPS va kuchli sovutishga ega eng yaxshi modellar${budgetNote}:`,
      phones: gamePool
    };
  }

  // 4. Battery query
  if (q.includes("batareya") || q.includes("quvvat") || q.includes("zaryad") || q.includes("mah")) {
    const batPool = (pool.length ? pool : PHONES)
      .slice()
      .sort((a, b) => getBatteryMah(b) - getBatteryMah(a) || b.popular - a.popular)
      .slice(0, 3);
    return {
      text: `Kuni bo'yi quvvati yetadigan eng katta batareyali (5500–6000 mAh) va tezkor zaryadli smartfonlar:`,
      phones: batPool
    };
  }

  // 5. Foldable query
  if (q.includes("buklama") || q.includes("fold") || q.includes("flip")) {
    const foldPool = PHONES.filter((p) => p.tags.includes("foldable")).slice(0, 4);
    return {
      text: `Zamonaviy buklamali (Foldable) premium smartfonlarimiz:`,
      phones: foldPool
    };
  }

  // 6. Discounts query
  if (q.includes("chegirma") || q.includes("aksiya") || q.includes("skidka") || q.includes("arzon")) {
    const discPool = (pool.length ? pool : PHONES)
      .slice()
      .sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a))
      .slice(0, 3);
    return {
      text: maxBudget
        ? `$${maxBudget} gacha byudjetdagi eng foydali va chegirmali modellar:`
        : `Hozirda eng katta chegirmada turgan top smartfonlar:`,
      phones: discPool
    };
  }

  // 7. Budget-only query (e.g. "500 dollargacha yaxshi telefon tavsiya qil")
  if (maxBudget !== null || minBudget > 0) {
    if (pool.length === 0) {
      const cheapest = [...PHONES].sort((a, b) => a.price - b.price).slice(0, 3);
      return {
        text: `$${maxBudget} gacha to'g'ri keladigan model topilmadi, lekin eng hamyonbop sifatli variantlarimiz:`,
        phones: cheapest
      };
    }
    const bestInBudget = pool
      .slice()
      .sort((a, b) => b.rating - a.rating || b.popular - a.popular || b.price - a.price)
      .slice(0, 3);
    return {
      text: `Sizning byudjetingizga (${minBudget > 0 ? `$${minBudget}–` : ""}${maxBudget ? `$${maxBudget} gacha` : "dan yuqori"}) mos eng zo'r 3 ta smartfon:`,
      phones: bestInBudget
    };
  }

  // 8. Exact model or single brand search
  const directMatches = PHONES.filter((p) => {
    const nameL = p.name.toLowerCase();
    return q.split(/\s+/).filter((w) => w.length > 2).some((word) => nameL.includes(word));
  })
    .sort((a, b) => b.popular - a.popular)
    .slice(0, 3);

  if (matchedBrands.length === 1) {
    const brandPhones = PHONES.filter((p) => p.brand === matchedBrands[0])
      .sort((a, b) => b.popular - a.popular)
      .slice(0, 3);
    return {
      text: `${matchedBrands[0]} brendining eng ommabop modellari:`,
      phones: brandPhones
    };
  }

  if (directMatches.length > 0) {
    return {
      text: `So'rovingiz bo'yicha katalogdan topilgan mos smartfonlar:`,
      phones: directMatches
    };
  }

  // Default helpful response
  const top3 = [getPhoneById(1), getPhoneById(16), getPhoneById(40)];
  return {
    text: `Men sizga byudjet, kamera, o'yin yoki brend bo'yicha eng mos smartfonni topishda yordam beraman! Masalan: <em>"400$ gacha yaxshi telefon"</em>, <em>"Eng zo'r kamera"</em> yoki <em>"O'yin uchun telefon"</em> deb yozing. Hozirgi eng xit modellar:`,
    phones: top3
  };
}

function appendAiMessage(role, htmlContent) {
  const div = document.createElement("div");
  div.className = `ai-msg ${role}`;
  div.innerHTML = htmlContent;
  el.aiMessages.appendChild(div);
  el.aiMessages.scrollTop = el.aiMessages.scrollHeight;
}

function initAiChat() {
  el.aiMessages.innerHTML = "";
  appendAiMessage(
    "bot",
    `Assalomu alaykum! Men <strong>PHONESHOP AI</strong> yordamchisiman. Katalogdagi <strong>${PHONES.length} ta</strong> smartfon orasidan sizga ideal modelni topib beraman. Qanday byudjet yoki talabingiz bor?`
  );
}

function handleAiSubmit(promptText) {
  const clean = promptText.trim();
  if (!clean) return;

  appendAiMessage("user", escapeHTML(clean));
  el.aiInput.value = "";

  const reply = generateAiResponse(clean);
  setTimeout(() => {
    appendAiMessage("bot", reply.text + formatAiPhoneCards(reply.phones));
  }, 220);
}

function openAiChat() {
  el.aiChatWindow.hidden = false;
  el.aiInput.focus();
}

/* =========================================================
   Event Listeners & Initialization
   ========================================================= */
function setupEventListeners() {
  // Theme Toggle
  el.themeToggle.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  // Live Search (Desktop + Mobile sync)
  function handleSearchChange(value) {
    state.search = value;
    el.searchInput.value = value;
    el.mobileSearchInput.value = value;
    el.clearSearchBtn.hidden = value.length === 0;
    renderCatalog();
  }

  el.searchInput.addEventListener("input", (e) => handleSearchChange(e.target.value));
  el.mobileSearchInput.addEventListener("input", (e) => handleSearchChange(e.target.value));
  el.clearSearchBtn.addEventListener("click", () => handleSearchChange(""));

  // Brand Filter Buttons
  el.brandFilters.addEventListener("click", (e) => {
    const chip = e.target.closest(".brand-chip");
    if (!chip) return;
    selectBrand(chip.dataset.brand);
  });

  // Brand Jump Links (Navbar Dropdown, Mobile Menu, Footer)
  document.addEventListener("click", (e) => {
    const jumpBtn = e.target.closest("[data-brand-jump]");
    if (jumpBtn) {
      selectBrand(jumpBtn.dataset.brandJump, true);
      el.mobileMenu.hidden = true;
      el.burgerBtn.setAttribute("aria-expanded", "false");
    }

    const navFilter = e.target.closest("[data-nav-filter]");
    if (navFilter) {
      state.dealsOnly = false;
      el.dealsOnlyToggle.checked = false;
      selectBrand(navFilter.dataset.navFilter, true);
      el.mobileMenu.hidden = true;
    }

    const showcase = e.target.closest("[data-quick-id]");
    if (showcase) {
      openQuickView(showcase.dataset.quickId);
    }
  });

  // Sort & Deals Toggle
  el.sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });

  el.dealsOnlyToggle.addEventListener("change", (e) => {
    state.dealsOnly = e.target.checked;
    renderCatalog();
  });

  // Deals Quick Links
  [el.navDealsLink, el.mobileDealsLink, el.footerDealsLink].forEach((link) => {
    if (!link) return;
    link.addEventListener("click", () => {
      state.dealsOnly = true;
      el.dealsOnlyToggle.checked = true;
      state.sort = "discount";
      el.sortSelect.value = "discount";
      selectBrand("all", true);
      el.mobileMenu.hidden = true;
    });
  });

  // Reset Filters
  el.resetFiltersBtn.addEventListener("click", () => {
    state.brand = "all";
    state.search = "";
    state.dealsOnly = false;
    state.sort = "popular";
    el.searchInput.value = "";
    el.mobileSearchInput.value = "";
    el.clearSearchBtn.hidden = true;
    el.dealsOnlyToggle.checked = false;
    el.sortSelect.value = "popular";
    selectBrand("all");
  });

  // Burger Menu
  el.burgerBtn.addEventListener("click", () => {
    const isHidden = el.mobileMenu.hidden;
    el.mobileMenu.hidden = !isHidden;
    el.burgerBtn.setAttribute("aria-expanded", String(isHidden));
  });

  // Product Grid Actions (Delegation)
  el.productsGrid.addEventListener("click", (e) => {
    const target = e.target.closest("[data-action]");
    if (!target) return;
    const action = target.dataset.action;
    const id = Number(target.dataset.id);

    if (action === "quick-view") openQuickView(id);
    if (action === "add-cart") addToCart(id);
    if (action === "toggle-wish") toggleWishlist(id);
  });

  // Quick View Modal Events
  el.qvCloseBtn.addEventListener("click", closeQuickView);
  el.quickViewModal.addEventListener("click", (e) => {
    if (e.target === el.quickViewModal) closeQuickView();
    const addBtn = e.target.closest("[data-qv-add]");
    if (addBtn) {
      addToCart(Number(addBtn.dataset.qvAdd));
    }
    const wishBtn = e.target.closest("[data-qv-wish]");
    if (wishBtn) {
      const id = Number(wishBtn.dataset.qvWish);
      toggleWishlist(id);
      openQuickView(id);
    }
  });

  // Cart Drawer Events
  el.cartBtn.addEventListener("click", openCartDrawer);
  el.closeCartBtn.addEventListener("click", closeCartDrawer);
  el.cartBackdrop.addEventListener("click", closeCartDrawer);
  el.clearCartBtn.addEventListener("click", () => {
    clearCart();
    showToast("Savatcha tozalandi");
  });
  el.checkoutOpenBtn.addEventListener("click", openCheckoutModal);

  el.cartItemsContainer.addEventListener("click", (e) => {
    const dec = e.target.closest("[data-cart-dec]");
    const inc = e.target.closest("[data-cart-inc]");
    const rem = e.target.closest("[data-cart-remove]");
    const goCat = e.target.closest("#cartGoCatalogBtn");

    if (dec) changeCartQty(Number(dec.dataset.cartDec), -1);
    if (inc) changeCartQty(Number(inc.dataset.cartInc), 1);
    if (rem) removeFromCart(Number(rem.dataset.cartRemove));
    if (goCat) {
      closeCartDrawer();
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    }
  });

  // Wishlist Drawer Events
  el.wishlistBtn.addEventListener("click", openWishlistDrawer);
  el.footerWishlistBtn.addEventListener("click", openWishlistDrawer);
  el.closeWishlistBtn.addEventListener("click", closeWishlistDrawer);
  el.wishlistBackdrop.addEventListener("click", closeWishlistDrawer);

  el.wishlistItemsContainer.addEventListener("click", (e) => {
    const rem = e.target.closest("[data-wish-remove]");
    const view = e.target.closest("[data-wish-view]");
    const add = e.target.closest("[data-wish-add]");

    if (rem) toggleWishlist(Number(rem.dataset.wishRemove));
    if (view) {
      closeWishlistDrawer();
      openQuickView(Number(view.dataset.wishView));
    }
    if (add) addToCart(Number(add.dataset.wishAdd));
  });

  // Checkout Modal Events
  el.checkoutCloseBtn.addEventListener("click", closeCheckoutModal);
  el.checkoutDoneBtn.addEventListener("click", closeCheckoutModal);
  el.checkoutModal.addEventListener("click", (e) => {
    if (e.target === el.checkoutModal) closeCheckoutModal();
  });

  el.checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const payment = document.getElementById("paymentMethod").value;

    if (!name || !phone || !address) {
      showToast("Iltimos, barcha majburiy maydonlarni to'ldiring");
      return;
    }

    const { total, count } = getCartTotals();
    const orderNum = "PS-" + Math.floor(100000 + Math.random() * 900000);

    el.orderSuccessDetails.innerHTML = `
      Hurmatli <strong>${escapeHTML(name)}</strong>! Buyurtma raqami: <strong>#${orderNum}</strong>.<br/>
      ${count} ta smartfon (<strong>${formatPrice(total)}</strong>, ${escapeHTML(payment)}) manzilingizga (<em>${escapeHTML(address)}</em>) yetkaziladi. Tez orada <strong>${escapeHTML(phone)}</strong> raqamiga qo'ng'iroq qilamiz.
    `;

    clearCart();
    el.checkoutForm.reset();
    el.checkoutFormWrap.hidden = true;
    el.checkoutSuccess.hidden = false;
  });

  // AI Assistant Events
  el.aiToggleBtn.addEventListener("click", () => {
    if (el.aiChatWindow.hidden) {
      openAiChat();
    } else {
      el.aiChatWindow.hidden = true;
    }
  });
  el.heroAiBtn.addEventListener("click", openAiChat);
  el.footerAiBtn.addEventListener("click", openAiChat);
  el.aiCloseBtn.addEventListener("click", () => {
    el.aiChatWindow.hidden = true;
  });
  el.aiResetBtn.addEventListener("click", initAiChat);

  el.aiForm.addEventListener("submit", (e) => {
    e.preventDefault();
    handleAiSubmit(el.aiInput.value);
  });

  el.aiQuickPrompts.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-prompt]");
    if (!btn) return;
    handleAiSubmit(btn.dataset.prompt);
  });

  el.aiMessages.addEventListener("click", (e) => {
    const viewBtn = e.target.closest("[data-ai-view]");
    const addBtn = e.target.closest("[data-ai-add]");
    if (viewBtn) openQuickView(Number(viewBtn.dataset.aiView));
    if (addBtn) addToCart(Number(addBtn.dataset.aiAdd));
  });

  // Escape key closes open overlays
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!el.quickViewModal.hidden) closeQuickView();
    if (!el.checkoutModal.hidden) closeCheckoutModal();
    if (!el.cartDrawer.hidden) closeCartDrawer();
    if (!el.wishlistDrawer.hidden) closeWishlistDrawer();
    if (!el.aiChatWindow.hidden) el.aiChatWindow.hidden = true;
  });
}

/* =========================================================
   App Bootstrap
   ========================================================= */
function init() {
  applyTheme(state.theme);
  el.heroPhoneCount.textContent = `${PHONES.length}+`;
  el.footerYear.textContent = new Date().getFullYear();
  updateBadges();
  renderCatalog();
  initAiChat();
  setupEventListeners();
}

document.addEventListener("DOMContentLoaded", init);
