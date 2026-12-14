import React, { useState } from 'react';
import { Zap, TrendingUp, X, Sparkles, ArrowRight, ExternalLink, Copy, Check } from 'lucide-react';
import { OpportunityAlert } from '../types/affiliate';

interface OpportunityToastProps {
  alert: OpportunityAlert | null;
  onClose: () => void;
  onViewDetails: (alert: OpportunityAlert) => void;
}

export const OpportunityToast: React.FC<OpportunityToastProps> = ({
  alert,
  onClose,
  onViewDetails,
}) => {
  const [copied, setCopied] = useState(false);

  if (!alert) return null;

  const handleCopyLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (alert.affiliateUrl) {
      navigator.clipboard.writeText(alert.affiliateUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-sm w-full bg-slate-900 border border-emerald-500/50 rounded-xl p-4 shadow-2xl backdrop-blur-md animate-slide-up flex flex-col space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
            {alert.type === 'commission_surge' ? (
              <Zap className="w-4 h-4" />
            ) : alert.type === 'price_drop' ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
          </div>
          <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
            PELUANG KEUNTUNGAN BARU!
          </span>
        </div>

        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white p-1 rounded hover:bg-slate-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-1">
        <h4 className="text-xs font-bold text-white leading-snug">{alert.headline}</h4>
        <p className="text-[11px] text-slate-300 line-clamp-2">{alert.detail}</p>
        <div className="text-[10px] text-slate-400 pt-0.5">
          Produk: <strong className="text-slate-200">{alert.productTitle}</strong>
        </div>
      </div>

      {/* Action Row with Direct Link */}
      <div className="pt-2 flex flex-col gap-2 border-t border-slate-800 text-[11px]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-emerald-400 font-bold">{alert.potentialProfitImpact}</span>
          <button
            onClick={() => onViewDetails(alert)}
            className="text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
          >
            <span>Buka Radar</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {alert.affiliateUrl && (
          <div className="grid grid-cols-2 gap-2 pt-1">
            <a
              href={alert.affiliateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1.5 px-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-[11px] rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-sm"
            >
              <ExternalLink className="w-3 h-3" />
              <span>Buka Link Produk</span>
            </a>

            <button
              onClick={handleCopyLink}
              className={`py-1.5 px-2 rounded-lg text-[11px] font-medium transition-colors flex items-center justify-center gap-1 ${
                copied
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
              }`}
            >
              {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'Tersalin!' : 'Salin Link'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
