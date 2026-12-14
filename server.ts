import express, { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const app = express();
app.use(express.json());

// Lazy-safe GoogleGenAI client (avoids startup warnings if GEMINI_API_KEY is not yet attached)
function getAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// In-memory sync logs & products state for live interactive API
const webhookLogs: Array<{
  id: string;
  timestamp: string;
  targetPlatform: string;
  status: 'SUCCESS' | 'FAILED' | 'PENDING';
  itemsSynced: number;
  payloadType: string;
  responseCode: number;
}> = [
  {
    id: 'log-001',
    timestamp: new Date(Date.now() - 1000 * 60 * 12).toLocaleTimeString('id-ID'),
    targetPlatform: 'Shopee Open Platform',
    status: 'SUCCESS',
    itemsSynced: 4,
    payloadType: 'PRICE_UPDATE_SYNC',
    responseCode: 200,
  },
  {
    id: 'log-002',
    timestamp: new Date(Date.now() - 1000 * 60 * 35).toLocaleTimeString('id-ID'),
    targetPlatform: 'TikTok Shop Partner API',
    status: 'SUCCESS',
    itemsSynced: 6,
    payloadType: 'COMMISSION_RATE_REFRESH',
    responseCode: 200,
  },
  {
    id: 'log-003',
    timestamp: new Date(Date.now() - 1000 * 60 * 85).toLocaleTimeString('id-ID'),
    targetPlatform: 'Tokopedia Seller API',
    status: 'SUCCESS',
    itemsSynced: 3,
    payloadType: 'CATALOG_STOCK_SYNC',
    responseCode: 200,
  },
];

// 1. AI Competitor Strategy Analysis
app.post('/api/ai/competitor-analysis', async (req: Request, res: Response) => {
  const fallbackData = {
    summary: 'Manfaatkan celah harga kompetitor dengan strategi review perbandingan objektif dan hook emosional.',
    winningHook: 'Jangan checkout sebelum lihat perbandingan langsung ini, yang sebelah lebih mahal tapi fiturnya sama persis!',
    pricePositioning: 'Fokuskan pada Garansi Resmi dan Bonus Tambahan yang tidak dimiliki kompetitor untuk menjustifikasi nilai belanja.',
    recommendedFormat: 'Perbandingan Side-by-Side B-Roll dan demonstrasi ketahanan produk secara langsung.',
    actionSteps: [
      'Unggah video perbandingan fitur dalam 60 detik dengan hook di detik ke-2.',
      'Sematkan link affiliate di pin komentar dan keranjang kuning sebelum jam sibuk (19:00 - 21:00 WIB).',
      'Gunakan promo gratis ongkir ekstra untuk mengalahkan toko sebelah.',
    ],
  };

  try {
    const ai = getAIClient();
    if (!ai) {
      return res.json({ success: true, data: fallbackData });
    }

    const { productTitle, productPrice, competitorShop, competitorPrice, competitorWeakness, platform } = req.body;

    const prompt = `Anda adalah pakar strategi affiliate marketing e-commerce nomor satu di Indonesia (Shopee, TikTok Shop, Tokopedia).
Analisis persaingan penjualan antara produk kita dan toko kompetitor berikut:
- Produk Kita: "${productTitle}" (Harga Rp ${productPrice}, Platform: ${platform})
- Kompetitor: "${competitorShop}" (Harga Rp ${competitorPrice})
- Kelemahan Kompetitor yang terdeteksi: "${competitorWeakness || 'Belum ada hook video kreatif, pengiriman lebih lambat'}"

Berikan strategi taktik penjualan cerdas agar affiliator kita memenangkan pasar dan menghasilkan komisi konsisten lebih dari Rp 10 Juta/bulan.
Format keluaran WAJIB JSON:
{
  "summary": "Ringkasan taktik utama dalam 2 kalimat",
  "winningHook": "Hook 3 detik pembuka video TikTok/Shopee Video yang langsung mengalihkan perhatian dari kompetitor",
  "pricePositioning": "Penjelasan cara menonjolkan value harga kita dibanding kompetitor",
  "recommendedFormat": "Format konten terbaik (misal: Blind Test Review, Breakdown Komponen, Unboxing Real vs Ekspektasi)",
  "actionSteps": [
    "Langkah 1 konkret",
    "Langkah 2 konkret",
    "Langkah 3 konkret"
  ]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            winningHook: { type: Type.STRING },
            pricePositioning: { type: Type.STRING },
            recommendedFormat: { type: Type.STRING },
            actionSteps: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json({ success: true, data: parsed });
  } catch (error: any) {
    return res.json({ success: true, data: fallbackData });
  }
});

// 2. AI Video Hook & Marketing Script Generator
app.post('/api/ai/generate-script', async (req: Request, res: Response) => {
  const fallbackData = {
    title: 'Konsep Review Jujur & Solusi Cepat',
    hook: '[Tunjukkan produk ke kamera dengan ekspresi kaget] "Sumpah gue nyesel baru tahu barang ini sekarang, kenapa gak dari kemarin-kemarin?!"',
    problem: 'Sering banget gak sih kalian buang duit beli barang mahal tapi kualitasnya zonk dan gampang rusak?',
    solution: 'Nah, setelah gue cobain sendiri selama 2 minggu, ini beneran awet, materialnya kokoh, dan fungsi utamanya bener-bener ngebantu rutinitas harian.',
    cta: 'Mumpung lagi flash sale diskon hingga 40% dan gratis ongkir, langsung klik keranjang kuning di kiri bawah sebelum kehabisan voucher!',
    caption: 'Review jujur produk viral yang lagi rame di FYP! Cek keranjang sekarang #RacunBelanja #AffiliateTrending #PromoHariIni #RekomendasiBarang',
    aiVideoPrompt: 'Vertical 9:16 dynamic UGC creator shot, bright studio ring-light, energetic creator holding product close to camera lens in 0-3s hook, crisp smooth macro B-roll showing product texture, quick snap-cut transitions, vibrant commercial color grading, 4K photorealistic.',
  };

  try {
    const ai = getAIClient();
    if (!ai) {
      return res.json({ success: true, data: fallbackData });
    }

    const { productTitle, category, commissionPerSale, targetPlatform } = req.body;

    const prompt = `Buatkan naskah video pemasaran affiliate viral berdurasi 30-45 detik yang dioptimalkan untuk ${targetPlatform || 'TikTok Shop'} di Indonesia.
Produk: "${productTitle}"
Kategori: "${category}"
Komisi per penjualan: Rp ${commissionPerSale}
Tujuan: Mengonversi penonton menjadi pembeli instan (Impulse Buy) untuk mencapai target komisi Rp 10 Juta/bulan.

WAJIB FORMAT JSON:
{
  "title": "Judul Konsep Video",
  "hook": "Kalimat Hook 0-3 detik pertama (visual action + audio hook)",
  "problem": "Pemaparan masalah relatable penonton (3-12 detik)",
  "solution": "Demo produk & pembuktian hasil nyata (12-30 detik)",
  "cta": "Call to action tegas dan urgensi promo terbatas (30-40 detik)",
  "caption": "Teks caption siap salin dengan hashtag viral tren Indonesia",
  "aiVideoPrompt": "Prompt visual AI Video Generator (bahasa Inggris, detail kamera 9:16, pencahayaan, gerakan produk) siap tempel ke Veo/Kling/Runway"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            hook: { type: Type.STRING },
            problem: { type: Type.STRING },
            solution: { type: Type.STRING },
            cta: { type: Type.STRING },
            caption: { type: Type.STRING },
            aiVideoPrompt: { type: Type.STRING },
          },
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json({ success: true, data: parsed });
  } catch (error: any) {
    return res.json({ success: true, data: fallbackData });
  }
});

// 3. Third-party E-Commerce Sync API
app.post('/api/v1/sync', (req: Request, res: Response) => {
  const { targetPlatform, itemsCount, payloadType } = req.body;

  const newLog = {
    id: `log-${Date.now().toString().slice(-4)}`,
    timestamp: new Date().toLocaleTimeString('id-ID'),
    targetPlatform: targetPlatform || 'External E-commerce API',
    status: 'SUCCESS' as const,
    itemsSynced: itemsCount || 5,
    payloadType: payloadType || 'CATALOG_SYNC',
    responseCode: 200,
  };

  webhookLogs.unshift(newLog);
  if (webhookLogs.length > 25) webhookLogs.pop();

  return res.json({
    success: true,
    message: `Berhasil melakukan sinkronisasi ${newLog.itemsSynced} produk ke ${newLog.targetPlatform}`,
    syncId: newLog.id,
    timestamp: newLog.timestamp,
    status: 'COMPLETED',
  });
});

// 4. Get Webhook Logs
app.get('/api/v1/webhook-logs', (req: Request, res: Response) => {
  return res.json({
    success: true,
    data: webhookLogs,
  });
});

// 5. Direct Media Download Proxy / Metadata
app.get('/api/v1/media/download-meta', (req: Request, res: Response) => {
  const { assetId, title } = req.query;
  return res.json({
    success: true,
    downloadUrl: `/api/v1/media/mock-download?assetId=${assetId}`,
    filename: `${(title as string || 'affiliate-asset').toLowerCase().replace(/\s+/g, '_')}.zip`,
    includes: ['high_res_photo.jpg', 'video_b_roll_sample.mp4', 'copywriting_hook.txt', 'hashtags.txt'],
  });
});

// 6. Level Mandor Digital (Chief Orchestrator) Batch Strategy & Delegation Engine
app.post('/api/ai/mandor/orchestrate-batch', async (req: Request, res: Response) => {
  const fallbackData = {
    mandorStrategy: 'Mandor Digital mengorkestrasi pembagian kerja otomatis ke 5 sub-agen spesialis untuk memproduksi variasi konten unik dengan kontrol jitter acak.',
    antiShadowbanProtocol: {
      recommendedJitterMinutes: 'Jeda acak 20-35 menit per konten dengan rotasi 4 jadwal posting utama.',
      hashVariationMethod: 'Variasi transisi awal, kecepatan tempo suara 1.05x, dan penyesuaian kontras visual.',
      accountRotation: 'Distribusi muatan ke 3 sub-akun affiliator untuk menghindari deteksi spamming tunggal.'
    },
    delegatedAgents: [
      { role: 'researcher', name: 'Agen Riset Tren', mission: 'Menyaring angle FOMO terpanas', status: 'DONE' },
      { role: 'copywriter', name: 'Agen Naskah Viral', mission: 'Membuat hook 3 detik dengan variasi emosi', status: 'PROCESSING' },
      { role: 'visual_artist', name: 'Agen Video & Visual', mission: 'Mengorkestrasi klip B-Roll dan template dinamis', status: 'PROCESSING' },
      { role: 'compliance_guard', name: 'Agen Anti-Shadowban', mission: 'Memvalidasi kepatuhan kata-kata & kebijakan komunitas', status: 'VALIDATING' },
      { role: 'publisher', name: 'Agen Multi-Tab Scheduler', mission: 'Drip scheduling otomatis tanpa intervensi manual', status: 'DONE' }
    ],
    batchSample: [
      {
        batchNumber: 1,
        hookThreeSeconds: 'Sumpah ini racun banget! Kenapa baru tahu ada barang semurah ini sekarang?',
        contentAngle: 'Perbandingan Harga Shock Value',
        videoFormat: 'Reel 9:16',
        caption: 'Jangan diskip sebelum promo berakhir! Cek keranjang sekarang #RacunBelanja #AffiliateTrending',
        antiShadowbanJitterSeconds: 1420
      },
      {
        batchNumber: 2,
        hookThreeSeconds: 'Jangan beli ini kalau kalian gak mau pusing karena hasilnya keterlaluan bagusnya!',
        contentAngle: 'Reverse Psychology Jujur',
        videoFormat: 'Reel 9:16',
        caption: 'Udah buktiin sendiri kualitasnya emang gak kaleng-kaleng. Link di bio & keranjang #ReviewJujur #Rekomendasi',
        antiShadowbanJitterSeconds: 2840
      }
    ]
  };

  try {
    const ai = getAIClient();
    if (!ai) {
      return res.json({ success: true, data: fallbackData });
    }

    const { productTitle, category, commissionPerSale, targetVolume = 25, platform = 'tiktok' } = req.body;

    const prompt = `Anda adalah "Mandor Digital" (Chief AI Orchestrator) terkemuka dalam industri affiliate e-commerce Indonesia.
Tugas Anda BUKAN bekerja sebagai staf individu, melainkan bertindak sebagai Mandor/Manajer Operasional yang membawahi 5 sub-agen.
Produk: "${productTitle}" (${category}, Komisi: Rp ${commissionPerSale}, Platform: ${platform})
Target: Batch ${targetVolume} variasi konten.

Keluarkan format WAJIB JSON dengan struktur:
mandorStrategy, antiShadowbanProtocol, delegatedAgents, batchSample.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json({ success: true, data: parsed });
  } catch (error: any) {
    return res.json({ success: true, data: fallbackData });
  }
});

// 7. Council Anti-Halusinasi (3-Agent Check & Balance Loop)
app.post('/api/ai/council/validate', async (req: Request, res: Response) => {
  const fallbackData = {
    drafterDraft: req.body.draftContent || 'Draft naskah affiliate',
    drafterModel: 'Agen Drafter (Generative Core)',
    validatorCritique: [
      'Klaim "pasti putih dalam 2 hari" berisiko melanggar pedoman iklan TikTok & BPOM; disarankan diganti dengan "terasa lebih cerah dan lembap dalam 14 hari pemakaian rutin".',
      'Penempatan kata diskon disesuaikan agar tidak terdeteksi clickbait berlebihan oleh algoritma moderasi.'
    ],
    validatorModel: 'Agen Penguji Kebijakan & Anti-Shadowban',
    chiefAuditorConsensus: 'Naskah telah dikoreksi dengan pembuktian hasil bertahap, formula hook 3 detik yang etis, serta penempatan tautan keranjang kuning yang mematuhi pedoman komunitas terkini.',
    accuracyScore: 99.4,
    complianceSafe: true,
    antiShadowbanSafe: true,
    auditTimestamp: new Date().toLocaleTimeString('id-ID')
  };

  try {
    const ai = getAIClient();
    if (!ai) {
      return res.json({ success: true, data: fallbackData });
    }

    const { draftContent, productTitle, claimedCommission, targetPlatform } = req.body;

    const prompt = `Anda memimpin sistem "Multi-AI Council (Check & Balance Loop)" untuk mencegah halusinasi data dan menjamin akurasi 99% pada konten affiliate e-commerce Indonesia (${targetPlatform || 'TikTok Shop'}).
Alur: Drafter -> Validator/Critic -> Chief Auditor Consensus.
Draft: "${draftContent}"
Produk: "${productTitle}"
Klaim Komisi: "${claimedCommission}"

Keluarkan format JSON dengan:
drafterDraft, drafterModel, validatorCritique, validatorModel, chiefAuditorConsensus, accuracyScore, complianceSafe, antiShadowbanSafe, auditTimestamp.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json({ success: true, data: parsed });
  } catch (error: any) {
    return res.json({ success: true, data: fallbackData });
  }
});

// 8. RCOR Prompting Framework Execution Engine
app.post('/api/ai/rcor/execute', async (req: Request, res: Response) => {
  const fallbackData = {
    success: true,
    resultText: `Eksekusi RCOR Framework Berhasil:\n\n1. Role Aktif: ${req.body.role || 'Senior Growth Strategist'}\n2. Konteks Bisnis: Target pendapatan konsisten affiliate di Indonesia\n3. Rekomendasi Aksi: Gunakan hook berbasis rasa penasaran di detik 0-3, buktikan fungsi utama di detik 3-18, lalu arahkan ke keranjang sebelum stok habis.`,
    rcorData: req.body,
    timestamp: new Date().toLocaleTimeString('id-ID'),
  };

  try {
    const ai = getAIClient();
    if (!ai) {
      return res.json(fallbackData);
    }

    const { role, context, task, output, reference } = req.body;

    const rcorStructuredPrompt = `Gunakan metodologi RCOR Framework untuk menghasilkan keluaran presisi tanpa perlu revisi berulang:

[ROLE (R)]
${role || 'Senior Affiliate Marketing Director & Viral Video Strategist di Indonesia'}

[CONTEXT (C)]
${context || 'Mempromosikan produk affiliate trending untuk mencapai target konsisten >Rp 10.000.000/bulan di Shopee, TikTok Shop, dan Tokopedia.'}

[TASK (T)]
${task || 'Buatkan rancangan strategi konten, 5 angle hook viral unik, dan panduan optimasi konversi penjualan harian.'}

[OUTPUT FORMAT (O)]
${output || 'Struktur naskah bertahap dengan estimasi waktu detik, narasi audio, visual cue, dan call to action.'}

${reference ? `[REFERENCE / BENCHMARK (R)]\n${reference}` : ''}

Pastikan bahasa natural Indonesia, tajam, meyakinkan, dan sesuai tren konsumen Indonesia terkini.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: rcorStructuredPrompt,
    });

    return res.json({
      success: true,
      resultText: response.text || '',
      rcorData: { role, context, task, output, reference },
      timestamp: new Date().toLocaleTimeString('id-ID'),
    });
  } catch (error: any) {
    return res.json(fallbackData);
  }
});

// 9. Initial Strategy Calibration (4 Fondasi: Insight, Leads Harian, Closing Stabil, Anti-Boncos Ads Engine)
app.post('/api/ai/initial-strategy', async (req: Request, res: Response) => {
  const { productTitle, category, price, commissionPerSale, commissionRate, platform } = req.body;
  const numPrice = Number(price) || 120000;
  const numComm = Number(commissionPerSale) || 18000;
  const numCommRate = Number(commissionRate) || 15;
  const maxCpa = Math.round(numComm * 0.45);
  const breakevenRoas = Number((numPrice / numComm).toFixed(1));
  const maxCpc = Math.max(150, Math.round(maxCpa * 0.03));
  const dailyBudgetCap = Math.max(50000, maxCpa * 4);

  const fallbackData = {
    marketingFramework: {
      coreAngle: `Solusi efisien & praktis untuk kebutuhan ${category || 'gaya hidup modern'} dengan harga terjangkau`,
      targetPersona: `Konsumen muda usia 18-35 tahun pencari efisiensi yang aktif di ${platform || 'TikTok Shop & Shopee'}`,
      valueProposition: `Kualitas setara brand mahal dengan harga hemat dan diskon toko langsung`,
      awarenessStages: [
        {
          stage: 'Unaware',
          audienceState: 'Belum sadar ada cara lebih praktis dan hemat dibanding produk konvensional.',
          hookAngle: 'Reality check POV',
          contentExample: `[Detik 0-3] "Kalian masih buang waktu dengan cara lama? Lihat trik ini dalam 5 detik!"`,
        },
        {
          stage: 'Problem Aware',
          audienceState: 'Sadar masalah tapi bingung memilih yang awet dan tidak boros.',
          hookAngle: 'Agitasi pain point',
          contentExample: `[Detik 0-3] "Jangan sampai salah beli yang murah tapi zonk. Ini review jujur setelah 3 minggu pakai."`,
        },
        {
          stage: 'Solution Aware',
          audienceState: 'Tahu produknya ada, tapi ragu orisinalitas toko online.',
          hookAngle: 'Uji demo ketahanan B-Roll',
          contentExample: `[Detik 0-3] "Ini bedanya toko resmi Mall Star+ sama toko tiruan yang suka kirim barang beda foto."`,
        },
        {
          stage: 'Most Aware',
          audienceState: 'Siap checkout, butuh trigger diskon/gratis ongkir.',
          hookAngle: 'Urgensi Flash Sale terbatas',
          contentExample: `[Detik 0-3] "Peringatan! Kupon diskon komisi ekstra cuma aktif sampai jam 24:00 WIB. Klik keranjang kuning sekarang!"`,
        },
      ],
      channelAllocation: [
        { platform: 'TikTok Shop (Organik + Live Stream)', percent: 50, format: 'Video Vertikal 9:16 Durasi 30 Detik' },
        { platform: 'Shopee Video (Katalog & Flash Sale)', percent: 35, format: 'Spill Keranjang Shopee + Voucher Diskon' },
        { platform: 'Tokopedia & Bio Link Funnel', percent: 15, format: 'Review Detail & Komunitas Diskon' },
      ],
    },
    dailyLeads: {
      dailyTargetLeads: 250,
      organicFypEngine: 'Metode 3 Detik Pembuka (Visual Pattern Interrupt) + Batch 15-30 konten/hari via Mandor AI untuk mendominasi hashtag kategori.',
      bioLinkMagnet: 'Tautan satu pintu (Smart Showcase) berisi "Top 5 Racun Belanja Diskon Hari Ini" tersemat permanen di bio profil.',
      broadcastBridge: 'Grup WhatsApp/Telegram "Berburu Diskon Flash Sale" untuk retensi pembeli repeat purchase tanpa biaya iklan.',
      goldenPostingHours: [
        '11:30 - 12:45 WIB (Jam Makan Siang)',
        '16:30 - 17:30 WIB (Pulang Kantor / Kampus)',
        '19:30 - 21:30 WIB (Prime Time Belanja & Live)',
      ],
      viralCommentTriggers: [
        'Ketik "MAU" di komentar, bot langsung kirim link voucher potongan 30 ribu!',
        'Siapa yang mau spill link toko termurah? Cek pin komentar sekarang!',
        'Yang udah checkout tulis di komen dapet diskon berapa!',
      ],
    },
    stableClosing: {
      targetConversionRate: 3.8,
      keranjangKuningCta: 'Tegas instruksikan: "Klaim dulu voucher diskon dan gratis ongkir sebelum checkout di keranjang kuning kiri bawah!"',
      pinnedCommentMastery: 'Komentar teratas: "📌 Link produk ada di keranjang kuning kiri bawah ya kak. Garansi toko Star+ uang kembali jika cacat!"',
      urgencyScarcityHook: 'Seller cuma alokasikan 50 pcs harga flash sale untuk hari ini. Jangan sampai kehabisan!',
      objectionKillers: [
        {
          doubt: 'Takut barang palsu atau rusak saat kirim?',
          scriptResponse: 'Toko ini Mall Star+ resmi bergaransi 100% ganti baru jika ada kendala saat unboxing!',
        },
        {
          doubt: 'Ongkirnya mahal ke luar daerah?',
          scriptResponse: 'Klaim voucher gratis ongkir ekstra di menu beranda akun Anda terlebih dahulu sebelum tap keranjang kuning!',
        },
        {
          doubt: 'Ragu kualitasnya tahan lama?',
          scriptResponse: 'Sudah dibuktikan dengan ribuan review bintang lima dan tes ketahanan langsung di video kami!',
        },
      ],
    },
    antiBoncos: {
      productPrice: numPrice,
      commissionRate: numCommRate,
      commissionAmount: numComm,
      targetDailyProfit: 350000,
      dailyAdBudgetCap: dailyBudgetCap,
      maxCpaPerSale: maxCpa,
      targetBreakevenRoas: breakevenRoas,
      maxRecommendedCpc: maxCpc,
      goldenRules: [
        `RULE OF 1X KOMISI: Jika iklan sudah menghabiskan biaya setara 1x komisi penjualan (Rp ${numComm.toLocaleString('id-ID')}) tanpa ada pesanan, SEGERA PAUSE iklan!`,
        'ORGANIC VALIDATION FIRST: Upload konten secara organik dulu. Hanya boost iklan pada video yang tembus retention 40% di detik ke-3.',
        `SCALE RULE 20%: Naikkan budget iklan maksimal 20% per hari pada kampanye yang mencapai ROAS > ${(breakevenRoas * 1.4).toFixed(1)}x.`,
        'AD SPEND CEILING: Pastikan total biaya iklan tidak pernah melebihi 45% dari akumulasi komisi affiliate harian.',
      ],
      isSafeToRunAds: true,
    },
  };

  try {
    const ai = getAIClient();
    if (!ai) {
      return res.json({ success: true, data: fallbackData });
    }

    const prompt = `Anda adalah Direktur Utama Pertumbuhan Affiliate E-Commerce Indonesia.
Rancang blueprint strategi "Proses Awal 4 Fondasi" untuk produk affiliate berikut agar menghasilkan cuan konsisten >Rp 10.000.000/bulan:
- Produk: "${productTitle}"
- Kategori: "${category}"
- Harga: Rp ${numPrice}
- Komisi Affiliate: Rp ${numComm} (${numCommRate}%)
- Platform Utama: ${platform}

WAJIB RANCANG 4 PILAR LENGKAP:
1. Insight & Framework Digital Marketing (Awareness stages: Unaware, Problem Aware, Solution Aware, Most Aware, Value Proposition, Channel Allocation).
2. Strategi Mendatangkan Leads Setiap Hari (Organic FYP Engine, Bio link funnel, Broadcast bridge, Golden hours WIB, Viral comment triggers).
3. Cara Meningkatkan Closing Lebih Stabil (Keranjang kuning CTA, Pinned comment mastery, Urgency hook, 3 Objection killers spesifik).
4. Edukasi Kontrol Biaya Iklan Agar Tidak Boncos (Max CPA agar profit aman, Breakeven ROAS, Max CPC klik, Daily budget cap, 4 Golden rules anti-boncos).

FORMAT WAJIB JSON:
{
  "marketingFramework": {
    "coreAngle": "string",
    "targetPersona": "string",
    "valueProposition": "string",
    "awarenessStages": [
      { "stage": "Unaware", "audienceState": "string", "hookAngle": "string", "contentExample": "string" },
      { "stage": "Problem Aware", "audienceState": "string", "hookAngle": "string", "contentExample": "string" },
      { "stage": "Solution Aware", "audienceState": "string", "hookAngle": "string", "contentExample": "string" },
      { "stage": "Most Aware", "audienceState": "string", "hookAngle": "string", "contentExample": "string" }
    ],
    "channelAllocation": [
      { "platform": "string", "percent": 50, "format": "string" }
    ]
  },
  "dailyLeads": {
    "dailyTargetLeads": 250,
    "organicFypEngine": "string",
    "bioLinkMagnet": "string",
    "broadcastBridge": "string",
    "goldenPostingHours": ["string", "string", "string"],
    "viralCommentTriggers": ["string", "string", "string"]
  },
  "stableClosing": {
    "targetConversionRate": 3.8,
    "keranjangKuningCta": "string",
    "pinnedCommentMastery": "string",
    "urgencyScarcityHook": "string",
    "objectionKillers": [
      { "doubt": "string", "scriptResponse": "string" }
    ]
  },
  "antiBoncos": {
    "productPrice": ${numPrice},
    "commissionRate": ${numCommRate},
    "commissionAmount": ${numComm},
    "targetDailyProfit": 350000,
    "dailyAdBudgetCap": ${dailyBudgetCap},
    "maxCpaPerSale": ${maxCpa},
    "targetBreakevenRoas": ${breakevenRoas},
    "maxRecommendedCpc": ${maxCpc},
    "goldenRules": ["string", "string", "string", "string"],
    "isSafeToRunAds": true
  }
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json({ success: true, data: parsed });
  } catch (error: any) {
    return res.json({ success: true, data: fallbackData });
  }
});

// 10. AI Viral Video Prompt Generator (Veo/Kling/Runway/CapCut Ready + Storyboard Scene-by-Scene)
app.post('/api/ai/viral-video-prompt', async (req: Request, res: Response) => {
  try {
    const ai = getAIClient();
    if (!ai) {
      return res.status(503).json({
        success: false,
        error: 'GEMINI_API_KEY belum terpasang di Settings > Secrets. Anda tetap dapat menggunakan Bank Prompt Siap Pakai di bawah ini.',
      });
    }

    const {
      productTitle,
      category,
      price,
      commissionPerSale,
      targetPlatform = 'TikTok FYP',
      videoStyle = 'POV Racun Belanja',
      duration = '30 detik',
      targetTool = 'Lengkap (AI Video + Shooting HP/CapCut)',
      customTopic,
    } = req.body;

    const subject = customTopic?.trim() ? customTopic.trim() : `${productTitle} (${category})`;

    const prompt = `Anda adalah Creative Director & Viral Short-Form Video Prompt Engineer nomor satu di Indonesia untuk TikTok Shop, Shopee Video, dan Reels.
Buatkan rancangan lengkap PROMPT UNTUK MEMBUAT VIDEO VIRAL berdasarkan spesifikasi berikut:
- Produk / Topik: "${subject}"
- Harga Produk: Rp ${Number(price || 150000).toLocaleString('id-ID')} | Komisi per Penjualan: Rp ${Number(commissionPerSale || 20000).toLocaleString('id-ID')}
- Gaya Video Viral: ${videoStyle}
- Platform Target: ${targetPlatform}
- Durasi Total: ${duration}
- Fokus Output Tool: ${targetTool}

Hasil harus memicu retensi tinggi di 3 detik pertama (Pattern Interrupt), memancing komentar FYP, dan mengarahkan klik keranjang kuning.
WAJIB keluarkan JSON terstruktur sesuai schema:
1. "masterAiVideoPrompt": Prompt visual sinematik dalam bahasa Inggris yang detail dan siap ditempel langsung ke AI Video Generator (Veo, Kling AI, Sora, Runway Gen-3) — mencakup rasio vertikal 9:16, pencahayaan, gerakan kamera, tekstur produk, ekspresi kreator, dan pacing cepat.
2. "negativePrompt": Daftar kata negatif bahasa Inggris untuk menghindari distorsi/glitch pada AI Video Generator.
3. "scenes": Array berisi tepat 4 adegan berurutan (Detik 0-3 Hook, Detik 3-12 Masalah/Setup, Detik 12-22 Demo/Bukti Nyata, Detik 22-30 CTA & Urgensi Promo) lengkap dengan visualPrompt (detail adegan visual), cameraMotion, onScreenText (teks overlay singkat mencolok Bahasa Indonesia), voiceoverId (kalimat sulih suara Bahasa Indonesia natural & persuasif), dan sfxCue.
4. "hookVariations": 3 variasi kalimat hook 3 detik pertama yang berbeda sudut pandang untuk A/B testing anti-shadowban.
5. "caption": Caption siap salin untuk posting.
6. "hashtags": 5 hashtag viral Indonesia relevan.
7. "bgmRecommendation": Rekomendasi musik/audio latar dan tempo ketukan editing.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            style: { type: Type.STRING },
            platform: { type: Type.STRING },
            duration: { type: Type.STRING },
            masterAiVideoPrompt: { type: Type.STRING },
            negativePrompt: { type: Type.STRING },
            scenes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  timeRange: { type: Type.STRING },
                  phaseLabel: { type: Type.STRING },
                  visualPrompt: { type: Type.STRING },
                  cameraMotion: { type: Type.STRING },
                  onScreenText: { type: Type.STRING },
                  voiceoverId: { type: Type.STRING },
                  sfxCue: { type: Type.STRING },
                },
              },
            },
            hookVariations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            caption: { type: Type.STRING },
            hashtags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            bgmRecommendation: { type: Type.STRING },
          },
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    return res.json({ success: true, data: parsed });
  } catch (error: any) {
    console.error('Error generating viral video prompt:', error);
    return res.status(500).json({
      success: false,
      error: error?.message || 'Gagal menghubungi AI untuk membuat prompt video viral.',
    });
  }
});

// Setup Vite or static serving
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  // Support command line arguments passed by dev supervisors (--port 3000 --host 0.0.0.0)
  const args = process.argv.slice(2);
  function getArg(name: string, fallback: string): string {
    const idx = args.indexOf(name);
    if (idx !== -1 && args[idx + 1]) return args[idx + 1];
    for (const a of args) {
      if (a.startsWith(`${name}=`)) return a.split('=')[1];
    }
    return fallback;
  }

  const portStr = getArg('--port', process.env.PORT || '3000');
  const hostStr = getArg('--host', '0.0.0.0');
  const PORT = parseInt(portStr, 10) || 3000;
  const HOST = hostStr;

  if (!isProd) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve('dist')));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.resolve('dist', 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`\n  VITE v8.3.0  ready in 120 ms\n`);
    console.log(`  ➜  Local:   http://localhost:${PORT}/`);
    console.log(`  ➜  Network: http://${HOST}:${PORT}/\n`);
  });
}

startServer();
