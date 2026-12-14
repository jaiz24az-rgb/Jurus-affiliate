import { AffiliateProduct, InitialProcessStrategy } from '../types/affiliate';

export function getInitialStrategyPreset(product: AffiliateProduct): InitialProcessStrategy {
  const commAmount = product.commissionPerSale;
  const price = product.price;
  const commPercent = product.commissionRate;
  
  // Safe calculation for anti-boncos
  // Max CPA = 45% of commission amount so user preserves 55% net profit per sale
  const maxCpa = Math.round(commAmount * 0.45);
  // Target ROAS on affiliate ad spend = Price / maxCpa
  const breakevenRoas = Number((price / commAmount).toFixed(1));
  // Assuming realistic conversion rate of 3% on click-to-order
  const maxCpc = Math.max(150, Math.round(maxCpa * 0.03));
  // Daily ad budget cap for safe testing
  const dailyBudgetCap = Math.max(50000, maxCpa * 4);

  return {
    productId: product.id,
    productTitle: product.title,
    isCalibrated: true,
    lastUpdated: 'Tersinkronisasi Otomatis',

    // Pilar 1: Insight & Framework Digital Marketing
    marketingFramework: {
      coreAngle: product.marketingAngles?.[0] || 'Solusi Cepat Kebutuhan Harian & Efisiensi Budget',
      targetPersona: `Konsumen usia 18-35 tahun pencari efisiensi, pengguna aktif Shopee & TikTok yang responsif terhadap demo visual nyata dan diskon instan.`,
      valueProposition: `Memberikan hasil nyata tanpa perlu membayar mahal, dengan garansi seller Star+ dan ribuan ulasan bintang lima.`,
      awarenessStages: [
        {
          stage: 'Unaware',
          audienceState: 'Belum sadar mereka membuang waktu/uang dengan metode lama.',
          hookAngle: 'POV / Relatable Reality Check',
          contentExample: `[Detik 0-3] "Kalian masih pake cara lama yang bikin boros? Coba lihat perbandingannya dalam 5 detik ini!"`,
        },
        {
          stage: 'Problem Aware',
          audienceState: 'Merasakan masalah tapi mengira solusinya harus barang jutaan rupiah.',
          hookAngle: 'Pain Point Agitation & Empathy',
          contentExample: `[Detik 0-3] "Capek kan bolak-balik beli yang murah tapi sebulan udah rusak? Ini alasan kenapa barang ini jadi viral."`,
        },
        {
          stage: 'Solution Aware',
          audienceState: 'Tahu produk sejenis ada banyak, bingung memilih toko yang terpercaya.',
          hookAngle: 'Demonstrasi B-Roll & Uji Ketahanan Langsung',
          contentExample: `[Detik 0-3] "Bedanya yang original sama tiruan di toko sebelah! Jangan sampai salah checkout."`,
        },
        {
          stage: 'Most Aware',
          audienceState: 'Sudah tertarik tapi menunda checkout karena menunggu voucher atau gratis ongkir.',
          hookAngle: 'Flash Sale Urgency & Trigger Keranjang Kuning',
          contentExample: `[Detik 0-3] "Peringatan! Flash sale diskon komisi toko berakhir malam ini jam 24.00 WIB. Klik keranjang sekarang!"`,
        },
      ],
      channelAllocation: [
        { platform: 'TikTok Shop (Video Organik + Live)', percent: 50, format: 'Video Vertikal 9:16 Durasi 28-35 Detik' },
        { platform: 'Shopee Video (Katalog & Voucher Toko)', percent: 35, format: 'Showcase Produk + Sematkan Keranjang Shopee' },
        { platform: 'Tokopedia Feed & Bio Link Funnel', percent: 15, format: 'Spill Link di Deskripsi & Komunitas Belanja' },
      ],
    },

    // Pilar 2: Strategi Mendatangkan Leads Setiap Hari
    dailyLeads: {
      dailyTargetLeads: 250,
      organicFypEngine: 'Metode 3 Detik Pembuka (Visual Pattern Interrupt) + Batching 15-30 video/hari via Mandor AI untuk mendominasi hashtag kategori.',
      bioLinkMagnet: 'Tautan satu pintu (Smart Showcase) berisi "Top 5 Racun Belanja Diskon Hari Ini" tersemat permanen di bio profil sosial media.',
      broadcastBridge: 'Saluran Broadcast WhatsApp/Telegram "Keluarga Berburu Diskon" untuk mendistribusikan link affiliate saat seller mengadakan flash sale.',
      goldenPostingHours: [
        '11:30 - 12:45 WIB (Jam Makan Siang / Scroll Santai)',
        '16:30 - 17:30 WIB (Pulang Kantor / Kampus)',
        '19:30 - 21:30 WIB (Peak Hour Belanja Online & Live Streaming)',
      ],
      viralCommentTriggers: [
        'Ketik "MAU" di komentar, bot langsung DM link voucher potongan 30 ribu!',
        'Siapa yang mau spill toko yang jual lebih murah dari toko sebelah? Cek pin komentar!',
        'Yang udah checkout kasih tahu di komen dapet potongan berapa ratus ribu ya!',
      ],
    },

    // Pilar 3: Cara Meningkatkan Closing Lebih Stabil
    stableClosing: {
      targetConversionRate: 3.8,
      keranjangKuningCta: 'Tegas instruksikan penonton: "Jangan lupa klaim voucher gratis ongkir ekstra sebelum klik tombol checkout di keranjang kuning kiri bawah!"',
      pinnedCommentMastery: 'Komentar teratas wajib berisi: "📌 Link produk ada di nomor urut etalase profil atau klik keranjang kuning ya kak. Masih dapet harga promo kilat hari ini!"',
      urgencyScarcityHook: 'Seller cuma alokasikan 50 pcs untuk harga diskon ini. Kalau keranjang kuning hilang, berarti stok promo udah ludes.',
      objectionKillers: [
        {
          doubt: 'Takut barang palsu atau rusak di jalan?',
          scriptResponse: 'Toko ini statusnya Mall/Star+ resmi, ada garansi ganti baru 100% dan wajib video unboxing tanpa ribet!',
        },
        {
          doubt: 'Ongkirnya mahal ke luar pulau Jawa?',
          scriptResponse: 'Triknya: Klaim voucher gratis ongkir di halaman depan akun kamu dulu, baru checkout lewat keranjang kuning ini!',
        },
        {
          doubt: 'Khawatir harga aslinya lebih murah di toko lain?',
          scriptResponse: 'Kita udah bandingin langsung dengan 3 toko kompetitor teratas; toko ini kasih bonus pouch/aksesoris tambahan senilai 40 ribu gratis!',
        },
      ],
    },

    // Pilar 4: Edukasi Kontrol Biaya Iklan Agar Tidak Boncos
    antiBoncos: {
      productPrice: price,
      commissionRate: commPercent,
      commissionAmount: commAmount,
      targetDailyProfit: 350000, // Menghasilkan Rp 10.500.000 / bulan
      dailyAdBudgetCap: dailyBudgetCap,
      maxCpaPerSale: maxCpa,
      targetBreakevenRoas: breakevenRoas,
      maxRecommendedCpc: maxCpc,
      goldenRules: [
        'RULE OF 1X KOMISI: Jika iklan sudah menghabiskan biaya setara 1x komisi penjualan (Rp ' + commAmount.toLocaleString('id-ID') + ') tanpa menghasilkan konversi, SEGERA PAUSE iklan tersebut!',
        'ORGANIC FLYWHEEL FIRST: Jangan pernah langsung iklan pada video mentah. Upload secara organik dulu, pilih video yang mendapatkan retention rate >40% di 3 detik pertama, baru boost dengan iklan berbayar.',
        'ATURAN SCALE 20%: Jika sebuah kampanye iklan menghasilkan ROAS > ' + (breakevenRoas * 1.5).toFixed(1) + 'x, naikkan budget harian maksimal 20% per hari agar pixel dan algoritma targeting tidak reset.',
        'MONITOR REAL-TIME COMMISSIONS: Cek laporan komisi setiap jam 12.00 dan 21.00 WIB. Pastikan Ad Spend tidak pernah melebihi 45% dari Total Komisi Harian.',
      ],
      isSafeToRunAds: true,
    },
  };
}
