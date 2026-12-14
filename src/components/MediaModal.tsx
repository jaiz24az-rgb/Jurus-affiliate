import React, { useState } from 'react';
import { X, Download, Copy, Check, Play, FileText, Image as ImageIcon } from 'lucide-react';
import { AffiliateProduct, MediaAsset } from '../types/affiliate';
import { formatRupiah } from '../utils/formatters';

interface MediaModalProps {
  product: AffiliateProduct | null;
  onClose: () => void;
}

export const MediaModal: React.FC<MediaModalProps> = ({ product, onClose }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!product) return null;

  const handleDownload = (asset: MediaAsset) => {
    const link = document.createElement('a');
    link.href = asset.url;
    link.setAttribute('download', `${product.title.slice(0, 20).replace(/\s+/g, '_')}_${asset.id}.${asset.type === 'image' ? 'jpg' : 'mp4'}`);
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

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-[11px] text-emerald-400 font-semibold uppercase tracking-wider">
              PUSAT UNDUHAN MEDIA
            </span>
            <h2 className="text-sm font-bold text-white line-clamp-1">{product.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-5">
          {/* Product Quick Info */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 flex items-center justify-between text-xs">
            <div>
              <span className="text-slate-400">Harga Jual:</span>{' '}
              <strong className="text-white font-mono">{formatRupiah(product.price)}</strong>
            </div>
            <div>
              <span className="text-slate-400">Komisi Affiliator:</span>{' '}
              <strong className="text-emerald-400 font-mono">+{formatRupiah(product.commissionPerSale)} ({product.commissionRate}%)</strong>
            </div>
          </div>

          {/* Media Assets List */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-slate-300 flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-emerald-400" />
              <span>Aset Visual & Video Demo Siap Pakai</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.mediaAssets.map((asset) => (
                <div key={asset.id} className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between">
                  <div className="relative aspect-video bg-slate-900 flex items-center justify-center">
                    {asset.type === 'image' ? (
                      <img src={asset.url} alt={asset.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    ) : (
                      <div className="flex flex-col items-center justify-center p-3 text-center">
                        <Play className="w-6 h-6 text-emerald-400 fill-current mb-1" />
                        <span className="text-[11px] text-white font-medium">Klip Video Reels 9:16</span>
                      </div>
                    )}
                    <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-slate-950/80 text-[10px] text-white font-mono uppercase">
                      {asset.type === 'image' ? 'Foto HD' : 'Video Klip'}
                    </span>
                  </div>

                  <div className="p-3 space-y-2">
                    <div>
                      <div className="text-xs font-semibold text-white line-clamp-1">{asset.title}</div>
                      <div className="text-[11px] text-slate-400 font-mono">{asset.resolution} · {asset.fileSize}</div>
                    </div>

                    <button
                      onClick={() => handleDownload(asset)}
                      className="w-full py-1.5 px-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Unduh Berkas</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Copywriting Hooks */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-slate-300 flex items-center gap-2">
              <FileText className="w-4 h-4 text-sky-400" />
              <span>Formula Hook Copywriting Teruji</span>
            </h3>

            {product.marketingAngles.map((angle, idx) => (
              <div key={idx} className="p-3 bg-slate-950 border border-slate-800 rounded-lg flex items-start justify-between gap-3 text-xs">
                <span className="text-slate-300 leading-relaxed">{angle}</span>
                <button
                  onClick={() => handleCopyText(angle, `modal-angle-${idx}`)}
                  className="p-1.5 text-slate-400 hover:text-white rounded bg-slate-900 border border-slate-800 shrink-0"
                >
                  {copiedKey === `modal-angle-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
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
