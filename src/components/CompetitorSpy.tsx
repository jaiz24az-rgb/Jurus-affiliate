import React, { useState } from 'react';
import { Eye, ShieldAlert, Sparkles, Check, AlertTriangle, ArrowRight, Video, Tag, ShoppingBag, ExternalLink, Copy } from 'lucide-react';
import { AffiliateProduct } from '../types/affiliate';
import { formatRupiah, formatNumber } from '../utils/formatters';

interface CompetitorSpyProps {
  products: AffiliateProduct[];
  selectedProduct: AffiliateProduct;
  onSelectProduct: (product: AffiliateProduct) => void;
}

export const CompetitorSpy: React.FC<CompetitorSpyProps> = ({
  products,
  selectedProduct,
  onSelectProduct,
}) => {
  const [analyzingAi, setAnalyzingAi] = useState(false);
  const [aiResult, setAiResult] = useState<any | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(selectedProduct.affiliateUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunAiAnalysis = async (competitor: any) => {
    setAnalyzingAi(true);
    setAiResult(null);

    try {
      const response = await fetch('/api/ai/competitor-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productTitle: selectedProduct.title,
          productPrice: selectedProduct.price,
          competitorShop: competitor.shopName,
          competitorPrice: competitor.price,
          competitorWeakness: competitor.weaknesses,
          platform: selectedProduct.platform,
        }),
      });

      const json = await response.json();
      if (json.success) {
        setAiResult(json.data);
      }
    } catch (err) {
      console.error('Failed to run AI competitor analysis:', err);
    } finally {
      setAnalyzingAi(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-3">
        <div className="flex items-center gap-2 text-xs text-sky-400 font-semibold tracking-wide">
          <Eye className="w-4 h-4" />
          <span>SPY RADAR KOMPETITOR & ANALISIS CELAH PASAR</span>
        </div>
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Analisis Toko Kompetitor & Strategi Mengalahkan Penjualan Mereka
        </h1>
        <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
          Temukan titik lemah promosi kompetitor, intip perbandingan harga diskon, dan gunakan kecerdasan buatan (Gemini AI) untuk menghasilkan hook video penjualan yang memenangkan konversi pembeli.
        </p>

        {/* Product Switcher Dropdown */}
        <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <span className="text-xs text-slate-400 whitespace-nowrap">Pilih Produk Yang Dianalisis:</span>
          <select
            value={selectedProduct.id}
            onChange={(e) => {
              const prod = products.find((p) => p.id === e.target.value);
              if (prod) {
                onSelectProduct(prod);
                setAiResult(null);
              }
            }}
            className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white max-w-md focus:outline-none focus:border-sky-500 font-medium"
          >
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                [{p.platform.toUpperCase()}] {p.title.slice(0, 55)}...
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Target Product Summary Strip */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src={selectedProduct.imageUrl}
            alt={selectedProduct.title}
            className="w-16 h-16 rounded-lg object-cover border border-slate-800"
          />
          <div>
            <span className="text-xs text-slate-400">Produk Mitra Kita ({selectedProduct.sellerName})</span>
            <h2 className="text-sm font-bold text-white line-clamp-1">{selectedProduct.title}</h2>
            <div className="flex items-center gap-2 text-xs font-mono pt-0.5">
              <span className="text-emerald-400 font-bold">{formatRupiah(selectedProduct.price)}</span>
              <span className="text-slate-500 line-through">{formatRupiah(selectedProduct.originalPrice)}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-emerald-400 font-semibold">Komisi {selectedProduct.commissionRate}% (+{formatRupiah(selectedProduct.commissionPerSale)})</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
          <div className="text-xs text-slate-400 mr-2">
            Target Capai 10Jt: <strong className="text-white font-mono">{selectedProduct.targetDailySalesToHit10M} pcs/hari</strong>
          </div>

          <a
            href={selectedProduct.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-1.5 px-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Buka Link Produk</span>
          </a>

          <button
            onClick={handleCopyLink}
            className={`py-1.5 px-2.5 text-xs font-medium rounded-lg border transition-colors flex items-center gap-1 ${
              copied
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
            }`}
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Tersalin!' : 'Salin Link'}</span>
          </button>
        </div>
      </div>

      {/* Competitors List & Matrix */}
      <div className="space-y-4">
        <h2 className="text-base font-semibold text-white flex items-center gap-2">
          <ShoppingBag className="w-4 h-4 text-sky-400" />
          <span>Daftar Toko & Affiliator Kompetitor Terpantau ({selectedProduct.competitors.length})</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {selectedProduct.competitors.map((comp, idx) => {
            const priceDifference = comp.price - selectedProduct.price;
            const isWeCheaper = priceDifference > 0;

            return (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-xs text-slate-400 flex items-center gap-2">
                      <span className="uppercase text-[11px] font-semibold text-slate-300">{comp.platform}</span>
                      <span aria-hidden="true">·</span>
                      <span>{formatNumber(comp.salesCount)} Terjual</span>
                    </div>
                    <h3 className="text-base font-bold text-white">{comp.shopName}</h3>
                  </div>

                  <div className="text-right">
                    <div className="text-sm font-bold font-mono text-white">{formatRupiah(comp.price)}</div>
                    <div className={`text-xs font-mono ${isWeCheaper ? 'text-emerald-400 font-semibold' : 'text-amber-400'}`}>
                      {isWeCheaper ? `Kita Lebih Murah Rp ${formatNumber(priceDifference)}` : `Kompetitor Lebih Murah Rp ${formatNumber(Math.abs(priceDifference))}`}
                    </div>
                  </div>
                </div>

                {/* Strategy Points */}
                <div className="space-y-2 text-xs border-y border-slate-800/80 py-3">
                  <div className="flex items-center gap-2">
                    <Tag className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="text-slate-400">Taktik Diskon:</span>
                    <span className="text-slate-200 font-medium">{comp.discountStrategy}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Video className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="text-slate-400">Intensitas Konten:</span>
                    <span className="text-slate-200 font-medium font-mono">{comp.videoCount} Video Terindeks</span>
                  </div>

                  <div className="flex items-start gap-2 pt-1">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-slate-400">Kelebihan Kompetitor: </span>
                      <span className="text-slate-300">{comp.strengths}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-slate-400">Kelemahan / Celah: </span>
                      <span className="text-rose-300 font-medium">{comp.weaknesses}</span>
                    </div>
                  </div>
                </div>

                {/* AI Button */}
                <button
                  onClick={() => handleRunAiAnalysis(comp)}
                  disabled={analyzingAi}
                  className="w-full py-2 px-3 bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/30 rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{analyzingAi ? 'Menganalisis Pola Kompetitor...' : `Kalahkan ${comp.shopName} dengan AI`}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Strategy Output Modal / Card */}
      {aiResult && (
        <div className="bg-gradient-to-br from-slate-900 to-sky-950/30 border border-sky-500/40 rounded-xl p-6 space-y-4 shadow-lg">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-400">
            <Sparkles className="w-4 h-4" />
            <span>REKOMENDASI STRATEGI PEMENANG (GEMINI AI ENGINE)</span>
          </div>

          <p className="text-sm font-medium text-white leading-relaxed">
            {aiResult.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {/* Hook Juara */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-4 space-y-2">
              <span className="text-xs text-emerald-400 font-semibold block">🎯 Hook Video 3 Detik (Pembajak Penonton)</span>
              <p className="text-xs text-slate-200 italic leading-relaxed">
                "{aiResult.winningHook}"
              </p>
            </div>

            {/* Positioning Harga */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-4 space-y-2">
              <span className="text-xs text-sky-400 font-semibold block">💎 Posisi Nilai & Harga</span>
              <p className="text-xs text-slate-300 leading-relaxed">
                {aiResult.pricePositioning}
              </p>
              <div className="text-[11px] text-slate-400 pt-1">
                Format Rekomendasi: <strong className="text-white">{aiResult.recommendedFormat}</strong>
              </div>
            </div>
          </div>

          {/* Action Steps */}
          {aiResult.actionSteps && aiResult.actionSteps.length > 0 && (
            <div className="pt-2 space-y-2">
              <span className="text-xs font-semibold text-slate-300 block">Langkah Aksi Hari Ini:</span>
              <div className="space-y-1.5">
                {aiResult.actionSteps.map((step: string, sIdx: number) => (
                  <div key={sIdx} className="flex items-start gap-2 text-xs text-slate-300">
                    <ArrowRight className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
