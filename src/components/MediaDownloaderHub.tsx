import React, { useState } from 'react';
import { Download, Video, Image as ImageIcon, Sparkles, Copy, Check, FileText, ArrowDownToLine, Play } from 'lucide-react';
import { AffiliateProduct, MediaAsset } from '../types/affiliate';
import { formatRupiah } from '../utils/formatters';

interface MediaDownloaderHubProps {
  products: AffiliateProduct[];
  selectedProduct: AffiliateProduct;
  onSelectProduct: (product: AffiliateProduct) => void;
}

export const MediaDownloaderHub: React.FC<MediaDownloaderHubProps> = ({
  products,
  selectedProduct,
  onSelectProduct,
}) => {
  const [generatingScript, setGeneratingScript] = useState(false);
  const [aiScript, setAiScript] = useState<any | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleDownloadAsset = (asset: MediaAsset) => {
    // Direct download trigger
    const link = document.createElement('a');
    link.href = asset.url;
    link.setAttribute('download', `${selectedProduct.title.slice(0, 20).replace(/\s+/g, '_')}_${asset.id}.${asset.type === 'image' ? 'jpg' : 'mp4'}`);
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyText = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleGenerateAiScript = async (platformTarget: string) => {
    setGeneratingScript(true);
    try {
      const res = await fetch('/api/ai/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productTitle: selectedProduct.title,
          category: selectedProduct.category,
          commissionPerSale: selectedProduct.commissionPerSale,
          targetPlatform: platformTarget,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setAiScript(json.data);
      }
    } catch (err) {
      console.error('Failed to generate script:', err);
    } finally {
      setGeneratingScript(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold tracking-wide">
              <Download className="w-4 h-4" />
              <span>PUSAT UNDUHAN MEDIA & MATERI PEMASARAN DIGITAL</span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Unduh Gambar & Video Produk Affiliate Langsung
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Dapatkan aset visual resolusi tinggi (foto produk studio, klip video hook TikTok/Reels) dan naskah copywriting siap pakai untuk mendongkrak penjualan affiliate harian Anda.
            </p>
          </div>

          {/* Product Switcher */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 whitespace-nowrap">Pilih Produk:</span>
            <select
              value={selectedProduct.id}
              onChange={(e) => {
                const prod = products.find((p) => p.id === e.target.value);
                if (prod) {
                  onSelectProduct(prod);
                  setAiScript(null);
                }
              }}
              className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white max-w-xs focus:outline-none focus:border-emerald-500 font-medium"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title.slice(0, 45)}...
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Selected Product Strip */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src={selectedProduct.imageUrl}
            alt={selectedProduct.title}
            className="w-14 h-14 rounded-lg object-cover border border-slate-800"
          />
          <div>
            <span className="text-xs text-slate-400 uppercase font-mono">{selectedProduct.platform}</span>
            <h2 className="text-sm font-bold text-white line-clamp-1">{selectedProduct.title}</h2>
            <div className="text-xs text-emerald-400 font-mono font-semibold">
              Komisi: {formatRupiah(selectedProduct.commissionPerSale)} / transaksi ({selectedProduct.commissionRate}%)
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleGenerateAiScript('TikTok Shop')}
            disabled={generatingScript}
            className="px-3.5 py-2 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{generatingScript ? 'Membuat Naskah...' : 'Buat Script AI'}</span>
          </button>
        </div>
      </div>

      {/* Media Download Cards Grid */}
      <div className="space-y-3">
        <h2 className="text-base font-semibold text-white flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-emerald-400" />
          <span>Aset Media Siap Unduh ({selectedProduct.mediaAssets.length} Berkas)</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {selectedProduct.mediaAssets.map((asset) => (
            <div
              key={asset.id}
              className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between"
            >
              {/* Media Preview Box */}
              <div className="relative aspect-video bg-slate-950 flex items-center justify-center overflow-hidden">
                {asset.type === 'image' ? (
                  <img
                    src={asset.url}
                    alt={asset.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-slate-950/90 text-center space-y-2">
                    <div className="p-3 rounded-full bg-slate-900 border border-slate-700 text-emerald-400">
                      <Play className="w-6 h-6 fill-current" />
                    </div>
                    <span className="text-xs font-semibold text-white">Video Hook / B-Roll 9:16 Siap FYP</span>
                    <span className="text-[11px] text-slate-400">Format MP4 Optimal untuk TikTok Reels & Shopee Video</span>
                  </div>
                )}

                <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-slate-950/80 backdrop-blur-md border border-slate-800 text-[10px] text-white font-mono uppercase">
                  {asset.type === 'image' ? 'Foto HD' : 'Video Klip MP4'}
                </div>
              </div>

              {/* Asset Info & Action */}
              <div className="p-4 space-y-3">
                <div>
                  <h3 className="text-sm font-semibold text-white">{asset.title}</h3>
                  <div className="text-xs text-slate-400 flex items-center gap-2 pt-0.5">
                    <span>{asset.resolution}</span>
                    <span aria-hidden="true">·</span>
                    <span>{asset.fileSize}</span>
                    <span aria-hidden="true">·</span>
                    <span>Rasio {asset.aspectRatio}</span>
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-2">
                  <button
                    onClick={() => handleDownloadAsset(asset)}
                    className="flex-1 py-2 px-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm"
                  >
                    <ArrowDownToLine className="w-4 h-4" />
                    <span>Unduh Berkas Langsung</span>
                  </button>
                  <a
                    href={asset.url}
                    target="_blank"
                    rel="noreferrer"
                    className="py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs rounded-lg transition-colors"
                  >
                    Buka URL
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pre-made Copywriting & Marketing Angles */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
        <h2 className="text-sm font-semibold text-white flex items-center gap-2">
          <FileText className="w-4 h-4 text-sky-400" />
          <span>Sudut Pandang Pemasaran (Marketing Angles) Teruji</span>
        </h2>

        <div className="space-y-2">
          {selectedProduct.marketingAngles.map((angle, aIdx) => (
            <div
              key={aIdx}
              className="p-3 rounded-lg bg-slate-950 border border-slate-800/80 flex items-start justify-between gap-3 text-xs"
            >
              <span className="text-slate-300 leading-relaxed">{angle}</span>
              <button
                onClick={() => handleCopyText(angle, `angle-${aIdx}`)}
                className="p-1.5 text-slate-400 hover:text-white rounded bg-slate-900 border border-slate-800 shrink-0"
              >
                {copiedKey === `angle-${aIdx}` ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* AI Generated Script Box */}
      {aiScript && (
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/30 border border-emerald-500/40 rounded-xl p-6 space-y-4 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <Sparkles className="w-4 h-4" />
              <span>NASKAH VIDEO VIRAL (DIHASILKAN GEMINI AI)</span>
            </div>
            <button
              onClick={() => {
                const fullText = `Judul: ${aiScript.title}\n\nHook (0-3s):\n${aiScript.hook}\n\nMasalah (3-12s):\n${aiScript.problem}\n\nSolusi & Demo (12-30s):\n${aiScript.solution}\n\nCall To Action:\n${aiScript.cta}\n\nCaption:\n${aiScript.caption}`;
                handleCopyText(fullText, 'full-script');
              }}
              className="text-xs text-emerald-400 hover:text-emerald-300 font-medium flex items-center gap-1"
            >
              {copiedKey === 'full-script' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'full-script' ? 'Seluruh Naskah Tersalin!' : 'Salin Seluruh Naskah'}</span>
            </button>
          </div>

          <h3 className="text-base font-bold text-white">{aiScript.title}</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 space-y-1">
              <strong className="text-emerald-400 block font-semibold">1. Hook 0-3 Detik:</strong>
              <p className="text-slate-200 italic">{aiScript.hook}</p>
            </div>

            <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 space-y-1">
              <strong className="text-amber-400 block font-semibold">2. Pemaparan Masalah:</strong>
              <p className="text-slate-300">{aiScript.problem}</p>
            </div>

            <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 space-y-1">
              <strong className="text-sky-400 block font-semibold">3. Solusi & Bukti Demo:</strong>
              <p className="text-slate-300">{aiScript.solution}</p>
            </div>

            <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 space-y-1">
              <strong className="text-rose-400 block font-semibold">4. Call to Action (Urgensi):</strong>
              <p className="text-slate-200">{aiScript.cta}</p>
            </div>
          </div>

          <div className="p-3 bg-slate-950/90 rounded-lg border border-slate-800 text-xs space-y-1">
            <strong className="text-slate-400 block">Caption & Hashtag Rekomendasi:</strong>
            <p className="text-slate-200 font-mono text-[11px] select-all">{aiScript.caption}</p>
          </div>

          {aiScript.aiVideoPrompt && (
            <div className="p-3 bg-rose-950/20 rounded-lg border border-rose-500/30 text-xs space-y-1.5">
              <div className="flex items-center justify-between">
                <strong className="text-rose-400 flex items-center gap-1.5">
                  <Video className="w-3.5 h-3.5" />
                  <span>Prompt Visual AI Video (Veo / Kling / Runway 9:16):</span>
                </strong>
                <button
                  onClick={() => handleCopyText(aiScript.aiVideoPrompt, 'media-ai-video-prompt')}
                  className="text-[11px] text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
                >
                  {copiedKey === 'media-ai-video-prompt' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedKey === 'media-ai-video-prompt' ? 'Tersalin' : 'Salin Prompt'}</span>
                </button>
              </div>
              <p className="text-slate-200 font-mono text-[11px] select-all leading-relaxed">{aiScript.aiVideoPrompt}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
