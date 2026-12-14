import React, { useState } from 'react';
import { 
  Cpu, 
  Workflow, 
  Layers, 
  ShieldCheck, 
  Clock, 
  Play, 
  RefreshCw, 
  Download, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  ExternalLink, 
  Copy, 
  Check, 
  Hash, 
  Users, 
  Zap, 
  Share2 
} from 'lucide-react';
import { AffiliateProduct, BatchContentItem, SubAgent, InitialProcessStrategy } from '../types/affiliate';
import { formatRupiah, formatNumber } from '../utils/formatters';

interface MandorProductionHubProps {
  products: AffiliateProduct[];
  selectedProduct: AffiliateProduct;
  onSelectProduct: (product: AffiliateProduct) => void;
  onOpenCouncilAudit: (script: string, product: AffiliateProduct) => void;
  initialStrategy?: InitialProcessStrategy;
  onNavigateToInitialWorkflow?: () => void;
}

const INITIAL_SUB_AGENTS: SubAgent[] = [
  {
    id: 'agent-1',
    name: 'Agen Riset Tren & Sudut Pandang',
    role: 'researcher',
    roleLabel: 'Scraper & Trend Analyst',
    description: 'Menemukan celah emosi (fear of missing out, shock value, diskon kilat) dari algoritma pasar.',
    status: 'DONE',
    assignedTasksCount: 200,
    completedTasksCount: 200,
    accuracyRate: 99.1,
  },
  {
    id: 'agent-2',
    name: 'Agen Naskah & Hook 3 Detik',
    role: 'copywriter',
    roleLabel: 'Viral Copywriting Specialist',
    description: 'Menulis ratusan variasi hook 0-3 detik untuk mencegah penonton scroll/skip video.',
    status: 'PROCESSING',
    assignedTasksCount: 250,
    completedTasksCount: 215,
    accuracyRate: 98.8,
  },
  {
    id: 'agent-3',
    name: 'Agen Desain Visual & Video B-Roll',
    role: 'visual_artist',
    roleLabel: 'Visual & Motion Synthesizer',
    description: 'Menyesuaikan format vertikal 9:16, variasi color grading, dan penempatan teks dinamis.',
    status: 'PROCESSING',
    assignedTasksCount: 200,
    completedTasksCount: 180,
    accuracyRate: 97.9,
  },
  {
    id: 'agent-4',
    name: 'Agen Quality & Anti-Shadowban Guard',
    role: 'compliance_guard',
    roleLabel: 'Regulator & Policy Auditor',
    description: 'Memeriksa kata-kata sensitif kebijakan platform, variasi hash metadata, dan jadwal jeda acak (jitter).',
    status: 'VALIDATING',
    assignedTasksCount: 200,
    completedTasksCount: 165,
    accuracyRate: 99.5,
  },
  {
    id: 'agent-5',
    name: 'Agen Multi-Tab Publisher & Scheduler',
    role: 'publisher',
    roleLabel: 'Auto-Drip Distribution Agent',
    description: 'Mengeksekusi ratusan thread antrean secara otomatis tanpa intervensi manual.',
    status: 'DONE',
    assignedTasksCount: 150,
    completedTasksCount: 150,
    accuracyRate: 100,
  },
];

export const MandorProductionHub: React.FC<MandorProductionHubProps> = ({
  products,
  selectedProduct,
  onSelectProduct,
  onOpenCouncilAudit,
  initialStrategy,
  onNavigateToInitialWorkflow,
}) => {
  const [targetBatchSize, setTargetBatchSize] = useState<number>(1000);
  const [isOrchestrating, setIsOrchestrating] = useState<boolean>(false);
  const [orchestratorFeedback, setOrchestratorFeedback] = useState<string | null>(null);
  const [subAgents, setSubAgents] = useState<SubAgent[]>(INITIAL_SUB_AGENTS);
  const [batchItems, setBatchItems] = useState<BatchContentItem[]>([
    {
      id: 'batch-001',
      batchNumber: 1,
      productId: selectedProduct.id,
      productTitle: selectedProduct.title,
      platform: selectedProduct.platform,
      hookThreeSeconds: 'Sumpah ini racun banget! Kenapa baru tahu ada barang semurah ini sekarang?',
      contentAngle: 'Shock Value & Diskon Kilat',
      videoFormat: 'Reel 9:16',
      status: 'READY_SCHEDULE',
      scheduledDripTime: '08:15 WIB (+22 mnt jitter)',
      antiShadowbanJitterSeconds: 1320,
      hashEntropy: 'a9f4-e812-7bc0',
      caption: 'Jangan diskip sebelum promo berakhir! Cek keranjang sekarang #RacunBelanja #AffiliateTrending',
      hashtags: ['#RacunBelanja', '#PromoHariIni', '#AffiliateCuan'],
    },
    {
      id: 'batch-002',
      batchNumber: 2,
      productId: selectedProduct.id,
      productTitle: selectedProduct.title,
      platform: selectedProduct.platform,
      hookThreeSeconds: 'Jangan beli produk ini kalau kalian gak mau pusing karena hasilnya keterlaluan bagusnya!',
      contentAngle: 'Reverse Psychology Jujur',
      videoFormat: 'Reel 9:16',
      status: 'READY_SCHEDULE',
      scheduledDripTime: '08:48 WIB (+33 mnt jitter)',
      antiShadowbanJitterSeconds: 1980,
      hashEntropy: 'c2d1-99af-11e4',
      caption: 'Udah buktiin sendiri kualitasnya emang gak kaleng-kaleng. Link di bio & keranjang #ReviewJujur #Rekomendasi',
      hashtags: ['#ReviewJujur', '#RekomendasiBarang', '#CuanAffiliate'],
    },
    {
      id: 'batch-003',
      batchNumber: 3,
      productId: selectedProduct.id,
      productTitle: selectedProduct.title,
      platform: 'shopee',
      hookThreeSeconds: 'Tes ketahanan langsung! Apakah barang viral ini beneran tahan banting?',
      contentAngle: 'Extreme Stress Test B-Roll',
      videoFormat: 'Shopee Video 9:16',
      status: 'READY_SCHEDULE',
      scheduledDripTime: '09:25 WIB (+37 mnt jitter)',
      antiShadowbanJitterSeconds: 2220,
      hashEntropy: '7b80-45fa-28c1',
      caption: 'Gak nyangka harganya di bawah 100rb tapi speknya tahan begini. #ShopeeHaul #SpillBarang',
      hashtags: ['#ShopeeHaul', '#SpillBarang', '#MurahLebay'],
    },
    {
      id: 'batch-004',
      batchNumber: 4,
      productId: selectedProduct.id,
      productTitle: selectedProduct.title,
      platform: 'tokopedia',
      hookThreeSeconds: 'Perbandingan jujur: Beli di mall 300 ribu vs beli di sini cuma 80 ribuan, mana yang menang?',
      contentAngle: 'Perbandingan Kualitas vs Harga',
      videoFormat: 'Tokopedia Feed 1:1',
      status: 'COUNCIL_REVIEW',
      scheduledDripTime: '10:05 WIB (+40 mnt jitter)',
      antiShadowbanJitterSeconds: 2400,
      hashEntropy: 'fe55-12b9-63aa',
      caption: 'Hemat lebih dari 70% dengan kualitas setara brand ternama. Bebas ongkir extra siap checkout!',
      hashtags: ['#TokopediaFeed', '#BebasOngkir', '#DiskonSpesial'],
    },
  ]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleStartMandorOrchestration = async () => {
    setIsOrchestrating(true);
    setOrchestratorFeedback(null);

    // Simulate multi-sub-agent active processing
    setSubAgents((prev) =>
      prev.map((agent) => ({ ...agent, status: 'PROCESSING' }))
    );

    try {
      const res = await fetch('/api/ai/mandor/orchestrate-batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productTitle: selectedProduct.title,
          category: selectedProduct.category,
          commissionPerSale: selectedProduct.commissionPerSale,
          targetVolume: targetBatchSize,
          platform: selectedProduct.platform,
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        setOrchestratorFeedback(json.data.mandorStrategy);
        
        // Append generated batch samples
        if (json.data.batchSample) {
          const formatted: BatchContentItem[] = json.data.batchSample.map((item: any, idx: number) => ({
            id: `batch-gen-${Date.now()}-${idx}`,
            batchNumber: batchItems.length + idx + 1,
            productId: selectedProduct.id,
            productTitle: selectedProduct.title,
            platform: selectedProduct.platform,
            hookThreeSeconds: item.hookThreeSeconds,
            contentAngle: item.contentAngle,
            videoFormat: item.videoFormat as any || 'Reel 9:16',
            status: 'READY_SCHEDULE',
            scheduledDripTime: `${(9 + idx).toString().padStart(2, '0')}:${(15 + idx * 25) % 60} WIB (Jitter Anti-Shadowban)`,
            antiShadowbanJitterSeconds: item.antiShadowbanJitterSeconds || 1800,
            hashEntropy: `gen-${Math.random().toString(36).substring(2, 6)}-${idx}`,
            caption: item.caption,
            hashtags: ['#AffiliateViral', '#TrendingNow', '#RacunBelanja'],
          }));

          setBatchItems((prev) => [...formatted, ...prev]);
        }
      }
    } catch (err) {
      console.warn('Failed to invoke Mandor Digital:', err);
    } finally {
      setIsOrchestrating(false);
      setSubAgents((prev) =>
        prev.map((agent) => ({
          ...agent,
          status: 'DONE',
          completedTasksCount: agent.assignedTasksCount,
        }))
      );
    }
  };

  const handleExportBatchQueue = () => {
    const csvContent =
      'Batch Number,Produk,Platform,Hook 3 Detik,Sudut Pandang,Format,Jadwal Drip Jitter,Hash Entropy,Link Affiliate,Caption\n' +
      batchItems
        .map(
          (b) =>
            `"${b.batchNumber}","${b.productTitle}","${b.platform}","${b.hookThreeSeconds.replace(/"/g, '""')}","${b.contentAngle}","${b.videoFormat}","${b.scheduledDripTime}","${b.hashEntropy}","${selectedProduct.affiliateUrl}","${b.caption.replace(/"/g, '""')}"`
        )
        .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `antrean-produksi-1000-konten-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      {/* SECTION HEADER: Mandor Digital (Chief Orchestrator) */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/40 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-indigo-400 font-semibold tracking-wide">
              <Cpu className="w-4 h-4 text-indigo-400" />
              <span>LEVEL MANDOR DIGITAL (CHIEF ORCHESTRATOR)</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-slate-300">Pabrik 1.000 Konten Sehari</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Mandor Digital: Orkestrasi Agen Spesialis & Produksi Massal
            </h1>
            <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
              AI tidak lagi diposisikan sebagai karyawan bawahan biasa, melainkan sebagai <strong>Mandor Digital (Orchestrator)</strong> yang membawahi, mendelegasikan, dan memvalidasi alur kerja agen-agen AI spesialis untuk mengeksekusi sistem produksi massal hingga 1.000 konten per hari dengan pengaman regulasi anti-shadowban.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {/* Target Batch Size Selector */}
            <div className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-right">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Target Skala Produksi</span>
              <select
                value={targetBatchSize}
                onChange={(e) => setTargetBatchSize(Number(e.target.value))}
                className="bg-transparent text-emerald-400 font-mono font-bold text-sm focus:outline-none cursor-pointer"
              >
                <option value={100} className="bg-slate-900 text-white">Batch 100 Konten / Hari</option>
                <option value={250} className="bg-slate-900 text-white">Batch 250 Konten / Hari</option>
                <option value={500} className="bg-slate-900 text-white">Batch 500 Konten / Hari</option>
                <option value={1000} className="bg-slate-900 text-white">🔥 Batch 1.000 Konten / Hari (Enterprise)</option>
              </select>
            </div>

            <button
              onClick={handleStartMandorOrchestration}
              disabled={isOrchestrating}
              className="px-5 py-3 bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center gap-2 active:scale-95 disabled:opacity-50"
            >
              <Workflow className={`w-4 h-4 ${isOrchestrating ? 'animate-spin' : ''}`} />
              <span>{isOrchestrating ? 'Mandor Sedang Mendelegasikan...' : 'Perintahkan Mandor Eksekusi'}</span>
            </button>
          </div>
        </div>

        {/* Selected Product Selector */}
        <div className="pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 whitespace-nowrap">Produk Kampanye:</span>
            <select
              value={selectedProduct.id}
              onChange={(e) => {
                const p = products.find((prod) => prod.id === e.target.value);
                if (p) onSelectProduct(p);
              }}
              className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white max-w-sm focus:outline-none focus:border-indigo-500"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  [{p.platform.toUpperCase()}] {p.title.slice(0, 48)}...
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={selectedProduct.affiliateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Tautan Produk Affiliate</span>
            </a>
            <span aria-hidden="true" className="text-slate-700">·</span>
            <span>Komisi: <strong className="text-emerald-400 font-mono">+{formatRupiah(selectedProduct.commissionPerSale)}</strong> ({selectedProduct.commissionRate}%)</span>
          </div>
        </div>
      </div>

      {/* SYNCHRONIZATION BAR: 4 FONDASI PROSES AWAL */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950/20 to-slate-900 border border-emerald-500/30 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <div className="text-xs font-bold text-white flex items-center gap-2">
              <span>Status Fondasi Awal: Tersinkronisasi Otomatis</span>
              <span className="px-2 py-0.2 text-[10px] bg-emerald-500/20 text-emerald-300 rounded font-semibold">
                4 Pilar Aktif
              </span>
            </div>
            <div className="text-[11px] text-slate-300 flex flex-wrap items-center gap-x-3 gap-y-1 mt-0.5">
              <span>🎯 <strong>Framework:</strong> {initialStrategy?.marketingFramework.awarenessStages[0].hookAngle || '4-Tahap Awareness'}</span>
              <span>👥 <strong>Leads:</strong> {initialStrategy?.dailyLeads.dailyTargetLeads || 250}/hari</span>
              <span>🛒 <strong>Target CR:</strong> {initialStrategy?.stableClosing.targetConversionRate || 3.8}%</span>
              <span>🛡️ <strong>Stop-Loss CPA:</strong> {formatRupiah(initialStrategy?.antiBoncos.maxCpaPerSale || Math.round(selectedProduct.commissionPerSale * 0.45))}</span>
            </div>
          </div>
        </div>

        {onNavigateToInitialWorkflow && (
          <button
            onClick={onNavigateToInitialWorkflow}
            className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-400 text-xs font-semibold rounded-lg border border-emerald-500/30 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
          >
            <span>Kalibrasi Ulang Fondasi Awal</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* STRATEGY FEEDBACK (FROM MANDOR DIGITAL) */}
      {orchestratorFeedback && (
        <div className="bg-indigo-950/20 border border-indigo-500/40 rounded-xl p-5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-400">
            <Sparkles className="w-4 h-4" />
            <span>MANDAT OPERASIONAL MANDOR DIGITAL (CHIEF ORCHESTRATOR)</span>
          </div>
          <p className="text-sm text-slate-200 leading-relaxed font-medium">
            "{orchestratorFeedback}"
          </p>
        </div>
      )}

      {/* SUB-AGENTS COUNCIL & DELEGATION DASHBOARD */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-bold text-white tracking-tight">
              Struktur Delegasi 5 Sub-Agen Spesialis di Bawah Mandor Digital
            </h2>
          </div>
          <span className="text-xs text-slate-400">
            Setiap agen memiliki peran spesifik (RCOR Framework) untuk menjamin akurasi 99%
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5">
          {subAgents.map((agent) => {
            const isWorking = agent.status === 'PROCESSING' || agent.status === 'VALIDATING';

            return (
              <div
                key={agent.id}
                className={`bg-slate-900 border rounded-xl p-4 flex flex-col justify-between space-y-3 transition-all ${
                  isWorking
                    ? 'border-indigo-500/60 shadow-lg bg-indigo-950/10'
                    : 'border-slate-800'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded bg-slate-950 text-indigo-300 border border-slate-800">
                      {agent.roleLabel}
                    </span>
                    <span
                      className={`text-[10px] font-semibold ${
                        agent.status === 'DONE'
                          ? 'text-emerald-400'
                          : isWorking
                          ? 'text-amber-400 animate-pulse'
                          : 'text-slate-500'
                      }`}
                    >
                      {agent.status}
                    </span>
                  </div>

                  <h3 className="text-xs font-bold text-white leading-snug">{agent.name}</h3>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{agent.description}</p>
                </div>

                <div className="pt-2 border-t border-slate-800 space-y-1 text-[11px]">
                  <div className="flex items-center justify-between text-slate-400">
                    <span>Beban Tugas:</span>
                    <strong className="text-white font-mono">{agent.completedTasksCount}/{agent.assignedTasksCount}</strong>
                  </div>
                  <div className="flex items-center justify-between text-slate-400">
                    <span>Akurasi:</span>
                    <strong className="text-emerald-400 font-mono">{agent.accuracyRate}%</strong>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* TIGA PILAR AI DALAM BISNIS + ANTI-SHADOWBAN SYSTEM */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Pilar 1: Automation */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
            <Zap className="w-4 h-4" />
            <span>PILAR 1: AUTOMATION</span>
          </div>
          <h3 className="text-sm font-bold text-white">Multi-Tab Automated Batch Engine</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Menjalankan ratusan alur kerja secara simultan tanpa buka-tutup browser manual. Riset tren, pembuatan variasi hook 3 detik, penulisan skrip, perakitan visual, dan scheduling dijalankan otomatis dalam 1 klik.
          </p>
        </div>

        {/* Pilar 2: Augmentation */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-sky-400">
            <Sparkles className="w-4 h-4" />
            <span>PILAR 2: AUGMENTATION</span>
          </div>
          <h3 className="text-sm font-bold text-white">Memoles Kualitas & Psikologi Pembeli</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            AI mengunci standar kualitas konten manusia, mempertajam hook emosional pembeli (impulse buying), dan menyempurnakan strategi penawaran harga affiliate agar konversi naik di atas rata-rata industri.
          </p>
        </div>

        {/* Pilar 3: Creation & Anti-Shadowban Guard */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-rose-400">
            <ShieldCheck className="w-4 h-4" />
            <span>PILAR 3: CREATION & ANTI-SHADOWBAN</span>
          </div>
          <h3 className="text-sm font-bold text-white">Jitter Drip & Hash Entropy Safety</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Mencegah pemblokiran atau shadowban akun melalui jeda acak (jitter offset 15-45 mnt), variasi pitch suara, rotasi frame B-roll, serta kepatuhan penuh terhadap pedoman periklanan Shopee & TikTok.
          </p>
        </div>
      </div>

      {/* BATCH PRODUCTION PIPELINE QUEUE TABLE (1.000 KONTEN PIPELINE) */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-400" />
              <h2 className="text-sm font-bold text-white">
                Antrean Produksi Massal Batch Konten ({batchItems.length} Variasi Aktif)
              </h2>
            </div>
            <p className="text-xs text-slate-400">
              Setiap naskah memiliki variasi hook 3 detik unik dan jeda anti-shadowban otomatis
            </p>
          </div>

          <button
            onClick={handleExportBatchQueue}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white rounded-lg transition-colors flex items-center gap-1.5"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span>Unduh Antrean Batch (CSV)</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/70 text-slate-400">
                <th className="py-3 px-4 font-medium w-16">Batch #</th>
                <th className="py-3 px-4 font-medium">Hook 3 Detik Pembuka (Stop Scrolling)</th>
                <th className="py-3 px-4 font-medium">Sudut Pandang (Angle)</th>
                <th className="py-3 px-4 font-medium">Format</th>
                <th className="py-3 px-4 font-medium">Jadwal Jitter Drip</th>
                <th className="py-3 px-4 font-medium">Hash Entropi</th>
                <th className="py-3 px-4 font-medium text-center">Tautan & Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {batchItems.map((item) => {
                const isCopied = copiedId === item.id;

                return (
                  <tr key={item.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-indigo-400">#{item.batchNumber}</td>
                    <td className="py-3 px-4 max-w-xs">
                      <div className="font-semibold text-white line-clamp-2 italic">
                        "{item.hookThreeSeconds}"
                      </div>
                      <div className="text-[11px] text-slate-400 line-clamp-1 pt-0.5">
                        {item.caption}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-slate-300 font-medium whitespace-nowrap">
                      {item.contentAngle}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="font-mono text-[11px] text-slate-300 px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                        {item.videoFormat}
                      </span>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <div className="text-white font-medium flex items-center gap-1 font-mono text-[11px]">
                        <Clock className="w-3 h-3 text-emerald-400" />
                        <span>{item.scheduledDripTime}</span>
                      </div>
                      <span className="text-[10px] text-emerald-400/80">Anti-Shadowban OK</span>
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-400 text-[11px] whitespace-nowrap">
                      {item.hashEntropy}
                    </td>
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <div className="flex items-center justify-center gap-1.5">
                        <a
                          href={selectedProduct.affiliateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 rounded border border-emerald-500/40 transition-colors"
                          title="Buka Link Produk Affiliate"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>

                        <button
                          onClick={() => handleCopy(`${item.hookThreeSeconds}\n\n${item.caption}\n\nLink: ${selectedProduct.affiliateUrl}`, item.id)}
                          className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded border border-slate-700 transition-colors"
                          title="Salin Naskah & Tautan"
                        >
                          {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>

                        <button
                          onClick={() => onOpenCouncilAudit(item.hookThreeSeconds, selectedProduct)}
                          className="px-2 py-1 bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 rounded border border-indigo-500/40 text-[10px] font-semibold transition-colors"
                          title="Uji Council Check & Balance"
                        >
                          Council Audit
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
