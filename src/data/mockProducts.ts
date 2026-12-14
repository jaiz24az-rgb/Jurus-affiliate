import { AffiliateProduct, DailyEarningRecord, OpportunityAlert } from '../types/affiliate';

export const INITIAL_PRODUCTS: AffiliateProduct[] = [
  {
    id: 'prod-001',
    title: 'Botanica Radiance Renewal Glow Serum 30ml (Niacinamide + Rosehip)',
    category: 'Kecantikan & Skincare',
    platform: 'tiktok',
    originalPrice: 149000,
    price: 89000,
    commissionRate: 18,
    commissionPerSale: 16020,
    dailySalesVelocity: 240,
    estimatedDailyProfit: 3844800, // 240 * 16020
    monthlyPotential: 115344000,
    targetDailySalesToHit10M: 21, // 335000 / 16020 ~ 21 units/day to hit 10jt/mo
    trendScore: 98,
    trendVelocityPercent: 145,
    rating: 4.9,
    reviewsCount: 14200,
    stockLevel: 1850,
    inWatchlist: true,
    imageUrl: '/src/assets/images/product_skincare_serum_1794206418823.jpg',
    affiliateUrl: 'https://vt.tiktok.com/ZS2xAffiliateBotanicaSerum',
    sellerName: 'Botanica Official Store ID',
    sellerCity: 'Jakarta Barat',
    isFlashSale: true,
    commissionSurge: true,
    description: 'Serum pencerah wajah viral TikTok dengan formulasi Rosehip & Botanical Jasmine Extract. Terbukti meningkatkan skin barrier dan menyamarkan noda hitam dalam 14 hari. Komisi affiliate tertinggi di kategori skincare mingguan ini.',
    priceHistory: [
      { date: '02 Nov', price: 119000 },
      { date: '03 Nov', price: 119000 },
      { date: '04 Nov', price: 105000 },
      { date: '05 Nov', price: 99000 },
      { date: '06 Nov', price: 89000 },
      { date: '07 Nov', price: 89000 },
      { date: '08 Nov', price: 89000 },
    ],
    competitors: [
      {
        shopName: 'GlowSkin Corner',
        platform: 'shopee',
        price: 94000,
        salesCount: 8200,
        discountStrategy: 'Voucher Toko 5rb min belanja 100rb',
        videoCount: 18,
        strengths: 'Pengiriman kilat same-day dari Tangerang',
        weaknesses: 'Komisi affiliate hanya 7%, harga lebih mahal 5rb'
      },
      {
        shopName: 'BeautyZone ID',
        platform: 'tokopedia',
        price: 92000,
        salesCount: 4100,
        discountStrategy: 'Bebas Ongkir Extra',
        videoCount: 6,
        strengths: 'Official Store Tokopedia dengan badge reputasi emas',
        weaknesses: 'Tidak punya konten video hook pendek, konversi live rendah'
      }
    ],
    mediaAssets: [
      {
        id: 'media-001-1',
        title: 'High-Res Hero Showcase (Travertine Background)',
        type: 'image',
        url: '/src/assets/images/product_skincare_serum_1794206418823.jpg',
        aspectRatio: '4:3',
        fileSize: '1.8 MB',
        resolution: '1920x1440'
      },
      {
        id: 'media-001-2',
        title: 'Reels/TikTok Hook Video Template (Texture Pouring & Glow Test)',
        type: 'video_hook',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-skincare-product-dropper-in-hands-41480-large.mp4',
        aspectRatio: '9:16',
        fileSize: '4.2 MB',
        resolution: '1080x1920'
      }
    ],
    marketingAngles: [
      'Hook 3 Detik: "Jangan beli serum 300rb kalau botol 80 ribuan ini udah bikin flek hitam kabur!"',
      'Target Audiens: Mahasiswa & pekerja muda umur 18-32 tahun yang mengeluhkan kulit kusam.',
      'Call to Action: "Klik keranjang kuning sekarang mumpung flash sale + komisi ekstra sebelum jam 12 malam!"'
    ]
  },
  {
    id: 'prod-002',
    title: 'Aurae ANC Wireless Earbuds Bluetooth 5.4 Bass Boost + Case LED Glow',
    category: 'Elektronik & Gadget',
    platform: 'shopee',
    originalPrice: 289000,
    price: 139000,
    commissionRate: 15,
    commissionPerSale: 20850,
    dailySalesVelocity: 310,
    estimatedDailyProfit: 6463500,
    monthlyPotential: 193905000,
    targetDailySalesToHit10M: 16, // 335000 / 20850 ~ 16 units/day
    trendScore: 95,
    trendVelocityPercent: 92,
    rating: 4.8,
    reviewsCount: 23100,
    stockLevel: 940,
    inWatchlist: true,
    imageUrl: '/src/assets/images/product_wireless_earbuds_1794206418727.jpg',
    affiliateUrl: 'https://shope.ee/aurae-earbuds-anc-special',
    sellerName: 'Aurae Audio Official Flagship',
    sellerCity: 'Jakarta Pusat',
    isFlashSale: true,
    commissionSurge: false,
    description: 'TWS gaming & music dengan active noise cancelling, latency ultra-rendah 38ms, dan baterai tahan hingga 40 jam bersama case. Produk gadget paling laris di Shopee Mall.',
    priceHistory: [
      { date: '02 Nov', price: 169000 },
      { date: '03 Nov', price: 159000 },
      { date: '04 Nov', price: 149000 },
      { date: '05 Nov', price: 139000 },
      { date: '06 Nov', price: 139000 },
      { date: '07 Nov', price: 139000 },
      { date: '08 Nov', price: 139000 },
    ],
    competitors: [
      {
        shopName: 'GamerGear Official',
        platform: 'tiktok',
        price: 145000,
        salesCount: 15300,
        discountStrategy: 'Beli 2 Diskon 10rb',
        videoCount: 42,
        strengths: 'Sangat aktif live streaming non-stop 18 jam',
        weaknesses: 'Ongkir mahal ke luar Jawa, ulasan bass bocor'
      },
      {
        shopName: 'TechPedia Store',
        platform: 'tokopedia',
        price: 159000,
        salesCount: 6800,
        discountStrategy: 'Cashback Gopay 10rb',
        videoCount: 4,
        strengths: 'Garansi resmi 12 bulan ganti baru',
        weaknesses: 'Harga lebih mahal 20rb dibanding Shopee'
      }
    ],
    mediaAssets: [
      {
        id: 'media-002-1',
        title: 'Dark Volcanic Rock Earbuds Showcase',
        type: 'image',
        url: '/src/assets/images/product_wireless_earbuds_1794206418727.jpg',
        aspectRatio: '4:3',
        fileSize: '2.1 MB',
        resolution: '1920x1440'
      },
      {
        id: 'media-002-2',
        title: 'Bass Drop Reaction & Mic Sound Test Video (B-Roll)',
        type: 'video_hook',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-young-man-putting-on-earphones-41551-large.mp4',
        aspectRatio: '9:16',
        fileSize: '5.1 MB',
        resolution: '1080x1920'
      }
    ],
    marketingAngles: [
      'Hook 3 Detik: "TWS 100 ribuan tapi punya Active Noise Cancelling kayak jutaan? Kita tes suaranya!"',
      'Target Audiens: Gamers MLBB/PUBG & pecinta podcast yang butuh suara jernih tanpa delay.',
      'Call to Action: "Checkout di keranjang orange selagi promo diskon 50% masih berlaku!"'
    ]
  },
  {
    id: 'prod-003',
    title: 'ChefMaster Glass Air Fryer 4.5L Panoramic Window + Copper Touch Control',
    category: 'Peralatan Rumah',
    platform: 'tokopedia',
    originalPrice: 699000,
    price: 389000,
    commissionRate: 12,
    commissionPerSale: 46680,
    dailySalesVelocity: 115,
    estimatedDailyProfit: 5368200,
    monthlyPotential: 161046000,
    targetDailySalesToHit10M: 7, // 335000 / 46680 ~ 7 units/day
    trendScore: 92,
    trendVelocityPercent: 68,
    rating: 4.9,
    reviewsCount: 8900,
    stockLevel: 420,
    inWatchlist: true,
    imageUrl: '/src/assets/images/product_airfryer_pro_1794206419899.jpg',
    affiliateUrl: 'https://tokopedia.link/chefmaster-glass-airfryer-45l',
    sellerName: 'ChefMaster Home Living',
    sellerCity: 'Surabaya',
    isFlashSale: false,
    commissionSurge: true,
    description: 'Air fryer modern dengan kaca tembus pandang 360 derajat pertama di Indonesia dengan daya hemat 650 Watt. Masak tanpa minyak, garing maksimal, anti gosong karena makanan terlihat jelas.',
    priceHistory: [
      { date: '02 Nov', price: 429000 },
      { date: '03 Nov', price: 429000 },
      { date: '04 Nov', price: 410000 },
      { date: '05 Nov', price: 399000 },
      { date: '06 Nov', price: 389000 },
      { date: '07 Nov', price: 389000 },
      { date: '08 Nov', price: 389000 },
    ],
    competitors: [
      {
        shopName: 'DapurBunda ID',
        platform: 'shopee',
        price: 415000,
        salesCount: 11200,
        discountStrategy: 'Bonus capit makanan silikon',
        videoCount: 29,
        strengths: 'Banyak review ibu-ibu muda dengan resep masakan',
        weaknesses: 'Komisi affiliate dipotong jadi 6%'
      },
      {
        shopName: 'ElectroHome Official',
        platform: 'tiktok',
        price: 395000,
        salesCount: 9400,
        discountStrategy: 'Kupon live diskon 20rb',
        videoCount: 35,
        strengths: 'Live masak kentang goreng & ayam crispy tiap sore',
        weaknesses: 'Stok sering kosong di warna cream'
      }
    ],
    mediaAssets: [
      {
        id: 'media-003-1',
        title: 'Cream Marble Aesthetic Airfryer Showcase',
        type: 'image',
        url: '/src/assets/images/product_airfryer_pro_1794206419899.jpg',
        aspectRatio: '4:3',
        fileSize: '2.4 MB',
        resolution: '1920x1440'
      },
      {
        id: 'media-003-2',
        title: 'Crispy French Fries Cooking Demonstration (B-Roll)',
        type: 'video_hook',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-putting-french-fries-in-the-fryer-42993-large.mp4',
        aspectRatio: '9:16',
        fileSize: '6.4 MB',
        resolution: '1080x1920'
      }
    ],
    marketingAngles: [
      'Hook 3 Detik: "Ibu-ibu wajib punya ini! Airfryer kaca transparan, nggak perlu bolak-balik buka buat ngecek gosong apa belum."',
      'Target Audiens: Ibu rumah tangga muda, pasutri baru, & anak kosan yang suka hidup sehat rendah minyak.',
      'Call to Action: "Amankan slot diskon Tokopedia Bebas Ongkir sekarang sebelum promo berakhir!"'
    ]
  },
  {
    id: 'prod-004',
    title: 'TitanPro X-Track GPS Smartwatch Amoled Titanium Bezel + Heart Rhythm 24/7',
    category: 'Elektronik & Gadget',
    platform: 'tiktok',
    originalPrice: 599000,
    price: 249000,
    commissionRate: 16,
    commissionPerSale: 39840,
    dailySalesVelocity: 165,
    estimatedDailyProfit: 6573600,
    monthlyPotential: 197208000,
    targetDailySalesToHit10M: 9, // 335000 / 39840 ~ 9 units/day
    trendScore: 94,
    trendVelocityPercent: 110,
    rating: 4.8,
    reviewsCount: 16700,
    stockLevel: 730,
    inWatchlist: true,
    imageUrl: '/src/assets/images/product_smartwatch_ultra_1794206420124.jpg',
    affiliateUrl: 'https://vt.tiktok.com/ZS2xTitanProSmartwatch',
    sellerName: 'TitanPro Official Store',
    sellerCity: 'Jakarta Utara',
    isFlashSale: true,
    commissionSurge: true,
    description: 'Smartwatch outdoor rugged dengan bodi titanium, layar Always-On AMOLED ultra terang di bawah sinar matahari terik, sensor detak jantung medis, water resistant IP68.',
    priceHistory: [
      { date: '02 Nov', price: 329000 },
      { date: '03 Nov', price: 299000 },
      { date: '04 Nov', price: 289000 },
      { date: '05 Nov', price: 269000 },
      { date: '06 Nov', price: 249000 },
      { date: '07 Nov', price: 249000 },
      { date: '08 Nov', price: 249000 },
    ],
    competitors: [
      {
        shopName: 'SmartWatch Mania',
        platform: 'shopee',
        price: 265000,
        salesCount: 12400,
        discountStrategy: 'Gratis 1 tali strap cadangan',
        videoCount: 15,
        strengths: 'Paket bundling dengan tempered glass',
        weaknesses: 'Komisi affiliate 8%, margin affiliator lebih kecil'
      },
      {
        shopName: 'DigiWearable ID',
        platform: 'tokopedia',
        price: 259000,
        salesCount: 7100,
        discountStrategy: 'Cicilan 0% GopayLater',
        videoCount: 8,
        strengths: 'Review teknis mendalam di forum kaskus/youtube',
        weaknesses: 'Harga lebih mahal 10rb dari TikTok Shop'
      }
    ],
    mediaAssets: [
      {
        id: 'media-004-1',
        title: 'Titanium Smartwatch Slate Surface Photo',
        type: 'image',
        url: '/src/assets/images/product_smartwatch_ultra_1794206420124.jpg',
        aspectRatio: '4:3',
        fileSize: '2.0 MB',
        resolution: '1920x1440'
      },
      {
        id: 'media-004-2',
        title: 'Waterproof Immersion & Running Workout Reel Demo',
        type: 'video_hook',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-checking-time-on-a-smart-watch-41481-large.mp4',
        aspectRatio: '9:16',
        fileSize: '5.8 MB',
        resolution: '1080x1920'
      }
    ],
    marketingAngles: [
      'Hook 3 Detik: "Berhenti bayar smartwatch 2 jutaan cuma buat gaya! Ini dia spek dewa harga 200 ribuan."',
      'Target Audiens: Cowok & cewek pehobi lari, gym, sepedaan, dan yang ingin tampil sporty stylish.',
      'Call to Action: "Klik keranjang kuning di bio sekarang sebelum promo diskon launching habis!"'
    ]
  },
  {
    id: 'prod-005',
    title: 'Gamis Shimmer Silk Premium Lebaran & Kondangan Elegant A-Line Cut',
    category: 'Fashion & Aksesoris',
    platform: 'shopee',
    originalPrice: 280000,
    price: 159000,
    commissionRate: 14,
    commissionPerSale: 22260,
    dailySalesVelocity: 195,
    estimatedDailyProfit: 4340700,
    monthlyPotential: 130221000,
    targetDailySalesToHit10M: 15, // 335000 / 22260 ~ 15 units/day
    trendScore: 89,
    trendVelocityPercent: 78,
    rating: 4.9,
    reviewsCount: 31200,
    stockLevel: 1450,
    inWatchlist: false,
    imageUrl: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80',
    affiliateUrl: 'https://shope.ee/gamis-shimmer-silk-viral',
    sellerName: 'Zalfa Hijab Official',
    sellerCity: 'Bandung',
    isFlashSale: false,
    commissionSurge: false,
    description: 'Bahan shimmer silk mewah bersinar lembut, jatuh elegan saat dipakai jalan, tidak panas dan anti kusut. Pilihan warna sage, champagne, rose gold, dan midnight black.',
    priceHistory: [
      { date: '02 Nov', price: 175000 },
      { date: '03 Nov', price: 175000 },
      { date: '04 Nov', price: 169000 },
      { date: '05 Nov', price: 159000 },
      { date: '06 Nov', price: 159000 },
      { date: '07 Nov', price: 159000 },
      { date: '08 Nov', price: 159000 },
    ],
    competitors: [
      {
        shopName: 'ModestFashion ID',
        platform: 'tiktok',
        price: 165000,
        salesCount: 22400,
        discountStrategy: 'Voucher Live 10%',
        videoCount: 50,
        strengths: 'Model cantik sering ganti outfit saat live streaming',
        weaknesses: 'Jahitan sering dikeluhkan kurang rapi di bagian resleting'
      }
    ],
    mediaAssets: [
      {
        id: 'media-005-1',
        title: 'Gamis Shimmer Silk Catalog Shot',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80',
        aspectRatio: '4:3',
        fileSize: '1.5 MB',
        resolution: '1600x1200'
      }
    ],
    marketingAngles: [
      'Hook 3 Detik: "OOTD kondangan mewah di bawah 160 ribu yang bikin dikira pakai baju jutaan!"',
      'Target Audiens: Hijabers, ibu muda, dan mahasiswi yang cari pakaian pesta elegan tapi terjangkau.',
      'Call to Action: "Klaim voucher gratis ongkir Shopee sekarang sebelum stok warna favoritmu ludes!"'
    ]
  },
  {
    id: 'prod-006',
    title: 'Sambal Cumi Asin Juara Cabe Ijo 200gr - Resep Nenek Gurih Pedas Nagih',
    category: 'Makanan & Minuman',
    platform: 'tiktok',
    originalPrice: 45000,
    price: 29900,
    commissionRate: 20,
    commissionPerSale: 5980,
    dailySalesVelocity: 480,
    estimatedDailyProfit: 2870400,
    monthlyPotential: 86112000,
    targetDailySalesToHit10M: 56, // 335000 / 5980 ~ 56 jars/day
    trendScore: 91,
    trendVelocityPercent: 125,
    rating: 4.8,
    reviewsCount: 45800,
    stockLevel: 3200,
    inWatchlist: false,
    imageUrl: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
    affiliateUrl: 'https://vt.tiktok.com/ZS2xSambalCumiJuara',
    sellerName: 'Dapur Sambal Juara',
    sellerCity: 'Sidoarjo',
    isFlashSale: true,
    commissionSurge: true,
    description: 'Cumi asin potongan montok berlimpah dengan cabai rawit hijau segar dan minyak gurih. Higienis dengan segel alumunium foil tahan hingga 3 bulan suhu ruang.',
    priceHistory: [
      { date: '02 Nov', price: 35000 },
      { date: '03 Nov', price: 35000 },
      { date: '04 Nov', price: 32000 },
      { date: '05 Nov', price: 29900 },
      { date: '06 Nov', price: 29900 },
      { date: '07 Nov', price: 29900 },
      { date: '08 Nov', price: 29900 },
    ],
    competitors: [
      {
        shopName: 'Sambal Oma Pedas',
        platform: 'shopee',
        price: 33000,
        salesCount: 38000,
        discountStrategy: 'Beli 3 Gratis 1 Botol Kecil',
        videoCount: 65,
        strengths: 'Review mukbang viral dari influencer ternama',
        weaknesses: 'Cumi lebih sedikit, komisi affiliator cuma 10%'
      }
    ],
    mediaAssets: [
      {
        id: 'media-006-1',
        title: 'Sambal Cumi Asin Spoonful Close-up',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
        aspectRatio: '4:3',
        fileSize: '1.3 MB',
        resolution: '1600x1200'
      }
    ],
    marketingAngles: [
      'Hook 3 Detik: "Nasi hangat + sambal cumi ini bahaya banget, bisa bikin khilaf nambah piring 3 kali!"',
      'Target Audiens: Pecinta kuliner pedas nusantara, pekerja kantoran praktis, anak kos.',
      'Call to Action: "Cobain sekarang mumpung ada promo bundling beli 3 botol gratis sendok kayu estetik!"'
    ]
  }
];

export const INITIAL_EARNINGS: DailyEarningRecord[] = [
  { date: '02 Nov', shopeeAmount: 185000, tiktokAmount: 240000, tokopediaAmount: 95000, totalAmount: 520000, ordersCount: 29, conversionRate: 4.8, status: 'Cair' },
  { date: '03 Nov', shopeeAmount: 210000, tiktokAmount: 290000, tokopediaAmount: 120000, totalAmount: 620000, ordersCount: 34, conversionRate: 5.2, status: 'Cair' },
  { date: '04 Nov', shopeeAmount: 195000, tiktokAmount: 310000, tokopediaAmount: 110000, totalAmount: 615000, ordersCount: 33, conversionRate: 4.9, status: 'Cair' },
  { date: '05 Nov', shopeeAmount: 260000, tiktokAmount: 380000, tokopediaAmount: 145000, totalAmount: 785000, ordersCount: 42, conversionRate: 5.8, status: 'Cair' },
  { date: '06 Nov', shopeeAmount: 310000, tiktokAmount: 430000, tokopediaAmount: 190000, totalAmount: 930000, ordersCount: 48, conversionRate: 6.4, status: 'Cair' },
  { date: '07 Nov', shopeeAmount: 340000, tiktokAmount: 490000, tokopediaAmount: 210000, totalAmount: 1040000, ordersCount: 55, conversionRate: 6.9, status: 'Dalam Proses' },
  { date: '08 Nov', shopeeAmount: 290000, tiktokAmount: 420000, tokopediaAmount: 180000, totalAmount: 890000, ordersCount: 47, conversionRate: 6.1, status: 'Pending Validasi' },
];

export const INITIAL_ALERTS: OpportunityAlert[] = [
  {
    id: 'alert-001',
    timestamp: 'Baru saja (2 mnt lalu)',
    type: 'commission_surge',
    productId: 'prod-001',
    productTitle: 'Botanica Radiance Renewal Glow Serum 30ml',
    platform: 'tiktok',
    headline: 'Komisi Naik Menjadi 18% (Bonus +4%)!',
    detail: 'Seller mengaktifkan program akselerasi affiliate kampanye akhir pekan. Estimasi potensi keuntungan tambahan Rp 4.200 per konversi.',
    potentialProfitImpact: '+Rp 840.000 / hari',
    isRead: false,
    affiliateUrl: 'https://vt.tiktok.com/ZS2xAffiliateBotanicaSerum',
    productImage: '/src/assets/images/product_skincare_serum_1794206418823.jpg',
    price: 89000,
    commissionRate: 18,
    commissionPerSale: 16020
  },
  {
    id: 'alert-002',
    timestamp: '15 menit lalu',
    type: 'price_drop',
    productId: 'prod-002',
    productTitle: 'Aurae ANC Wireless Earbuds Bluetooth 5.4',
    platform: 'shopee',
    headline: 'Penurunan Harga Instan ke Rp 139.000 (Flash Sale 3 Jam)',
    detail: 'Harga kompetitor masih di kisaran Rp 159.000. Celah konversi tinggi jika dipromosikan sekarang dengan hook diskon 50%.',
    potentialProfitImpact: '+Rp 1.250.000 / hari',
    isRead: false,
    affiliateUrl: 'https://shope.ee/aurae-earbuds-anc-special',
    productImage: '/src/assets/images/product_wireless_earbuds_1794206418727.jpg',
    price: 139000,
    commissionRate: 15,
    commissionPerSale: 20850
  },
  {
    id: 'alert-003',
    timestamp: '42 menit lalu',
    type: 'viral_spike',
    productId: 'prod-004',
    productTitle: 'TitanPro X-Track GPS Smartwatch Amoled',
    platform: 'tiktok',
    headline: 'Lonjakan Tren Pencarian +110% di FYP TikTok',
    detail: 'Hashtag #SmartwatchMurah dan #TitanPro trending di kategori gadget. Segera upload video hook dengan template yang tersedia.',
    potentialProfitImpact: '+Rp 950.000 / hari',
    isRead: true,
    affiliateUrl: 'https://vt.tiktok.com/ZS2xTitanProSmartwatch',
    productImage: '/src/assets/images/product_smartwatch_ultra_1794206420124.jpg',
    price: 249000,
    commissionRate: 16,
    commissionPerSale: 39840
  }
];

