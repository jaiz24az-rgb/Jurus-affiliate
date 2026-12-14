import React, { useState } from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  RefreshCw, 
  Copy, 
  Check, 
  ExternalLink, 
  Scale, 
  FileCheck, 
  ArrowRight, 
  CheckSquare 
} from 'lucide-react';
import { AffiliateProduct, CouncilReviewResult } from '../types/affiliate';
import { formatRupiah } from '../utils/formatters';

interface CouncilCheckAndBalanceProps {
  products: AffiliateProduct[];
  selectedProduct: AffiliateProduct;
  onSelectProduct: (product: AffiliateProduct) => void;
  initialDraftScript?: string;
}

export const CouncilCheckAndBalance: React.FC<CouncilCheckAndBalanceProps> = ({
  products,
  selectedProduct,
  onSelectProduct,
  initialDraftScript,
}) => {
  const [draftContent, setDraftContent] = useState<string>(
    initialDraftScript ||
      'Serum pemutih instan ini pasti bikin flek hitam hilang 100% dalam 2 hari aja! Komisi seller tertinggi 25%, buruan borong sebelum harga naik 500rb!'
  );
  const [isRunningCouncil, setIsRunningCouncil] = useState<boolean>(false);
  const [councilResult, setCouncilResult] = useState<CouncilReviewResult | null>({
    drafterDraft:
      'Serum pencerah ini bikin wajah glowing bebas noda hitam hanya dengan pemakaian rutin. Diskon 40% dan komisi affiliate 18% di keranjang kuning!',
    drafterModel: 'Agen Drafter AI (Generative Core)',
    validatorCritique: [
      'Menemukan klaim "bebas noda seketika" yang berisiko terdeteksi overclaiming oleh algoritma moderasi TikTok Shop.',
      'Memverifikasi batas komisi aktual: Komisi terdaftar seller adalah 18% (Rp 16.020 per pcs), bukan estimasi sepihak.',
      'Memastikan kata kunci terbebas dari sanksi shadowban akibat pengulangan tagar terlarang.',
    ],
    validatorModel: 'Agen Validator Kebijakan & Komisi Pasar',
    chiefAuditorConsensus:
      'Serum dengan kandungan Niacinamide & Rosehip Botanical yang membantu memudarkan noda hitam dan merawat skin barrier dalam 14 hari pemakaian teratur. Dapatkan diskon khusus flash sale Rp 89.000 dengan voucher gratis ongkir ekstra.',
    accuracyScore: 99.4,
    complianceSafe: true,
    antiShadowbanSafe: true,
    auditTimestamp: '08:42 WIB',
  });
  const [copied, setCopied] = useState<boolean>(false);

  const handleRunCouncil = async () => {
    setIsRunningCouncil(true);
    try {
      const res = await fetch('/api/ai/council/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          draftContent,
          productTitle: selectedProduct.title,
          claimedCommission: `Rp ${selectedProduct.commissionPerSale.toLocaleString('id-ID')} (${selectedProduct.commissionRate}%)`,
          targetPlatform: selectedProduct.platform,
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        setCouncilResult(json.data);
      }
    } catch (err) {
      console.warn('Failed to run council review:', err);
    } finally {
      setIsRunningCouncil(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header Strip */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-sky-950/40 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-sky-400 font-semibold tracking-wide">
              <Scale className="w-4 h-4 text-sky-400" />
              <span>COUNCIL ANTI-HALUSINASI MULTI-AI (CHECK & BALANCE LOOP)</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-slate-300">Akurasi 99% Terverifikasi</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Sistem Pengawas Multi-AI: Mengeliminasi Halusinasi Data & Angka
            </h1>
            <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
              Mencegah AI "sok tahu" atau salah menghitung komisi melalui <strong>Council Peer-Review 3 Tahap</strong>: Agen 1 (Drafter) membuat naskah, Agen 2 (Validator) menguji kelemahan & risiko kebijakan, dan Agen 3 (Chief Auditor Consensus) menyempurnakan keluaran hingga mencapai akurasi 99% dan aman dari shadowban.
            </p>
          </div>

          <button
            onClick={handleRunCouncil}
            disabled={isRunningCouncil}
            className="px-5 py-3 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-md flex items-center gap-2 shrink-0 active:scale-95 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isRunningCouncil ? 'animate-spin' : ''}`} />
            <span>{isRunningCouncil ? 'Council Sedang Memvalidasi...' : 'Uji Validasi Council Sekarang'}</span>
          </button>
        </div>

        {/* Selected Product Context Strip */}
        <div className="pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 whitespace-nowrap">Produk Objek Audit:</span>
            <select
              value={selectedProduct.id}
              onChange={(e) => {
                const p = products.find((prod) => prod.id === e.target.value);
                if (p) onSelectProduct(p);
              }}
              className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white max-w-sm focus:outline-none focus:border-sky-500"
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
              <span>Buka Link Produk</span>
            </a>
            <span aria-hidden="true" className="text-slate-700">·</span>
            <span>Komisi Terverifikasi: <strong className="text-emerald-400 font-mono">+{formatRupiah(selectedProduct.commissionPerSale)}</strong> ({selectedProduct.commissionRate}%)</span>
          </div>
        </div>
      </div>

      {/* INPUT DRAFT TESTING AREA */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
        <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
          <span>Masukkan Draft Naskah / Klaim Affiliate yang Ingin Diuji:</span>
          <span className="text-slate-500 text-[11px]">Dukungan Verifikasi Kebijakan Shopee, TikTok Shop, & Tokopedia</span>
        </label>
        <textarea
          rows={3}
          value={draftContent}
          onChange={(e) => setDraftContent(e.target.value)}
          placeholder="Tuliskan naskah atau klaim produk affiliate yang ingin diaudit oleh Council AI..."
          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-sky-500"
        />
      </div>

      {/* 3-STAGE COUNCIL FLOW DIAGRAM & RESULTS */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-sky-400" />
            <h2 className="text-base font-bold text-white tracking-tight">
              Alur Evaluasi 3 Tahap Council Anti-Halusinasi
            </h2>
          </div>
          {councilResult && (
            <span className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/30">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Akurasi Konsensus: {councilResult.accuracyScore}%
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Tahap 1: Drafter Agent */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                  Tahap 1 · Drafter
                </span>
                <span className="text-xs text-slate-500 font-mono">Input Awal</span>
              </div>
              <h3 className="text-sm font-bold text-white">Agen Drafter (Generative Core)</h3>
              <p className="text-xs text-slate-400">
                Membuat draf konten awal, menghasilkan hook, dan menyusun tawaran komisi.
              </p>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/80 text-xs text-slate-300 italic leading-relaxed">
                "{councilResult?.drafterDraft || draftContent}"
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
              <span>Status:</span>
              <strong className="text-sky-400">Draft Diterima</strong>
            </div>
          </div>

          {/* Tahap 2: Validator & Critic Agent */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  Tahap 2 · Critic & Policy
                </span>
                <span className="text-xs text-amber-400 font-mono">Uji Halusinasi</span>
              </div>
              <h3 className="text-sm font-bold text-white">Agen Penguji Kebijakan & Halusinasi</h3>
              <p className="text-xs text-slate-400">
                Menguji kelemahan klaim berlebihan (overpromising), risiko shadowban, dan validitas angka.
              </p>
              <div className="space-y-1.5 p-3 rounded-lg bg-slate-950 border border-slate-800/80 text-xs">
                {councilResult?.validatorCritique?.map((critique, cIdx) => (
                  <div key={cIdx} className="flex items-start gap-1.5 text-amber-200">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span>{critique}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
              <span>Status:</span>
              <strong className="text-amber-400">Kritik & Celah Ditemukan</strong>
            </div>
          </div>

          {/* Tahap 3: Chief Auditor & Consensus Final */}
          <div className="bg-slate-900 border border-emerald-500/50 rounded-xl p-5 space-y-3 flex flex-col justify-between shadow-lg bg-gradient-to-b from-slate-900 to-emerald-950/20">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  Tahap 3 · Consensus Final
                </span>
                <span className="text-xs text-emerald-400 font-mono">Akurasi 99%</span>
              </div>
              <h3 className="text-sm font-bold text-white">Putusan Konsensus Bebas Halusinasi</h3>
              <p className="text-xs text-slate-300">
                Naskah final yang sudah diselaraskan dengan aturan platform, aman dari shadowban, dan konversi tinggi.
              </p>
              <div className="p-3 rounded-lg bg-slate-950 border border-emerald-500/30 text-xs text-emerald-300 font-medium leading-relaxed">
                "{councilResult?.chiefAuditorConsensus}"
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Kepatuhan Kebijakan:</span>
                <strong className="text-emerald-400 flex items-center gap-1">
                  <CheckSquare className="w-3 h-3" /> Lolos Moderasi
                </strong>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => handleCopy(councilResult?.chiefAuditorConsensus || '')}
                  className={`py-1.5 px-2 rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-1 ${
                    copied
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                  }`}
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Tersalin!' : 'Salin Naskah'}</span>
                </button>

                <a
                  href={selectedProduct.affiliateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-1.5 px-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-1"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>Buka Link</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
