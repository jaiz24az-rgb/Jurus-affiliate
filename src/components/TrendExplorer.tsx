import React, { useState, useMemo } from 'react';
import { Search, Flame, ArrowUpRight, Download, Eye, Copy, Check, Bookmark, Sparkles, Filter, ExternalLink } from 'lucide-react';
import { AffiliateProduct, Platform } from '../types/affiliate';
import { formatRupiah, formatNumber } from '../utils/formatters';

interface TrendExplorerProps {
  products: AffiliateProduct[];
  onSelectProductForCompetitor: (product: AffiliateProduct) => void;
  onOpenMediaModal: (product: AffiliateProduct) => void;
  onOpenAiScript: (product: AffiliateProduct) => void;
  onToggleWatchlist: (productId: string) => void;
  onTriggerOpportunityScan: () => void;
  onNavigateToInitialWorkflow?: () => void;
}

export const TrendExplorer: React.FC<TrendExplorerProps> = ({
  products,
  onSelectProductForCompetitor,
  onOpenMediaModal,
  onOpenAiScript,
  onToggleWatchlist,
  onTriggerOpportunityScan,
  onNavigateToInitialWorkflow,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'trendScore' | 'estimatedDailyProfit' | 'commissionRate' | 'targetSales'>('trendScore');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [filterHighCommissionOnly, setFilterHighCommissionOnly] = useState(false);

  const categories = useMemo(() => {
    const list = Array.from(new Set(products.map((p) => p.category)));
    return ['all', ...list];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesSearch =
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.sellerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesPlatform = selectedPlatform === 'all' || p.platform === selectedPlatform;
        const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
        const matchesHighComm = !filterHighCommissionOnly || p.commissionRate >= 15;
        return matchesSearch && matchesPlatform && matchesCategory && matchesHighComm;
      })
      .sort((a, b) => {
        if (sortBy === 'trendScore') return b.trendScore - a.trendScore;
        if (sortBy === 'estimatedDailyProfit') return b.estimatedDailyProfit - a.estimatedDailyProfit;
        if (sortBy === 'commissionRate') return b.commissionRate - a.commissionRate;
        if (sortBy === 'targetSales') return a.targetDailySalesToHit10M - b.targetDailySalesToHit10M;
        return 0;
      });
  }, [products, searchQuery, selectedPlatform, selectedCategory, sortBy, filterHighCommissionOnly]);

  const handleCopyLink = (product: AffiliateProduct) => {
    navigator.clipboard.writeText(product.affiliateUrl);
    setCopiedId(product.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const getPlatformBadge = (platform: Platform) => {
    if (platform === 'shopee') {
      return <span className="text-orange-400 font-medium text-xs">Shopee</span>;
    }
    if (platform === 'tiktok') {
      return <span className="text-pink-400 font-medium text-xs">TikTok Shop</span>;
    }
    return <span className="text-emerald-400 font-medium text-xs">Tokopedia</span>;
  };

  return (
    <div className="space-y-6">
      {/* Hero Strip & Market Summary */}
      <div className="relative rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-emerald-950/40 border border-slate-800 p-6 md:p-8 overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold tracking-wide">
            <Flame className="w-4 h-4 text-emerald-400" />
            <span>PENGUKUR TREN PASAR REAL-TIME</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="text-slate-300">Shopee · TikTok Shop · Tokopedia</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight text-balance">
            Temukan Produk Affiliate Viral dengan Komisi Tertinggi Setiap Hari
          </h1>

          <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-2xl">
            Sistem otomatis menganalisis kecepatan penjualan, lonjakan algoritma tren, dan celah komisi harian. Target pendapatan <span className="text-emerald-400 font-semibold">Rp 10.000.000+/bulan</span> dapat dicapai dengan strategi pemilihan produk yang tepat.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={onTriggerOpportunityScan}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center gap-2 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Pindai Lonjakan Tren Baru
            </button>
            <div className="text-xs text-slate-400 flex items-center gap-3">
              <span>Target Harian: <strong className="text-white font-mono">Rp 335.000/hari</strong></span>
              <span aria-hidden="true">·</span>
              <span>Total Dipantau: <strong className="text-white font-mono">{products.length} Produk Unggulan</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* 4 FONDASI PROSES AWAL BANNER (Quickstart & Calibration Hub) */}
      <div className="bg-gradient-to-r from-emerald-950/40 via-slate-900 to-indigo-950/30 border border-emerald-500/30 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              Proses Awal Wajib: 4 Fondasi Sukses Affiliate
            </span>
            <span className="text-[10px] px-2 py-0.2 rounded bg-slate-800 text-slate-300 border border-slate-700">
              Sinkronisasi Otomatis
            </span>
          </div>
          <div className="text-xs text-slate-300 flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="flex items-center gap-1.5 text-slate-200">
              <span className="text-emerald-400 font-bold">1.</span> Insight & Framework Marketing
            </span>
            <span className="flex items-center gap-1.5 text-slate-200">
              <span className="text-emerald-400 font-bold">2.</span> Mesin Leads Harian
            </span>
            <span className="flex items-center gap-1.5 text-slate-200">
              <span className="text-emerald-400 font-bold">3.</span> Skrip Closing Stabil
            </span>
            <span className="flex items-center gap-1.5 text-slate-200">
              <span className="text-amber-400 font-bold">4.</span> Edukasi Iklan Anti-Boncos
            </span>
          </div>
        </div>

        {onNavigateToInitialWorkflow && (
          <button
            onClick={onNavigateToInitialWorkflow}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg transition-all shadow-sm flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span>Buka & Kalibrasi Proses Awal</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Control Bar: Filters, Search & Sort */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Cari nama produk, toko, kategori, atau keyword tren..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          {/* Quick High Commission Toggle */}
          <button
            onClick={() => setFilterHighCommissionOnly(!filterHighCommissionOnly)}
            className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              filterHighCommissionOnly
                ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            <span>Komisi Tinggi (≥ 15%)</span>
          </button>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-slate-400 whitespace-nowrap">Urutkan:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
            >
              <option value="trendScore">Skor Tren Tertinggi</option>
              <option value="estimatedDailyProfit">Potensi Laba Harian</option>
              <option value="commissionRate">Persentase Komisi %</option>
              <option value="targetSales">Target Termudah (Pcs/Hari)</option>
            </select>
          </div>
        </div>

        {/* Filter Buttons: Platform & Category */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/60">
          {/* Platform Segmented Control */}
          <div className="flex items-center gap-1 p-1 bg-slate-950 rounded-lg border border-slate-800/80">
            <button
              onClick={() => setSelectedPlatform('all')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                selectedPlatform === 'all' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Semua Platform
            </button>
            <button
              onClick={() => setSelectedPlatform('shopee')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                selectedPlatform === 'shopee' ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30' : 'text-slate-400 hover:text-white'
              }`}
            >
              Shopee
            </button>
            <button
              onClick={() => setSelectedPlatform('tiktok')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                selectedPlatform === 'tiktok' ? 'bg-pink-500/20 text-pink-300 border border-pink-500/30' : 'text-slate-400 hover:text-white'
              }`}
            >
              TikTok Shop
            </button>
            <button
              onClick={() => setSelectedPlatform('tokopedia')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                selectedPlatform === 'tokopedia' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'text-slate-400 hover:text-white'
              }`}
            >
              Tokopedia
            </button>
          </div>

          {/* Category Quick Tags */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 rounded-md transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-slate-800 text-emerald-400 border border-slate-700'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat === 'all' ? 'Semua Kategori' : cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center space-y-3">
          <p className="text-slate-400 text-sm">Tidak ditemukan produk affiliate yang sesuai dengan filter pencarian.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedPlatform('all');
              setSelectedCategory('all');
              setFilterHighCommissionOnly(false);
            }}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white rounded-lg transition-colors"
          >
            Reset Semua Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const isCopied = copiedId === product.id;

            return (
              <div
                key={product.id}
                className="group bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl overflow-hidden flex flex-col transition-all duration-200"
              >
                {/* Image Container with Fallback */}
                <div className="relative aspect-[4/3] bg-slate-950 overflow-hidden">
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Top Overlay Badges */}
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                    <div className="px-2 py-0.5 rounded bg-slate-950/80 backdrop-blur-md border border-slate-800 text-xs">
                      {getPlatformBadge(product.platform)}
                    </div>

                    <button
                      onClick={() => onToggleWatchlist(product.id)}
                      title={product.inWatchlist ? 'Hapus dari Watchlist' : 'Tambah ke Watchlist'}
                      className={`p-1.5 rounded bg-slate-950/80 backdrop-blur-md border border-slate-800 transition-colors ${
                        product.inWatchlist ? 'text-amber-400' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5 fill-current" />
                    </button>
                  </div>

                  {/* Bottom Image Gradient Kicker */}
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent p-3 pt-6 flex items-center justify-between text-xs text-slate-300">
                    <span className="font-semibold text-emerald-400 font-mono">
                      Skor Tren: {product.trendScore}/100 (+{product.trendVelocityPercent}%)
                    </span>
                    <span className="font-mono text-slate-400">
                      {formatNumber(product.dailySalesVelocity)} pcs/hari
                    </span>
                  </div>
                </div>

                {/* Content Box */}
                <div className="p-4 flex-1 flex flex-col space-y-3">
                  {/* Category & Shop Name Metadata */}
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span>{product.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{product.sellerName}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-sm font-semibold text-white line-clamp-2 leading-snug group-hover:text-emerald-400 transition-colors">
                    {product.title}
                  </h3>

                  {/* Pricing & Commission Grid */}
                  <div className="bg-slate-950/70 border border-slate-800/80 rounded-lg p-3 space-y-2">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <div className="text-xs text-slate-500 line-through">
                          {formatRupiah(product.originalPrice)}
                        </div>
                        <div className="text-base font-bold text-white font-mono">
                          {formatRupiah(product.price)}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-xs text-emerald-400 font-semibold">
                          Komisi {product.commissionRate}%
                        </div>
                        <div className="text-sm font-extrabold text-emerald-400 font-mono">
                          +{formatRupiah(product.commissionPerSale)}
                        </div>
                      </div>
                    </div>

                    {/* Target 10M Achievement Mechanism */}
                    <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
                      <span className="text-slate-400">Target Rp 10Jt/bln:</span>
                      <span className="font-semibold text-white font-mono">
                        Cukup <span className="text-emerald-400">{product.targetDailySalesToHit10M} pcs</span> / hari
                      </span>
                    </div>
                  </div>

                  {/* Quick Action Buttons */}
                  <div className="pt-1 flex flex-col gap-2 mt-auto">
                    {/* Primary Direct Link Button */}
                    <a
                      href={product.affiliateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-1.5 px-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Buka Link Produk ({product.platform.toUpperCase()})</span>
                    </a>

                    <div className="grid grid-cols-3 gap-1.5">
                      <button
                        onClick={() => onOpenMediaModal(product)}
                        className="px-2 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors flex items-center justify-center gap-1"
                        title="Unduh Foto & Video"
                      >
                        <Download className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="hidden sm:inline">Media</span>
                      </button>

                      <button
                        onClick={() => onSelectProductForCompetitor(product)}
                        className="px-2 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors flex items-center justify-center gap-1"
                        title="Analisis Kompetitor"
                      >
                        <Eye className="w-3.5 h-3.5 text-sky-400" />
                        <span className="hidden sm:inline">Spy</span>
                      </button>

                      <button
                        onClick={() => onOpenAiScript(product)}
                        className="px-2 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors flex items-center justify-center gap-1"
                        title="Naskah Script AI"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        <span className="hidden sm:inline">Naskah</span>
                      </button>
                    </div>

                    <button
                      onClick={() => handleCopyLink(product)}
                      className={`w-full py-1.5 px-2 text-xs font-medium rounded-lg border transition-colors flex items-center justify-center gap-1.5 ${
                        isCopied
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : 'bg-slate-950 hover:bg-slate-800 text-slate-300 border-slate-800'
                      }`}
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{isCopied ? 'Tautan Affiliate Tersalin!' : 'Salin Tautan Affiliate'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
