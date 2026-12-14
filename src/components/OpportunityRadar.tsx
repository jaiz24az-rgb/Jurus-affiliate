import React, { useState } from 'react';
import { Bell, Sparkles, Volume2, TrendingUp, Clock, Radio, Zap, ExternalLink, Copy, Check, Download, Eye, Flame } from 'lucide-react';
import { OpportunityAlert, AffiliateProduct, Platform } from '../types/affiliate';
import { playOpportunityChime, formatRupiah } from '../utils/formatters';

interface OpportunityRadarProps {
  alerts: OpportunityAlert[];
  products: AffiliateProduct[];
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  onSimulateNewOpportunity: () => void;
  onMarkAsRead: (alertId: string) => void;
  onOpenMediaModal?: (product: AffiliateProduct) => void;
  onOpenAiScript?: (product: AffiliateProduct) => void;
  onSelectProductForCompetitor?: (product: AffiliateProduct) => void;
}

export const OpportunityRadar: React.FC<OpportunityRadarProps> = ({
  alerts,
  products,
  soundEnabled,
  setSoundEnabled,
  onSimulateNewOpportunity,
  onMarkAsRead,
  onOpenMediaModal,
  onOpenAiScript,
  onSelectProductForCompetitor,
}) => {
  const [pushStatus, setPushStatus] = useState<string>(
    typeof Notification !== 'undefined' ? Notification.permission : 'default'
  );
  const [filterType, setFilterType] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const requestBrowserPush = async () => {
    if (typeof Notification === 'undefined') {
      alert('Browser ini belum mendukung Push Notifications API.');
      return;
    }

    try {
      const permission = await Notification.requestPermission();
      setPushStatus(permission);

      if (permission === 'granted') {
        new Notification('Affiliatren AI - Radar Aktif!', {
          body: 'Notifikasi push berhasil diaktifkan. Anda akan menerima sinyal peluang cuan dan pembaruan harga instan!',
        });
        if (soundEnabled) playOpportunityChime();
      }
    } catch (err) {
      console.warn('Error requesting notification permission:', err);
    }
  };

  const handleCopyLink = (url: string, id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredAlerts = alerts.filter((a) => {
    if (filterType === 'all') return true;
    return a.type === filterType;
  });

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'commission_surge':
        return <Zap className="w-4 h-4 text-emerald-400" />;
      case 'price_drop':
        return <TrendingUp className="w-4 h-4 text-sky-400" />;
      case 'viral_spike':
        return <Sparkles className="w-4 h-4 text-pink-400" />;
      default:
        return <Bell className="w-4 h-4 text-amber-400" />;
    }
  };

  const getPlatformLabel = (platform: Platform) => {
    switch (platform) {
      case 'shopee':
        return 'Shopee';
      case 'tiktok':
        return 'TikTok Shop';
      case 'tokopedia':
        return 'Tokopedia';
    }
  };

  // Top 3 high-priority recommended products
  const topRecommendations = products.slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Header Strip */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold tracking-wide">
              <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span>SISTEM NOTIFIKASI REAL-TIME & RADAR HARGA INSTAN</span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Radar Peluang Keuntungan & Pembaruan Harga Instan
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Deteksi otomatis lonjakan komisi dadakan dari seller, diskon kilat (flash sale), serta tren viral TikTok/Shopee sebelum kompetitor lain menyadarinya. Dilengkapi tautan langsung ke produk affiliate.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={requestBrowserPush}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors flex items-center gap-2 ${
                pushStatus === 'granted'
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                  : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-white'
              }`}
            >
              <Bell className="w-3.5 h-3.5 text-emerald-400" />
              <span>{pushStatus === 'granted' ? 'Push Browser Aktif' : 'Aktifkan Push Browser'}</span>
            </button>

            <button
              onClick={onSimulateNewOpportunity}
              className="px-4 py-2 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-xs rounded-lg transition-all shadow-sm flex items-center gap-1.5 active:scale-95"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Simulasikan Sinyal Baru</span>
            </button>
          </div>
        </div>

        {/* Status Strip & Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800 text-xs text-slate-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              Prober Pasar: <strong className="text-white">Online (Polling tiap 15 detik)</strong>
            </span>
            <span aria-hidden="true" className="text-slate-700">|</span>
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <Volume2 className={`w-3.5 h-3.5 ${soundEnabled ? 'text-emerald-400' : 'text-slate-600'}`} />
              <span>Audio Chime: <strong className="text-white">{soundEnabled ? 'Aktif' : 'Mati'}</strong></span>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setFilterType('all')}
              className={`px-2.5 py-1 rounded text-xs transition-colors ${
                filterType === 'all' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Semua ({alerts.length})
            </button>
            <button
              onClick={() => setFilterType('commission_surge')}
              className={`px-2.5 py-1 rounded text-xs transition-colors ${
                filterType === 'commission_surge' ? 'bg-slate-800 text-emerald-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              Komisi Naik
            </button>
            <button
              onClick={() => setFilterType('price_drop')}
              className={`px-2.5 py-1 rounded text-xs transition-colors ${
                filterType === 'price_drop' ? 'bg-slate-800 text-sky-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              Pembaruan Harga
            </button>
            <button
              onClick={() => setFilterType('viral_spike')}
              className={`px-2.5 py-1 rounded text-xs transition-colors ${
                filterType === 'viral_spike' ? 'bg-slate-800 text-pink-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              Viral FYP
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 1: Top Recommended Products with Direct Links */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-emerald-400" />
            <h2 className="text-base font-bold text-white tracking-tight">
              Rekomendasi Produk Peluang Tertinggi Hari Ini
            </h2>
          </div>
          <span className="text-xs text-slate-400">
            Telah terverifikasi dengan tautan affiliate langsung & potensi konversi tertinggi
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topRecommendations.map((prod) => {
            const isCopied = copiedId === `rec-${prod.id}`;

            return (
              <div
                key={prod.id}
                className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl p-4 flex flex-col justify-between space-y-3 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3">
                    <img
                      src={prod.imageUrl}
                      alt={prod.title}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-lg object-cover border border-slate-800 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 text-xs text-slate-400">
                        <span className="font-semibold text-emerald-400 uppercase text-[10px]">
                          {getPlatformLabel(prod.platform)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Skor Tren: {prod.trendScore}/100</span>
                      </div>
                      <h3 className="text-xs font-semibold text-white line-clamp-2 leading-tight">
                        {prod.title}
                      </h3>
                    </div>
                  </div>

                  {/* Pricing & Profit Strip */}
                  <div className="bg-slate-950/80 rounded-lg p-2.5 border border-slate-800 flex items-center justify-between text-xs font-mono">
                    <div>
                      <span className="text-slate-500 line-through text-[11px] block">{formatRupiah(prod.originalPrice)}</span>
                      <span className="text-white font-bold">{formatRupiah(prod.price)}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-emerald-400 text-[11px] block font-sans font-medium">Komisi {prod.commissionRate}%</span>
                      <span className="text-emerald-400 font-bold">+{formatRupiah(prod.commissionPerSale)}</span>
                    </div>
                  </div>
                </div>

                {/* Direct Action Link Buttons */}
                <div className="pt-1 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={prod.affiliateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-1.5 px-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Buka Link Produk</span>
                    </a>

                    <button
                      onClick={(e) => handleCopyLink(prod.affiliateUrl, `rec-${prod.id}`, e)}
                      className={`py-1.5 px-2 text-xs font-medium rounded-lg border transition-colors flex items-center justify-center gap-1.5 ${
                        isCopied
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                      }`}
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{isCopied ? 'Tersalin!' : 'Salin Link'}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-0.5">
                    {onOpenMediaModal && (
                      <button
                        onClick={() => onOpenMediaModal(prod)}
                        className="hover:text-emerald-400 transition-colors flex items-center gap-1"
                      >
                        <Download className="w-3 h-3" />
                        <span>Unduh Media</span>
                      </button>
                    )}
                    {onOpenAiScript && (
                      <button
                        onClick={() => onOpenAiScript(prod)}
                        className="hover:text-emerald-400 transition-colors flex items-center gap-1"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>Naskah AI</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: Real-time Opportunity Alerts Timeline */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
            <Radio className="w-4 h-4 text-emerald-400" />
            <span>Sinyal & Peringatan Radar Terkini ({filteredAlerts.length})</span>
          </h2>
          <span className="text-xs text-slate-400">
            Klik tautan langsung untuk melihat listing seller & mengklaim link komisi
          </span>
        </div>

        {filteredAlerts.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center text-slate-400 text-xs">
            Belum ada notifikasi pada kategori ini.
          </div>
        ) : (
          filteredAlerts.map((alert) => {
            const matchedProduct = products.find((p) => p.id === alert.productId);
            const affiliateUrl = alert.affiliateUrl || matchedProduct?.affiliateUrl || 'https://shopee.co.id';
            const isCopied = copiedId === alert.id;

            return (
              <div
                key={alert.id}
                onClick={() => onMarkAsRead(alert.id)}
                className={`p-4 md:p-5 rounded-xl border transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
                  alert.isRead
                    ? 'bg-slate-900/60 border-slate-800 text-slate-300'
                    : 'bg-slate-900 border-emerald-500/40 shadow-sm'
                }`}
              >
                <div className="flex items-start gap-3.5 min-w-0 flex-1">
                  {/* Alert Icon or Product Thumbnail */}
                  {alert.productImage || matchedProduct?.imageUrl ? (
                    <img
                      src={alert.productImage || matchedProduct?.imageUrl}
                      alt={alert.productTitle}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-lg object-cover border border-slate-800 shrink-0 mt-0.5"
                    />
                  ) : (
                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 shrink-0 mt-0.5">
                      {getAlertIcon(alert.type)}
                    </div>
                  )}

                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold text-white uppercase text-[11px]">{getPlatformLabel(alert.platform)}</span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {alert.timestamp}
                      </span>
                      {!alert.isRead && (
                        <span className="px-1.5 py-0.2 rounded bg-emerald-500 text-slate-950 font-bold text-[9px]">
                          BARU
                        </span>
                      )}
                    </div>

                    <h3 className="text-sm font-bold text-white leading-snug">{alert.headline}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{alert.detail}</p>
                    
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 pt-0.5">
                      <span>Produk: <strong className="text-slate-200">{alert.productTitle}</strong></span>
                      {alert.commissionRate && (
                        <>
                          <span aria-hidden="true" className="text-slate-600">·</span>
                          <span className="text-emerald-400 font-mono font-semibold">
                            Komisi {alert.commissionRate}%
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Side Actions: Links & Impact */}
                <div className="flex flex-col md:items-end gap-2.5 shrink-0 w-full md:w-auto pt-2 md:pt-0 border-t md:border-t-0 border-slate-800/80">
                  <div className="text-left md:text-right">
                    <div className="text-[11px] text-slate-400">Potensi Dampak Laba:</div>
                    <div className="text-sm font-bold font-mono text-emerald-400">{alert.potentialProfitImpact}</div>
                  </div>

                  {/* Direct Link & Action Cluster */}
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={affiliateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="py-1.5 px-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5 shadow-sm whitespace-nowrap shrink-0"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Buka Link Produk</span>
                    </a>

                    <button
                      onClick={(e) => handleCopyLink(affiliateUrl, alert.id, e)}
                      className={`py-1.5 px-2.5 text-xs font-medium rounded-lg border transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 ${
                        isCopied
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                      }`}
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{isCopied ? 'Tersalin!' : 'Salin Link'}</span>
                    </button>

                    {matchedProduct && onOpenMediaModal && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenMediaModal(matchedProduct);
                        }}
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs transition-colors"
                        title="Unduh Media Promosi"
                      >
                        <Download className="w-3.5 h-3.5 text-emerald-400" />
                      </button>
                    )}

                    {matchedProduct && onSelectProductForCompetitor && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProductForCompetitor(matchedProduct);
                        }}
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs transition-colors"
                        title="Lihat Kompetitor"
                      >
                        <Eye className="w-3.5 h-3.5 text-sky-400" />
                      </button>
                    )}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onMarkAsRead(alert.id);
                    }}
                    className="text-[11px] text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {alert.isRead ? 'Tandai Belum Dibaca' : 'Tandai Selesai'}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
