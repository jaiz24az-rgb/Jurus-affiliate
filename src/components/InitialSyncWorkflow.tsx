import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  TrendingUp,
  Users,
  ShoppingBag,
  ShieldAlert,
  Sparkles,
  Calculator,
  ArrowRight,
  Flame,
  Clock,
  MessageSquare,
  Copy,
  Check,
  Send,
  Zap,
  HelpCircle,
  Percent,
  Coins,
  ChevronRight,
  RefreshCw,
  Eye,
  Sliders,
} from 'lucide-react';
import { AffiliateProduct, InitialProcessStrategy } from '../types/affiliate';
import { getInitialStrategyPreset } from '../data/initialProcessPresets';
import { formatIDR } from '../utils/formatters';

interface InitialSyncWorkflowProps {
  products: AffiliateProduct[];
  selectedProduct: AffiliateProduct;
  onSelectProduct: (product: AffiliateProduct) => void;
  onNavigateToMandor: (strategy: InitialProcessStrategy) => void;
  onNavigateToCouncil: (scriptText: string, product: AffiliateProduct) => void;
  onNavigateToDashboard: () => void;
}

export const InitialSyncWorkflow: React.FC<InitialSyncWorkflowProps> = ({
  products,
  selectedProduct,
  onSelectProduct,
  onNavigateToMandor,
  onNavigateToCouncil,
  onNavigateToDashboard,
}) => {
  const [activePillar, setActivePillar] = useState<number>(1);
  const [strategy, setStrategy] = useState<InitialProcessStrategy>(() =>
    getInitialStrategyPreset(selectedProduct)
  );
  const [isLoadingAi, setIsLoadingAi] = useState<boolean>(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showScreenshotRef, setShowScreenshotRef] = useState<boolean>(false);
  const [syncedAlert, setSyncedAlert] = useState<string | null>(null);

  // Anti-Boncos interactive calculator state
  const [calcPrice, setCalcPrice] = useState<number>(selectedProduct.price);
  const [calcCommRate, setCalcCommRate] = useState<number>(selectedProduct.commissionRate);
  const [calcConversionRate, setCalcConversionRate] = useState<number>(3.5);
  const [calcDailyTargetSales, setCalcDailyTargetSales] = useState<number>(20);

  // Recalculate on product change
  useEffect(() => {
    setStrategy(getInitialStrategyPreset(selectedProduct));
    setCalcPrice(selectedProduct.price);
    setCalcCommRate(selectedProduct.commissionRate);
  }, [selectedProduct]);

  // Derived Anti-Boncos metrics
  const commissionPerSale = Math.round((calcPrice * calcCommRate) / 100);
  const maxSafeCpa = Math.round(commissionPerSale * 0.45); // Max 45% of commission for ads
  const breakevenRoas = Number((calcPrice / commissionPerSale).toFixed(1));
  const maxSafeCpc = Math.round((maxSafeCpa * calcConversionRate) / 100);
  const projectedDailyGrossCommission = commissionPerSale * calcDailyTargetSales;
  const recommendedDailyAdBudget = maxSafeCpa * calcDailyTargetSales;
  const projectedNetDailyProfit = projectedDailyGrossCommission - recommendedDailyAdBudget;
  const projectedMonthlyNetProfit = projectedNetDailyProfit * 30;

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleGenerateAiStrategy = async () => {
    setIsLoadingAi(true);
    try {
      const res = await fetch('/api/ai/initial-strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productTitle: selectedProduct.title,
          category: selectedProduct.category,
          price: selectedProduct.price,
          commissionPerSale: selectedProduct.commissionPerSale,
          commissionRate: selectedProduct.commissionRate,
          platform: selectedProduct.platform,
        }),
      });
      const data = await res.json();
      if (data.data) {
        setStrategy({
          productId: selectedProduct.id,
          productTitle: selectedProduct.title,
          isCalibrated: true,
          lastUpdated: 'Baru saja dianalisis oleh Gemini AI',
          marketingFramework: data.data.marketingFramework || strategy.marketingFramework,
          dailyLeads: data.data.dailyLeads || strategy.dailyLeads,
          stableClosing: data.data.stableClosing || strategy.stableClosing,
          antiBoncos: data.data.antiBoncos || strategy.antiBoncos,
        });
        setSyncedAlert('✨ Strategi 4 Fondasi berhasil dikalibrasi oleh AI & tersinkronisasi!');
        setTimeout(() => setSyncedAlert(null), 4000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoadingAi(false);
    }
  };

  const handleSyncToMandor = () => {
    setSyncedAlert('🚀 4 Pilar Fondasi berhasil disinkronkan ke Level Mandor Digital!');
    setTimeout(() => {
      onNavigateToMandor(strategy);
    }, 400);
  };

  return (
    <div className="space-y-6">
      {/* Toast Sync Alert */}
      {syncedAlert && (
        <div className="fixed top-20 right-6 z-50 bg-emerald-500 text-slate-950 font-bold px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 border border-emerald-300 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-slate-950" />
          <span>{syncedAlert}</span>
        </div>
      )}

      {/* Hero Header & Screenshot Checklist Anchor */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 border border-emerald-500/30 rounded-2xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Proses Awal & Kalibrasi Strategi Affiliate</span>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
              4 Fondasi Proses Awal Menuju Cuan Maksimal
            </h1>

            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              Sebelum memproduksi 1.000 konten atau menyalakan iklan, affiliator wajib menyelaraskan 4 pilar operasional agar setiap video dan rupiah yang dikeluarkan langsung terkonversi menjadi komisi bersih tanpa boncos.
            </p>

            {/* Checklist items representing the exact 4 points requested from user's image */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div
                onClick={() => setActivePillar(1)}
                className={`p-2.5 rounded-xl border cursor-pointer transition-all flex items-center gap-2.5 ${
                  activePillar === 1
                    ? 'bg-emerald-500/15 border-emerald-400 text-white shadow-sm'
                    : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:border-slate-600'
                }`}
              >
                <div className="w-5 h-5 rounded-md bg-emerald-500 flex items-center justify-center shrink-0 text-slate-950 font-black text-xs">
                  ✓
                </div>
                <span className="text-xs font-semibold">1. Insight & Framework Digital Marketing</span>
              </div>

              <div
                onClick={() => setActivePillar(2)}
                className={`p-2.5 rounded-xl border cursor-pointer transition-all flex items-center gap-2.5 ${
                  activePillar === 2
                    ? 'bg-emerald-500/15 border-emerald-400 text-white shadow-sm'
                    : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:border-slate-600'
                }`}
              >
                <div className="w-5 h-5 rounded-md bg-emerald-500 flex items-center justify-center shrink-0 text-slate-950 font-black text-xs">
                  ✓
                </div>
                <span className="text-xs font-semibold">2. Strategi Mendatangkan Leads Setiap Hari</span>
              </div>

              <div
                onClick={() => setActivePillar(3)}
                className={`p-2.5 rounded-xl border cursor-pointer transition-all flex items-center gap-2.5 ${
                  activePillar === 3
                    ? 'bg-emerald-500/15 border-emerald-400 text-white shadow-sm'
                    : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:border-slate-600'
                }`}
              >
                <div className="w-5 h-5 rounded-md bg-emerald-500 flex items-center justify-center shrink-0 text-slate-950 font-black text-xs">
                  ✓
                </div>
                <span className="text-xs font-semibold">3. Cara Meningkatkan Closing Lebih Stabil</span>
              </div>

              <div
                onClick={() => setActivePillar(4)}
                className={`p-2.5 rounded-xl border cursor-pointer transition-all flex items-center gap-2.5 ${
                  activePillar === 4
                    ? 'bg-emerald-500/15 border-emerald-400 text-white shadow-sm'
                    : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:border-slate-600'
                }`}
              >
                <div className="w-5 h-5 rounded-md bg-emerald-500 flex items-center justify-center shrink-0 text-slate-950 font-black text-xs">
                  ✓
                </div>
                <span className="text-xs font-semibold">4. Edukasi Kontrol Biaya Iklan Agar Tidak Boncos</span>
              </div>
            </div>
          </div>

          {/* Quick Action & Reference Card */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <button
              onClick={handleGenerateAiStrategy}
              disabled={isLoadingAi}
              className="px-4 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs md:text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoadingAi ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Menganalisis 4 Pilar AI...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Kalibrasi Ulang via AI Gemini</span>
                </>
              )}
            </button>

            <button
              onClick={handleSyncToMandor}
              className="px-4 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs md:text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Sinkronkan ke Mandor Digital</span>
            </button>

            <button
              onClick={() => setShowScreenshotRef(!showScreenshotRef)}
              className="px-3 py-2 bg-slate-800/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 border border-slate-700"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{showScreenshotRef ? 'Sembunyikan Referensi Dokumen' : 'Lihat Gambar Panduan Sumber'}</span>
            </button>
          </div>
        </div>

        {/* Embedded Reference Preview if toggled */}
        {showScreenshotRef && (
          <div className="mt-6 pt-6 border-t border-slate-800/80 bg-slate-950/60 p-4 rounded-xl flex flex-col md:flex-row items-center gap-4">
            <div className="shrink-0 border border-slate-700 rounded-lg overflow-hidden max-w-[260px]">
              <img
                src="/assets/aistudio/Screenshot_20261111-140902_a79f98f0.png"
                alt="4 Pilar Fondasi Digital Marketing & Anti Boncos"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="text-xs text-slate-300 space-y-1">
              <div className="font-semibold text-emerald-400">Dokumen Acuan Terverifikasi:</div>
              <p>
                Sistem mengintegrasikan 4 parameter di atas ke dalam seluruh alur otomatisasi: riset angle, pancingan interaksi harian, formulasi objection-killer, dan batasan batas rugi iklan (stop-loss CPA).
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Product Selector Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center overflow-hidden shrink-0">
            <img src={selectedProduct.imageUrl} alt="" className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">Produk Sedang Dikalibrasi:</div>
            <div className="text-sm font-bold text-white flex items-center gap-2">
              <span>{selectedProduct.title}</span>
              <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Komisi {selectedProduct.commissionRate}% ({formatIDR(selectedProduct.commissionPerSale)})
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 whitespace-nowrap">Ganti Produk:</span>
          <select
            value={selectedProduct.id}
            onChange={(e) => {
              const p = products.find((prod) => prod.id === e.target.value);
              if (p) onSelectProduct(p);
            }}
            aria-label="Pilih Produk untuk Dikalibrasi"
            className="bg-slate-950 border border-slate-700 text-xs text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-emerald-500"
          >
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title.slice(0, 38)}... (Rp {p.commissionPerSale.toLocaleString('id-ID')})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tab Navigation for the 4 Pillars */}
      <div className="flex border-b border-slate-800 space-x-2 md:space-x-4 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setActivePillar(1)}
          className={`flex items-center gap-2 px-4 py-3 text-xs md:text-sm font-semibold whitespace-nowrap transition-all border-b-2 ${
            activePillar === 1
              ? 'border-emerald-400 text-emerald-400 bg-emerald-500/5'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>Pilar 1: Insight & Framework</span>
        </button>

        <button
          onClick={() => setActivePillar(2)}
          className={`flex items-center gap-2 px-4 py-3 text-xs md:text-sm font-semibold whitespace-nowrap transition-all border-b-2 ${
            activePillar === 2
              ? 'border-emerald-400 text-emerald-400 bg-emerald-500/5'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Pilar 2: Leads Setiap Hari</span>
        </button>

        <button
          onClick={() => setActivePillar(3)}
          className={`flex items-center gap-2 px-4 py-3 text-xs md:text-sm font-semibold whitespace-nowrap transition-all border-b-2 ${
            activePillar === 3
              ? 'border-emerald-400 text-emerald-400 bg-emerald-500/5'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Pilar 3: Closing Stabil</span>
        </button>

        <button
          onClick={() => setActivePillar(4)}
          className={`flex items-center gap-2 px-4 py-3 text-xs md:text-sm font-semibold whitespace-nowrap transition-all border-b-2 ${
            activePillar === 4
              ? 'border-amber-400 text-amber-400 bg-amber-500/5'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShieldAlert className="w-4 h-4 text-amber-400" />
          <span>Pilar 4: Anti-Boncos Ads Engine</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* PILAR 1: INSIGHT & FRAMEWORK DIGITAL MARKETING */}
      {/* ========================================================================= */}
      {activePillar === 1 && (
        <div className="space-y-6 animate-fadeIn">
          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">
                Target Persona
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {strategy.marketingFramework.targetPersona}
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">
                Core Angle Utama
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-medium">
                "{strategy.marketingFramework.coreAngle}"
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">
                Value Proposition
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {strategy.marketingFramework.valueProposition}
              </p>
            </div>
          </div>

          {/* Customer Awareness Ladder (Tangga Kesadaran Konsumen) */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  <span>Tangga Kesadaran Audiens (Customer Awareness Ladder)</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Konten viral tidak memukul rata semua penonton; setiap tahap memerlukan hook 3 detik yang berbeda.
                </p>
              </div>
              <span className="text-xs px-2.5 py-1 bg-emerald-500/10 text-emerald-400 rounded-md border border-emerald-500/20 font-medium">
                4 Tahap Psikologis
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {strategy.marketingFramework.awarenessStages.map((stage, idx) => (
                <div
                  key={idx}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-4 hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      Tahap {idx + 1}: {stage.stage}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">
                      Sudut: {stage.hookAngle}
                    </span>
                  </div>

                  <div className="text-xs text-slate-300 mb-2">
                    <span className="text-slate-500">Kondisi Pikiran Penonton: </span>
                    {stage.audienceState}
                  </div>

                  <div className="bg-slate-900 p-3 rounded-lg border border-slate-800/80">
                    <div className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider mb-1 flex items-center justify-between">
                      <span>Contoh Hook Video 0-3 Detik:</span>
                      <button
                        onClick={() => handleCopy(stage.contentExample, `stage-${idx}`)}
                        className="text-slate-400 hover:text-white flex items-center gap-1 normal-case"
                      >
                        {copiedKey === `stage-${idx}` ? (
                          <Check className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span>Salin</span>
                      </button>
                    </div>
                    <p className="text-xs text-slate-200 font-mono italic">
                      {stage.contentExample}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Platform Channel Allocation */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h3 className="text-base font-bold text-white mb-2">
              Alokasi Saluran Distribusi Digital Marketing
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Kombinasi optimal penyiaran konten affiliate untuk meraih jangkauan organik tertinggi.
            </p>

            <div className="space-y-3">
              {strategy.marketingFramework.channelAllocation.map((ch, idx) => (
                <div key={idx} className="bg-slate-950 border border-slate-800/80 rounded-xl p-3.5">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-white">{ch.platform}</span>
                    <span className="font-bold text-emerald-400">{ch.percent}% Alokasi</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mb-2">
                    <div
                      className="bg-emerald-500 h-full rounded-full transition-all"
                      style={{ width: `${ch.percent}%` }}
                    />
                  </div>
                  <div className="text-[11px] text-slate-400">
                    <span className="text-slate-500">Format Direkomendasikan: </span>
                    {ch.format}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* PILAR 2: STRATEGI MENDATANGKAN LEADS SETIAP HARI */}
      {/* ========================================================================= */}
      {activePillar === 2 && (
        <div className="space-y-6 animate-fadeIn">
          {/* Target Leads & 3-Tier Funnel Banner */}
          <div className="bg-gradient-to-r from-emerald-950/30 to-slate-900 border border-emerald-500/20 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="text-xs text-emerald-400 font-semibold uppercase tracking-wider mb-1">
                Target Mesin Traffic Harian
              </div>
              <div className="text-2xl font-bold text-white flex items-center gap-2">
                <span>{strategy.dailyLeads.dailyTargetLeads} Leads / Hari</span>
                <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-normal">
                  Konversi ~Rp 350.000 komisi bersih/hari
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Membentuk flywheel traffic organik konsisten untuk mencapai target komisi &gt;Rp 10.000.000 per bulan.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl text-center">
                <div className="text-[10px] text-slate-400 uppercase">Jalur Organik</div>
                <div className="text-sm font-bold text-emerald-400">FYP Batch</div>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl text-center">
                <div className="text-[10px] text-slate-400 uppercase">Jalur Bio</div>
                <div className="text-sm font-bold text-sky-400">Smart Showcase</div>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl text-center">
                <div className="text-[10px] text-slate-400 uppercase">Jalur Repeat</div>
                <div className="text-sm font-bold text-purple-400">Broadcast WA</div>
              </div>
            </div>
          </div>

          {/* 3-Tier Funnel Explanations */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm">
                1
              </div>
              <h4 className="text-sm font-bold text-white">Mesin FYP Organik (Top of Funnel)</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {strategy.dailyLeads.organicFypEngine}
              </p>
              <div className="text-[11px] text-emerald-400 font-medium pt-2 border-t border-slate-800">
                → Mengisi kolam penonton baru setiap menit
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold text-sm">
                2
              </div>
              <h4 className="text-sm font-bold text-white">Magnet Link Bio (Middle of Funnel)</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {strategy.dailyLeads.bioLinkMagnet}
              </p>
              <div className="text-[11px] text-sky-400 font-medium pt-2 border-t border-slate-800">
                → Menangkap pengunjung yang penasaran
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold text-sm">
                3
              </div>
              <h4 className="text-sm font-bold text-white">Saluran Broadcast (Bottom / Retention)</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {strategy.dailyLeads.broadcastBridge}
              </p>
              <div className="text-[11px] text-purple-400 font-medium pt-2 border-t border-slate-800">
                → Menghasilkan repeat purchase tanpa biaya iklan
              </div>
            </div>
          </div>

          {/* Jam Emas Posting & Pancingan Komentar Viral */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <h4 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>Jadwal Jam Emas Posting WIB (Algorithm Peak)</span>
              </h4>
              <p className="text-xs text-slate-400 mb-3">
                Waktu ketika pengguna aktif memiliki niat belanja paling tinggi.
              </p>

              <div className="space-y-2">
                {strategy.dailyLeads.goldenPostingHours.map((hour, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 flex items-center gap-2"
                  >
                    <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{hour}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <h4 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>Pancingan Komentar Viral (Engagement Triggers)</span>
              </h4>
              <p className="text-xs text-slate-400 mb-3">
                Mendorong algoritma mempromosikan video ke tab FYP lebih cepat.
              </p>

              <div className="space-y-2">
                {strategy.dailyLeads.viralCommentTriggers.map((trig, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 flex items-center justify-between gap-2"
                  >
                    <span className="italic font-mono text-[11px]">"{trig}"</span>
                    <button
                      onClick={() => handleCopy(trig, `trig-${idx}`)}
                      className="text-slate-400 hover:text-white shrink-0"
                    >
                      {copiedKey === `trig-${idx}` ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* PILAR 3: CARA MENINGKATKAN CLOSING LEBIH STABIL */}
      {/* ========================================================================= */}
      {activePillar === 3 && (
        <div className="space-y-6 animate-fadeIn">
          {/* Conversion Rate Benchmark Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="text-xs text-emerald-400 font-semibold uppercase tracking-wider mb-1">
                Tolak Ukur Konversi Stabil
              </div>
              <div className="text-2xl font-bold text-white flex items-center gap-2">
                <span>{strategy.stableClosing.targetConversionRate}% Target Checkout Rate</span>
                <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-normal">
                  Rata-rata industri affiliate hanya 1.2%
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Kenaikan conversion rate dari 1.2% ke 3.8% melipatgandakan penghasilan 3x lipat dengan jumlah penonton yang sama.
              </p>
            </div>

            <button
              onClick={() => {
                const script = `${strategy.stableClosing.keranjangKuningCta}\n\n${strategy.stableClosing.pinnedCommentMastery}`;
                onNavigateToCouncil(script, selectedProduct);
              }}
              className="px-4 py-2.5 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs rounded-xl transition-all shadow flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Zap className="w-4 h-4" />
              <span>Audit Skrip di Council 99%</span>
            </button>
          </div>

          {/* Core Closing Scripts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-emerald-400" />
                  <span>CTA Keranjang Kuning Terarah</span>
                </h4>
                <button
                  onClick={() =>
                    handleCopy(strategy.stableClosing.keranjangKuningCta, 'cta-keranjang')
                  }
                  className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
                >
                  {copiedKey === 'cta-keranjang' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>Salin Skrip</span>
                </button>
              </div>
              <p className="text-xs text-slate-400">
                Instruksi spesifik yang memandu penonton mengklaim voucher sebelum checkout agar tidak batal beli.
              </p>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-xs text-slate-200">
                "{strategy.stableClosing.keranjangKuningCta}"
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Flame className="w-4 h-4 text-amber-400" />
                  <span>Komentar Tersemat (Pinned Comment)</span>
                </h4>
                <button
                  onClick={() =>
                    handleCopy(strategy.stableClosing.pinnedCommentMastery, 'cta-pin')
                  }
                  className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
                >
                  {copiedKey === 'cta-pin' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>Salin Skrip</span>
                </button>
              </div>
              <p className="text-xs text-slate-400">
                Sematkan di baris paling atas komentar video agar langsung terbaca saat penonton membuka kolom diskusi.
              </p>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-xs text-slate-200">
                "{strategy.stableClosing.pinnedCommentMastery}"
              </div>
            </div>
          </div>

          {/* Objection Killers (Mengatasi Keraguan Pembeli) */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-emerald-400" />
              <span>Objection Killer Scripts (Mengatasi Keraguan Pembeli)</span>
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              90% pembeli menunda checkout karena 3 keraguan umum ini. Jawab di detik ke-18 video atau kolom komentar:
            </p>

            <div className="space-y-3">
              {strategy.stableClosing.objectionKillers.map((item, idx) => (
                <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                  <div className="text-xs font-bold text-amber-400 mb-1 flex items-center gap-1.5">
                    <span>❌ Keraguan Audiens:</span>
                    <span className="text-slate-200 font-medium">"{item.doubt}"</span>
                  </div>
                  <div className="text-xs text-slate-300 bg-slate-900/90 p-3 rounded-lg border border-slate-800 mt-2">
                    <div className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider mb-1 flex items-center justify-between">
                      <span>Jawaban Pematah Keraguan (Skrip Video / Balasan Komen):</span>
                      <button
                        onClick={() => handleCopy(item.scriptResponse, `obj-${idx}`)}
                        className="text-slate-400 hover:text-white flex items-center gap-1 normal-case"
                      >
                        {copiedKey === `obj-${idx}` ? (
                          <Check className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span>Salin</span>
                      </button>
                    </div>
                    <p className="italic font-mono text-slate-200">"{item.scriptResponse}"</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* PILAR 4: EDUKASI KONTROL BIAYA IKLAN AGAR TIDAK BONCOS */}
      {/* ========================================================================= */}
      {activePillar === 4 && (
        <div className="space-y-6 animate-fadeIn">
          {/* Header Anti-Boncos */}
          <div className="bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 border border-amber-500/30 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="text-xs text-amber-400 font-semibold uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-amber-400" />
                <span>Anti-Boncos Ads Engine & Stop-Loss Protocol</span>
              </div>
              <div className="text-2xl font-bold text-white">
                Kalkulator Batas Maksimal Biaya Iklan
              </div>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                Iklan affiliate HARUS berorientasi profit bersih. Jangan menyalakan iklan sebelum mengetahui angka Breakeven ROAS dan batas maksimal biaya per perolehan (Max CPA).
              </p>
            </div>

            <div className="bg-slate-950 border border-amber-500/30 px-4 py-3 rounded-xl shrink-0 text-right">
              <div className="text-[10px] text-slate-400 uppercase">Status Pengendalian Biaya</div>
              <div className="text-base font-bold text-emerald-400 flex items-center justify-end gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Aman (Net Profit Positif)</span>
              </div>
            </div>
          </div>

          {/* Interactive Calculator Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Input Controls */}
            <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-amber-400" />
                <span>Parameter Kampanye Affiliate</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Harga Jual Produk (IDR):</span>
                    <span className="font-bold text-white">{formatIDR(calcPrice)}</span>
                  </div>
                  <input
                    type="range"
                    min={25000}
                    max={1500000}
                    step={5000}
                    value={calcPrice}
                    onChange={(e) => setCalcPrice(Number(e.target.value))}
                    aria-label="Harga Jual Produk"
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Komisi Affiliate (%):</span>
                    <span className="font-bold text-emerald-400">{calcCommRate}% ({formatIDR(commissionPerSale)})</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={30}
                    step={1}
                    value={calcCommRate}
                    onChange={(e) => setCalcCommRate(Number(e.target.value))}
                    aria-label="Komisi Affiliate Persen"
                    className="w-full accent-emerald-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Target Closing / Hari (Sales):</span>
                    <span className="font-bold text-white">{calcDailyTargetSales} unit / hari</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={100}
                    step={5}
                    value={calcDailyTargetSales}
                    onChange={(e) => setCalcDailyTargetSales(Number(e.target.value))}
                    aria-label="Target Closing Harian"
                    className="w-full accent-sky-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Estimasi Conversion Rate Iklan (%):</span>
                    <span className="font-bold text-white">{calcConversionRate}%</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={8}
                    step={0.5}
                    value={calcConversionRate}
                    onChange={(e) => setCalcConversionRate(Number(e.target.value))}
                    aria-label="Estimasi Conversion Rate"
                    className="w-full accent-indigo-400 cursor-pointer"
                  />
                </div>
              </div>

              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-slate-400 space-y-1">
                <div className="font-semibold text-slate-300">Prinsip Proteksi Anti-Boncos:</div>
                <p>
                  Sistem mengunci batas maksimal alokasi biaya iklan di angka <strong className="text-amber-400">45% dari komisi</strong>, menjamin <strong className="text-emerald-400">55% komisi tetap menjadi profit bersih</strong> ke kantong Anda.
                </p>
              </div>
            </div>

            {/* Calculated Metric Outputs */}
            <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Calculator className="w-4 h-4 text-emerald-400" />
                <span>Hasil Kalkulasi & Batas Toleransi Iklan</span>
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">
                    Batas Maksimal CPA Iklan (Stop-Loss)
                  </div>
                  <div className="text-lg font-bold text-amber-400 mt-1">
                    {formatIDR(maxSafeCpa)}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">
                    Maks biaya iklan per 1 checkout berhasil
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">
                    Target Breakeven ROAS
                  </div>
                  <div className="text-lg font-bold text-sky-400 mt-1">
                    {breakevenRoas}x
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">
                    Rasio penjualan kotor vs biaya komisi
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">
                    Target Maksimal CPC (Per Klik)
                  </div>
                  <div className="text-lg font-bold text-emerald-400 mt-1">
                    {formatIDR(maxSafeCpc)}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">
                    Biaya aman per klik keranjang kuning
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">
                    Rekomendasi Budget Harian
                  </div>
                  <div className="text-lg font-bold text-purple-400 mt-1">
                    {formatIDR(recommendedDailyAdBudget)}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">
                    Alokasi aman untuk {calcDailyTargetSales} sales/hari
                  </div>
                </div>
              </div>

              {/* Net Profit Summary Box */}
              <div className="bg-gradient-to-r from-emerald-950/40 via-slate-950 to-slate-950 border border-emerald-500/30 p-4 rounded-xl flex items-center justify-between">
                <div>
                  <div className="text-xs text-emerald-400 font-semibold uppercase">
                    Estimasi Profit Bersih Setelah Biaya Iklan
                  </div>
                  <div className="text-xl md:text-2xl font-black text-white mt-1">
                    {formatIDR(projectedNetDailyProfit)}{' '}
                    <span className="text-xs font-normal text-slate-400">/ hari</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    Proyeksi per bulan:{' '}
                    <span className="text-emerald-400 font-bold">
                      {formatIDR(projectedMonthlyNetProfit)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={onNavigateToDashboard}
                  className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5 shrink-0"
                >
                  <span>Lihat Target 10Jt</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* 4 Golden Rules Anti-Boncos */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>4 Golden Rules Wajib Edukasi Iklan Anti-Boncos</span>
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Patuhi 4 aturan mutlak ini sebelum mengaktifkan iklan berbayar di TikTok Ads atau Shopee Iklan Produk:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {strategy.antiBoncos.goldenRules.map((rule, idx) => (
                <div
                  key={idx}
                  className="bg-slate-950 border border-slate-800/80 rounded-xl p-3.5 flex items-start gap-3"
                >
                  <div className="w-6 h-6 rounded-md bg-amber-500/20 text-amber-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{rule}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Persistent Bottom Action Dock */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-slate-300">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            {strategy.lastUpdated} · Siap dieksekusi otomatis oleh Level Mandor & Sub-Agen AI
          </span>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={() => {
              const draft = `Hook: ${strategy.marketingFramework.awarenessStages[0].contentExample}\nCTA: ${strategy.stableClosing.keranjangKuningCta}`;
              onNavigateToCouncil(draft, selectedProduct);
            }}
            className="flex-1 sm:flex-initial px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition-colors border border-slate-700 text-center"
          >
            Validasi di Council 99%
          </button>

          <button
            onClick={handleSyncToMandor}
            className="flex-1 sm:flex-initial px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
          >
            <span>Terapkan ke Mandor AI</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
