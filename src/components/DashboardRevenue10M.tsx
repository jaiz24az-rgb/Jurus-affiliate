import React, { useState } from 'react';
import { Target, TrendingUp, CheckCircle2, Calendar, Download, DollarSign, ExternalLink, Copy, Check, Sparkles } from 'lucide-react';
import { DailyEarningRecord, AffiliateProduct } from '../types/affiliate';
import { formatRupiah, formatNumber } from '../utils/formatters';

interface DashboardRevenue10MProps {
  earnings: DailyEarningRecord[];
  products?: AffiliateProduct[];
}

export const DashboardRevenue10M: React.FC<DashboardRevenue10MProps> = ({ earnings, products = [] }) => {
  const [monthlyTarget, setMonthlyTarget] = useState<number>(10000000); // 10 Juta IDR default
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const dailyTarget = Math.round(monthlyTarget / 30);

  const handleCopyLink = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Calculations
  const totalEarnedSoFar = earnings.reduce((acc, curr) => acc + curr.totalAmount, 0);
  const totalShopee = earnings.reduce((acc, curr) => acc + curr.shopeeAmount, 0);
  const totalTikTok = earnings.reduce((acc, curr) => acc + curr.tiktokAmount, 0);
  const totalTokopedia = earnings.reduce((acc, curr) => acc + curr.tokopediaAmount, 0);
  const totalOrders = earnings.reduce((acc, curr) => acc + curr.ordersCount, 0);

  const averageDaily = earnings.length > 0 ? Math.round(totalEarnedSoFar / earnings.length) : 0;
  const projectedMonthly = averageDaily * 30;
  const progressPercent = Math.min(100, Math.round((totalEarnedSoFar / monthlyTarget) * 100));

  const handleExportCSV = () => {
    const headers = 'Tanggal,Shopee,TikTok Shop,Tokopedia,Total Komisi,Jumlah Pesanan,Conversion Rate %,Status\n';
    const rows = earnings
      .map(
        (e) =>
          `"${e.date}",${e.shopeeAmount},${e.tiktokAmount},${e.tokopediaAmount},${e.totalAmount},${e.ordersCount},${e.conversionRate}%,"${e.status}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `laporan-pendapatan-affiliate-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header & Target Selector */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold tracking-wide">
              <Target className="w-4 h-4" />
              <span>ROADMAP PENDAPATAN KONSISTEN</span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Dashboard Pelacak Target Rp 10.000.000+/Bulan
            </h1>
            <p className="text-xs md:text-sm text-slate-400">
              Pantau target harian dan realisasi komisi affiliate lintas Shopee, TikTok Shop, dan Tokopedia secara terpadu.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-right">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Target Bulanan Anda</span>
              <div className="flex items-center gap-1 font-mono font-bold text-white text-base">
                <select
                  value={monthlyTarget}
                  onChange={(e) => setMonthlyTarget(Number(e.target.value))}
                  className="bg-transparent text-emerald-400 focus:outline-none cursor-pointer"
                >
                  <option value={7500000} className="bg-slate-900 text-white">Rp 7.500.000 / bln</option>
                  <option value={10000000} className="bg-slate-900 text-white">Rp 10.000.000 / bln (Rekomendasi)</option>
                  <option value={15000000} className="bg-slate-900 text-white">Rp 15.000.000 / bln</option>
                  <option value={25000000} className="bg-slate-900 text-white">Rp 25.000.000 / bln</option>
                  <option value={50000000} className="bg-slate-900 text-white">Rp 50.000.000 / bln (Master)</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleExportCSV}
              className="px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4 text-emerald-400" />
              <span>Unduh CSV</span>
            </button>
          </div>
        </div>

        {/* 4-KPI Metric Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {/* Target Harian */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1">
            <div className="text-xs text-slate-400 flex items-center justify-between">
              <span>Target Harian (30 Hari)</span>
              <Calendar className="w-3.5 h-3.5 text-slate-500" />
            </div>
            <div className="text-xl font-bold font-mono text-white tabular-nums">
              {formatRupiah(dailyTarget)}
            </div>
            <div className="text-xs text-slate-400">
              Patokan minimal harian agar tembus {formatRupiah(monthlyTarget)}
            </div>
          </div>

          {/* Rata-rata Harian Riil */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1">
            <div className="text-xs text-slate-400 flex items-center justify-between">
              <span>Rata-Rata Komisi Riil</span>
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div className="text-xl font-bold font-mono text-emerald-400 tabular-nums">
              {formatRupiah(averageDaily)}
            </div>
            <div className="text-xs text-emerald-400 font-medium flex items-center gap-1">
              <span>+{Math.round(((averageDaily - dailyTarget) / dailyTarget) * 100)}%</span>
              <span className="text-slate-400">di atas target harian</span>
            </div>
          </div>

          {/* Terkumpul Bulan Berjalan */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1">
            <div className="text-xs text-slate-400 flex items-center justify-between">
              <span>Terkumpul (7 Hari Pertama)</span>
              <DollarSign className="w-3.5 h-3.5 text-sky-400" />
            </div>
            <div className="text-xl font-bold font-mono text-white tabular-nums">
              {formatRupiah(totalEarnedSoFar)}
            </div>
            <div className="text-xs text-slate-400">
              {progressPercent}% dari target bulanan tercapai
            </div>
          </div>

          {/* Proyeksi Akhir Bulan */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1">
            <div className="text-xs text-slate-400 flex items-center justify-between">
              <span>Proyeksi Akhir Bulan (Run-Rate)</span>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div className="text-xl font-bold font-mono text-emerald-400 tabular-nums">
              {formatRupiah(projectedMonthly)}
            </div>
            <div className="text-xs text-emerald-400 font-semibold">
              Target Terlampaui (Potensi +{formatRupiah(projectedMonthly - monthlyTarget)})
            </div>
          </div>
        </div>

        {/* Progress Bar Visualizer */}
        <div className="space-y-2 pt-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Kemajuan Menuju Target: <strong className="text-white font-mono">{formatRupiah(totalEarnedSoFar)}</strong> / {formatRupiah(monthlyTarget)}</span>
            <span className="text-emerald-400 font-bold font-mono">{progressPercent}%</span>
          </div>
          <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Platform Contribution Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* TikTok Shop */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-pink-400">TikTok Shop Affiliate</span>
            <span className="text-xs font-mono text-slate-400">
              {Math.round((totalTikTok / totalEarnedSoFar) * 100)}% Kontribusi
            </span>
          </div>
          <div className="text-xl font-bold font-mono text-white tabular-nums">
            {formatRupiah(totalTikTok)}
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Didorong oleh viralitas video skincare Botanica & video review TitanPro Smartwatch di FYP.
          </p>
        </div>

        {/* Shopee Affiliate */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-orange-400">Shopee Affiliate Program</span>
            <span className="text-xs font-mono text-slate-400">
              {Math.round((totalShopee / totalEarnedSoFar) * 100)}% Kontribusi
            </span>
          </div>
          <div className="text-xl font-bold font-mono text-white tabular-nums">
            {formatRupiah(totalShopee)}
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Konversi tinggi berkat Flash Sale TWS Aurae ANC dan voucher gratis ongkir Shopee Live.
          </p>
        </div>

        {/* Tokopedia Affiliate */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-400">Tokopedia Affiliate</span>
            <span className="text-xs font-mono text-slate-400">
              {Math.round((totalTokopedia / totalEarnedSoFar) * 100)}% Kontribusi
            </span>
          </div>
          <div className="text-xl font-bold font-mono text-white tabular-nums">
            {formatRupiah(totalTokopedia)}
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Nilai transaksi rata-rata terbesar dari peralatan rumah tangga ChefMaster Air Fryer (komisi 46rb/sale).
          </p>
        </div>
      </div>

      {/* Portfolio Product Recommendations with Direct Links */}
      {products.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <h2 className="text-sm font-bold text-white tracking-tight">
                Rekomendasi Portofolio Produk untuk Capai Target {formatRupiah(monthlyTarget)}/Bulan
              </h2>
            </div>
            <span className="text-xs text-slate-400">
              Kombinasi produk dengan kecepatan penjualan harian optimal
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {products.slice(0, 3).map((prod) => {
              const isCopied = copiedId === `dash-rec-${prod.id}`;

              return (
                <div
                  key={prod.id}
                  className="bg-slate-950/80 border border-slate-800 rounded-lg p-3.5 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={prod.imageUrl}
                        alt={prod.title}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-lg object-cover border border-slate-800 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] text-emerald-400 uppercase font-mono font-semibold block">
                          {prod.platform}
                        </span>
                        <h3 className="text-xs font-semibold text-white line-clamp-1">{prod.title}</h3>
                        <div className="text-[11px] text-slate-400 font-mono">
                          Komisi: <strong className="text-emerald-400">+{formatRupiah(prod.commissionPerSale)}</strong> ({prod.commissionRate}%)
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-900/80 rounded p-2 text-xs flex items-center justify-between text-slate-300">
                      <span>Target Harian:</span>
                      <strong className="text-white font-mono">{prod.targetDailySalesToHit10M} pcs / hari</strong>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <a
                      href={prod.affiliateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-1.5 px-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1 shadow-sm"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Buka Link</span>
                    </a>

                    <button
                      onClick={() => handleCopyLink(prod.affiliateUrl, `dash-rec-${prod.id}`)}
                      className={`py-1.5 px-2 text-xs font-medium rounded-lg border transition-colors flex items-center justify-center gap-1 ${
                        isCopied
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                      }`}
                    >
                      {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{isCopied ? 'Tersalin!' : 'Salin Link'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Daily Ledger Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-white">Log Pendapatan & Komisi Harian</h2>
          <span className="text-xs text-slate-400 font-mono">Total {totalOrders} Pesanan Terkonversi</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/60 text-slate-400">
                <th className="py-3 px-4 font-medium">Tanggal</th>
                <th className="py-3 px-4 font-medium text-right">Shopee (Rp)</th>
                <th className="py-3 px-4 font-medium text-right">TikTok (Rp)</th>
                <th className="py-3 px-4 font-medium text-right">Tokopedia (Rp)</th>
                <th className="py-3 px-4 font-medium text-right">Total Harian (Rp)</th>
                <th className="py-3 px-4 font-medium text-center">Pesanan</th>
                <th className="py-3 px-4 font-medium text-center">CR %</th>
                <th className="py-3 px-4 font-medium text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono tabular-nums">
              {earnings.map((row) => (
                <tr key={row.date} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-4 font-semibold text-white">{row.date}</td>
                  <td className="py-3 px-4 text-right text-orange-300">{formatNumber(row.shopeeAmount)}</td>
                  <td className="py-3 px-4 text-right text-pink-300">{formatNumber(row.tiktokAmount)}</td>
                  <td className="py-3 px-4 text-right text-emerald-300">{formatNumber(row.tokopediaAmount)}</td>
                  <td className="py-3 px-4 text-right font-bold text-emerald-400 font-mono">
                    {formatRupiah(row.totalAmount)}
                  </td>
                  <td className="py-3 px-4 text-center text-slate-300">{row.ordersCount} pcs</td>
                  <td className="py-3 px-4 text-center text-slate-300">{row.conversionRate}%</td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`text-[11px] font-sans font-medium ${
                        row.status === 'Cair'
                          ? 'text-emerald-400'
                          : row.status === 'Dalam Proses'
                          ? 'text-sky-400'
                          : 'text-amber-400'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
