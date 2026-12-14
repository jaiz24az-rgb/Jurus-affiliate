import React, { useState, useEffect } from 'react';
import { Network, RefreshCw, Key, Check, Copy, Code, Terminal, Layers, Send, ShieldCheck } from 'lucide-react';
import { SyncWebhookLog } from '../types/affiliate';

export const ApiSyncHub: React.FC = () => {
  const [apiKey, setApiKey] = useState('aff_live_948a2bc7190d4f');
  const [webhookUrl, setWebhookUrl] = useState('https://api.my-ecommerce-store.id/webhooks/affiliate-sync');
  const [targetPlatform, setTargetPlatform] = useState('Shopee Open Platform');
  const [syncing, setSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [logs, setLogs] = useState<SyncWebhookLog[]>([]);

  const fetchLogs = async () => {
    try {
      const res = await fetch('/api/v1/webhook-logs');
      const json = await res.json();
      if (json.success) {
        setLogs(json.data);
      }
    } catch (err) {
      console.warn('Failed to fetch webhook logs:', err);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const handleTestSync = async () => {
    setSyncing(true);
    setSyncMessage(null);

    try {
      const res = await fetch('/api/v1/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetPlatform,
          itemsCount: 6,
          payloadType: 'AUTOMATED_MARKET_TREND_SYNC',
        }),
      });

      const json = await res.json();
      if (json.success) {
        setSyncMessage(`✓ ${json.message}`);
        fetchLogs();
      }
    } catch (err) {
      setSyncMessage('Terjadi kegagalan koneksi sinkronisasi API.');
    } finally {
      setSyncing(false);
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const curlExample = `curl -X POST "https://ais-dev-eyefxpz2r3chn5wirrwpo4-109443783766.asia-southeast1.run.app/api/v1/sync" \\
  -H "Authorization: Bearer ${apiKey}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "targetPlatform": "${targetPlatform}",
    "itemsCount": 6,
    "payloadType": "PRICE_AND_TREND_SYNC"
  }'`;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold tracking-wide">
              <Network className="w-4 h-4" />
              <span>INTEGRASI API & SINKRONISASI PIHAK KETIGA</span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              API E-Commerce Gateway & Webhook Otomatisasi
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Sinkronkan data tren produk, harga terkini, dan lonjakan komisi secara otomatis ke platform e-commerce pihak ketiga (Shopee Open API, TikTok Partner API, Tokopedia, WooCommerce, Telegram Bot).
            </p>
          </div>

          <button
            onClick={handleTestSync}
            disabled={syncing}
            className="px-4 py-2.5 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-xs rounded-lg transition-all shadow-sm flex items-center gap-2 shrink-0 active:scale-95"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
            <span>{syncing ? 'Menyinkronkan...' : 'Uji Sinkronisasi Sekarang'}</span>
          </button>
        </div>

        {syncMessage && (
          <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium flex items-center justify-between">
            <span>{syncMessage}</span>
            <button onClick={() => setSyncMessage(null)} className="text-slate-400 hover:text-white">✕</button>
          </div>
        )}
      </div>

      {/* API Key & Endpoint Configuration */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Token Management */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white flex items-center gap-2">
              <Key className="w-4 h-4 text-emerald-400" />
              <span>Kredensial API Key Pengguna</span>
            </h2>
            <button
              onClick={() => setApiKey(`aff_live_${Math.random().toString(36).substring(2, 12)}`)}
              className="text-xs text-slate-400 hover:text-emerald-400 transition-colors"
            >
              Generate Ulang
            </button>
          </div>

          <div className="space-y-2">
            <label className="text-xs text-slate-400">Bearer Token API:</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={apiKey}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-emerald-400 select-all focus:outline-none"
              />
              <button
                onClick={() => handleCopy(apiKey, 'api-key')}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs"
              >
                {copiedKey === 'api-key' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="pt-2 flex items-center gap-2 text-[11px] text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Koneksi terenkripsi HTTPS TLS 1.3 dengan proteksi kuota 10.000 req/menit.</span>
          </div>
        </div>

        {/* Webhook Configuration */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <Send className="w-4 h-4 text-sky-400" />
            <span>Target Sinkronisasi Platform Pihak Ketiga</span>
          </h2>

          <div className="space-y-2">
            <label className="text-xs text-slate-400">Pilih Platform Tujuan:</label>
            <select
              value={targetPlatform}
              onChange={(e) => setTargetPlatform(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 font-medium"
            >
              <option value="Shopee Open Platform">Shopee Open Platform (Product Sync)</option>
              <option value="TikTok Shop Partner API">TikTok Shop Partner API (Creator Hook)</option>
              <option value="Tokopedia Seller API">Tokopedia Seller & Affiliate API</option>
              <option value="WooCommerce / Shopify Store">WooCommerce / Shopify External Store</option>
              <option value="Telegram Affiliate Broadcast Bot">Telegram Affiliate Broadcast Bot Channel</option>
              <option value="Custom Webhook HTTP POST">Custom Webhook Endpoint</option>
            </select>
          </div>

          <div className="space-y-1 pt-1">
            <label className="text-xs text-slate-400">Webhook Receiver URL:</label>
            <input
              type="text"
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs font-mono text-slate-300 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* cURL Snippet Example */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="p-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span>Dokumentasi Pemanggilan API (cURL Endpoint)</span>
          </div>
          <button
            onClick={() => handleCopy(curlExample, 'curl')}
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1 font-mono"
          >
            {copiedKey === 'curl' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>Salin cURL</span>
          </button>
        </div>
        <div className="p-4 bg-slate-950/80 font-mono text-xs text-slate-300 overflow-x-auto whitespace-pre">
          {curlExample}
        </div>
      </div>

      {/* Live Webhook Sync Logs */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-400" />
            <span>Log Aktivitas Sinkronisasi Webhook ({logs.length} Log Terakhir)</span>
          </h2>
          <button
            onClick={fetchLogs}
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Refresh</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/60 text-slate-400">
                <th className="py-2.5 px-4 font-medium">Log ID</th>
                <th className="py-2.5 px-4 font-medium">Waktu</th>
                <th className="py-2.5 px-4 font-medium">Platform Tujuan</th>
                <th className="py-2.5 px-4 font-medium">Tipe Muatan</th>
                <th className="py-2.5 px-4 font-medium text-center">Jumlah Item</th>
                <th className="py-2.5 px-4 font-medium text-center">Status</th>
                <th className="py-2.5 px-4 font-medium text-center">HTTP Code</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-800/30">
                  <td className="py-2.5 px-4 text-slate-400">{log.id}</td>
                  <td className="py-2.5 px-4 text-slate-300">{log.timestamp}</td>
                  <td className="py-2.5 px-4 font-semibold text-white font-sans">{log.targetPlatform}</td>
                  <td className="py-2.5 px-4 text-slate-400">{log.payloadType}</td>
                  <td className="py-2.5 px-4 text-center text-emerald-400 font-bold">{log.itemsSynced} Produk</td>
                  <td className="py-2.5 px-4 text-center font-sans font-semibold text-emerald-400">
                    ✓ {log.status}
                  </td>
                  <td className="py-2.5 px-4 text-center text-slate-300 font-bold">{log.responseCode}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
