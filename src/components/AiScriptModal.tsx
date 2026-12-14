import React, { useState } from 'react';
import { X, Sparkles, Copy, Check, Video, RefreshCw } from 'lucide-react';
import { AffiliateProduct } from '../types/affiliate';
import { formatRupiah } from '../utils/formatters';

interface AiScriptModalProps {
  product: AffiliateProduct | null;
  onClose: () => void;
}

export const AiScriptModal: React.FC<AiScriptModalProps> = ({ product, onClose }) => {
  const [targetPlatform, setTargetPlatform] = useState('TikTok Shop');
  const [loading, setLoading] = useState(false);
  const [scriptData, setScriptData] = useState<any | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!product) return null;

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/ai/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productTitle: product.title,
          category: product.category,
          commissionPerSale: product.commissionPerSale,
          targetPlatform,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setScriptData(json.data);
      }
    } catch (err) {
      console.error('Error generating script:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] text-emerald-400 font-semibold uppercase tracking-wider block">
                GENERATOR NASKAH AFFILIATE VIRAL (AI GEMINI)
              </span>
              <h2 className="text-sm font-bold text-white line-clamp-1">{product.title}</h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-4">
          {/* Controls Strip */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <label className="text-xs text-slate-400 block">Pilih Format & Platform Konten:</label>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setTargetPlatform('TikTok Shop')}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                    targetPlatform === 'TikTok Shop' ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  TikTok Shop (FYP)
                </button>
                <button
                  onClick={() => setTargetPlatform('Shopee Video')}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                    targetPlatform === 'Shopee Video' ? 'bg-orange-500/20 text-orange-300 border border-orange-500/40' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  Shopee Video
                </button>
                <button
                  onClick={() => setTargetPlatform('Tokopedia Feed')}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                    targetPlatform === 'Tokopedia Feed' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  Tokopedia Feed
                </button>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="px-4 py-2 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5 shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>{loading ? 'Menyusun Naskah...' : 'Buat Naskah AI'}</span>
            </button>
          </div>

          {/* Script Output Container */}
          {scriptData ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">{scriptData.title}</h3>
                <button
                  onClick={() => {
                    const full = `Judul: ${scriptData.title}\n\nHook:\n${scriptData.hook}\n\nMasalah:\n${scriptData.problem}\n\nSolusi:\n${scriptData.solution}\n\nCTA:\n${scriptData.cta}\n\nCaption:\n${scriptData.caption}`;
                    handleCopy(full, 'full');
                  }}
                  className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
                >
                  {copiedKey === 'full' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'full' ? 'Tersalin!' : 'Salin Seluruh Naskah'}</span>
                </button>
              </div>

              <div className="space-y-2 text-xs">
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg space-y-1">
                  <span className="text-emerald-400 font-semibold block">🎯 Hook 0-3 Detik (Visual + Audio):</span>
                  <p className="text-slate-200 italic">{scriptData.hook}</p>
                </div>

                <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg space-y-1">
                  <span className="text-amber-400 font-semibold block">⚠️ Masalah Relatable (3-12 Detik):</span>
                  <p className="text-slate-300">{scriptData.problem}</p>
                </div>

                <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg space-y-1">
                  <span className="text-sky-400 font-semibold block">✨ Solusi & Demonstrasi Nyata (12-30 Detik):</span>
                  <p className="text-slate-300">{scriptData.solution}</p>
                </div>

                <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg space-y-1">
                  <span className="text-rose-400 font-semibold block">🚀 Call to Action & FOMO (30-40 Detik):</span>
                  <p className="text-slate-200">{scriptData.cta}</p>
                </div>

                <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg space-y-1">
                  <span className="text-slate-400 font-semibold block">📝 Caption & Hashtags Rekomendasi:</span>
                  <p className="text-slate-300 font-mono text-[11px] select-all">{scriptData.caption}</p>
                </div>

                {scriptData.aiVideoPrompt && (
                  <div className="p-3 bg-rose-950/20 border border-rose-500/30 rounded-lg space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-rose-400 font-semibold flex items-center gap-1.5">
                        <Video className="w-3.5 h-3.5" />
                        <span>Prompt Visual AI Video (Veo / Kling / Runway 9:16):</span>
                      </span>
                      <button
                        onClick={() => handleCopy(scriptData.aiVideoPrompt, 'ai-video-prompt')}
                        className="text-[11px] text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
                      >
                        {copiedKey === 'ai-video-prompt' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedKey === 'ai-video-prompt' ? 'Tersalin' : 'Salin Prompt'}</span>
                      </button>
                    </div>
                    <p className="text-slate-200 font-mono text-[11px] select-all leading-relaxed">
                      {scriptData.aiVideoPrompt}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-slate-400 text-xs border border-dashed border-slate-800 rounded-xl space-y-2">
              <p>Klik tombol <strong>"Buat Naskah AI"</strong> di atas untuk merumuskan hook dan copywriting konversi tinggi khusus untuk produk ini.</p>
              <div className="text-[11px] text-slate-500">
                Estimasi Komisi per penjualan: <strong className="text-emerald-400">{formatRupiah(product.commissionPerSale)}</strong>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/60 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white rounded-lg transition-colors"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
