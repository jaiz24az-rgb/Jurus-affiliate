import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Sparkles, 
  Copy, 
  Check, 
  Send, 
  Layers, 
  FileText, 
  CheckCircle2, 
  ExternalLink, 
  BookOpen 
} from 'lucide-react';
import { AffiliateProduct, RcorPromptData } from '../types/affiliate';

interface RcorPromptStudioProps {
  products: AffiliateProduct[];
  selectedProduct: AffiliateProduct;
  onSelectProduct: (product: AffiliateProduct) => void;
  externalPreset?: RcorPromptData | null;
}

const PRESET_TEMPLATES: Array<{ name: string; description: string; data: RcorPromptData }> = [
  {
    name: 'Prompt Master Video Viral AI (Veo / Kling / Sora 9:16)',
    description: 'Prompt visual sinematik + storyboard detik-per-detik untuk bikin video viral FYP.',
    data: {
      role: 'Creative Director Video Viral TikTok & Prompt Engineer AI Video (Veo / Kling / Sora)',
      context: 'Membuat video pendek vertikal 9:16 berdurasi 30 detik agar masuk FYP organik dan mengarahkan klik keranjang kuning dengan CTR > 4%.',
      task: 'Susun 1 Master Prompt bahasa Inggris untuk AI Video Generator (lengkap dengan pencahayaan, gerakan kamera, ekspresi kreator, dan B-roll makro) serta storyboard 4 adegan dengan narasi voiceover Bahasa Indonesia.',
      output: 'Bagian 1: Master Prompt AI Video (English) + Negative Prompt; Bagian 2: Storyboard 0-3s, 3-12s, 12-22s, 22-30s beserta Teks Overlay CapCut.',
      reference: 'Gaya visual UGC kreator top Shopee Video & TikTok Shop dengan hook 3 detik pattern-interrupt.',
    },
  },
  {
    name: 'Video Viral ASMR Unboxing & Split-Screen Before-After',
    description: 'Format video faceless (tanpa tampil wajah) yang mudah viral dan aman dari duplikat.',
    data: {
      role: 'Faceless Affiliate Video Director & Direct-Response Visual Strategist',
      context: 'Memproduksi video affiliate tanpa tampil wajah menggunakan kombinasi klip ASMR unboxing dan split-screen perbandingan masalah vs solusi.',
      task: 'Buat 6 prompt shot visual B-roll makro (4K slow-motion), panduan efek suara (SFX renyah), dan teks besar di layar maksimal 5 kata per scene.',
      output: 'Daftar 6 adegan berurutan lengkap dengan Prompt Visual (English), Camera Movement, SFX Cue, dan Teks Layar Indonesia.',
      reference: 'Estetika minimalis meja kayu pencahayaan hangat + pacing cut setiap 2 detik.',
    },
  },
  {
    name: 'Pabrik 1.000 Konten Drip & Anti-Shadowban',
    description: 'Instruksi mandor digital untuk batching konten dengan jeda acak.',
    data: {
      role: 'Senior Chief AI Orchestrator & E-Commerce Growth Engineer di Indonesia',
      context: 'Membangun sistem mass production 1.000 konten affiliate per hari di TikTok Shop dan Shopee Video tanpa terkena shadowban atau penalti algoritma.',
      task: 'Rancang 5 alur variasi naskah hook 3 detik, tentukan parameter jitter delay (15-40 menit), dan variasikan format B-roll.',
      output: 'Tabel terstruktur dengan kolom: Batch ID, Hook 3 Detik, Sudut Pandang Psikologi, Rekomendasi Jitter Offset, dan Caption Call to Action.',
      reference: 'Gaya konten unboxing jujur review creator top @RacunBelanja dengan konversi GMV di atas Rp 50jt/bulan.',
    },
  },
  {
    name: 'Hook 3 Detik Pembajak Penonton FYP TikTok',
    description: 'Mengonversi penonton acak menjadi pembeli impulsif.',
    data: {
      role: 'Top Viral Short-Form Video Copywriter & Behavioral Economist',
      context: 'Penonton TikTok sangat cepat men-scroll (rentang atensi < 3 detik). Produk memiliki komisi tinggi dan diskon kilat.',
      task: 'Buatkan 3 hook 3 detik pertama dengan teknik shock value, reverse psychology, dan pembuktian langsung di kamera.',
      output: 'Naskah mikro (audio cue + visual action cue) berdurasi maksimal 40 detik dengan caption dan tagar optimal.',
      reference: 'Hook viral: "Jangan beli produk ini kalau..." dan "Sumpah nyesel baru tahu sekarang..."',
    },
  },
  {
    name: 'Strategi Mengalahkan Toko Kompetitor Termurah',
    description: 'Menjustifikasi nilai produk saat kompetitor membanting harga.',
    data: {
      role: 'Senior McKinsey E-Commerce Pricing Strategist & Affiliate Consultant',
      context: 'Toko kompetitor menjual dengan selisih harga 5.000 - 15.000 lebih murah, namun toko mitra kita memiliki keunggulan garansi dan stok siap kirim.',
      task: 'Rumuskan perbandingan persuasif tanpa menjelekkan kompetitor secara langsung yang membuat pembeli rela memilih toko kita.',
      output: 'Daftar 3 poin pembanding nilai tambah (value-add positioning) + naskah review perbandingan objektif.',
      reference: 'Teknik blind review objektif dan uji ketahanan material.',
    },
  },
];

export const RcorPromptStudio: React.FC<RcorPromptStudioProps> = ({
  products,
  selectedProduct,
  onSelectProduct,
  externalPreset,
}) => {
  const [rcor, setRcor] = useState<RcorPromptData>(externalPreset || PRESET_TEMPLATES[0].data);
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [executionOutput, setExecutionOutput] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (externalPreset) {
      setRcor(externalPreset);
    }
  }, [externalPreset]);

  const handleApplyPreset = (preset: typeof PRESET_TEMPLATES[0]) => {
    setRcor(preset.data);
  };

  const handleExecuteRcor = async () => {
    setIsExecuting(true);
    try {
      const res = await fetch('/api/ai/rcor/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...rcor,
          context: `${rcor.context}\n[Produk Aktif: "${selectedProduct.title}" - Komisi: Rp ${selectedProduct.commissionPerSale} (${selectedProduct.commissionRate}%)]`,
        }),
      });

      const json = await res.json();
      if (json.success && json.resultText) {
        setExecutionOutput(json.resultText);
      }
    } catch (err) {
      console.warn('Failed to execute RCOR prompt:', err);
    } finally {
      setIsExecuting(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const compiledPromptPreview = `[ROLE (R)]
${rcor.role}

[CONTEXT (C)]
${rcor.context}
Produk Mitra: "${selectedProduct.title}" (Komisi ${rcor.targetPlatform || selectedProduct.platform.toUpperCase()}: ${selectedProduct.commissionRate}%)

[TASK (T)]
${rcor.task}

[OUTPUT FORMAT (O)]
${rcor.output}

${rcor.reference ? `[REFERENCE / BENCHMARK (R)]\n${rcor.reference}` : ''}`;

  return (
    <div className="space-y-8">
      {/* Header Strip */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/40 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold tracking-wide">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span>STRATEGI PROMPTING FRAMEWORK RCOR (ROLE, CONTEXT, TASK, OUTPUT, REFERENCE)</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              RCOR Studio: Keluaran Presisi Tanpa Revisi Berulang
            </h1>
            <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
              Dapatkan hasil AI yang presisi maksimal dalam <strong>3 kali perintah</strong> (tanpa butuh 15 kali revisi). Gunakan struktur standar delegasi bisnis: <strong>R (Role)</strong>, <strong>C (Context)</strong>, <strong>T (Task)</strong>, <strong>O (Output)</strong>, dan <strong>R (Reference)</strong>.
            </p>
          </div>

          <button
            onClick={handleExecuteRcor}
            disabled={isExecuting}
            className="px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-md flex items-center gap-2 shrink-0 active:scale-95 disabled:opacity-50"
          >
            <Send className={`w-4 h-4 ${isExecuting ? 'animate-spin' : ''}`} />
            <span>{isExecuting ? 'Mengeksekusi RCOR...' : 'Eksekusi Prompt RCOR (AI)'}</span>
          </button>
        </div>

        {/* Selected Product Context */}
        <div className="pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 whitespace-nowrap">Produk Terpilih:</span>
            <select
              value={selectedProduct.id}
              onChange={(e) => {
                const p = products.find((prod) => prod.id === e.target.value);
                if (p) onSelectProduct(p);
              }}
              className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white max-w-sm focus:outline-none focus:border-emerald-500"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  [{p.platform.toUpperCase()}] {p.title.slice(0, 48)}...
                </option>
              ))}
            </select>
          </div>

          <a
            href={selectedProduct.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Buka Link Produk</span>
          </a>
        </div>
      </div>

      {/* PRESETS STRIP */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
          <BookOpen className="w-4 h-4 text-emerald-400" />
          <span>Preset Template RCOR Teruji:</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {PRESET_TEMPLATES.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => handleApplyPreset(preset)}
              className="bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-xl p-3.5 text-left space-y-1 transition-all group"
            >
              <h4 className="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors">
                {preset.name}
              </h4>
              <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                {preset.description}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* 5-PART RCOR BUILDER INPUT FORM */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-400" />
            <span>Formulir Struktur RCOR</span>
          </h3>

          {/* R: Role */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1.5">
            <label className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
              <span>[R] ROLE (Peran Spesifik):</span>
            </label>
            <input
              type="text"
              value={rcor.role}
              onChange={(e) => setRcor({ ...rcor, role: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
              placeholder="Contoh: Senior McKinsey Business Consultant & Top Affiliate Strategist"
            />
          </div>

          {/* C: Context */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1.5">
            <label className="text-xs font-bold text-sky-400 flex items-center gap-1.5">
              <span>[C] CONTEXT (Latar Belakang & Demografi):</span>
            </label>
            <textarea
              rows={2}
              value={rcor.context}
              onChange={(e) => setRcor({ ...rcor, context: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-sky-500"
              placeholder="Jelaskan latar belakang, target audiens, dan tujuan bisnis Anda..."
            />
          </div>

          {/* T: Task */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1.5">
            <label className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
              <span>[T] TASK (Tugas Terukur yang Dikerjakan):</span>
            </label>
            <textarea
              rows={2}
              value={rcor.task}
              onChange={(e) => setRcor({ ...rcor, task: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-amber-500"
              placeholder="Tugas konkret: buat 5 angle naskah, susun tabel komparasi, rancang hook..."
            />
          </div>

          {/* O: Output */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1.5">
            <label className="text-xs font-bold text-pink-400 flex items-center gap-1.5">
              <span>[O] OUTPUT FORMAT (Bentuk Keluaran Presisi):</span>
            </label>
            <input
              type="text"
              value={rcor.output}
              onChange={(e) => setRcor({ ...rcor, output: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-pink-500"
              placeholder="Contoh: Naskah bertahap dengan detik, audio cue, visual cue, dan caption siap salin."
            />
          </div>

          {/* R: Reference */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1.5">
            <label className="text-xs font-bold text-purple-400 flex items-center gap-1.5">
              <span>[R] REFERENCE (Acuan / Benchmark Opsional):</span>
            </label>
            <input
              type="text"
              value={rcor.reference || ''}
              onChange={(e) => setRcor({ ...rcor, reference: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500"
              placeholder="Contoh: Gaya video @RacunBelanja atau format presentasi TEDx"
            />
          </div>
        </div>

        {/* COMPILED PREVIEW & EXECUTION RESULTS */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-sky-400" />
              <span>Prompt RCOR yang Terkompilasi</span>
            </h3>
            <button
              onClick={() => handleCopy(compiledPromptPreview)}
              className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>Salin Prompt</span>
            </button>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-xs font-mono text-slate-300 whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto">
            {compiledPromptPreview}
          </div>

          {/* Live Execution Output from Gemini API */}
          {executionOutput && (
            <div className="bg-gradient-to-b from-slate-900 to-emerald-950/20 border border-emerald-500/50 rounded-xl p-5 space-y-3 shadow-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>HASIL EKSEKUSI RCOR PRESISI (GEMINI AI ENGINE)</span>
                </div>

                <button
                  onClick={() => handleCopy(executionOutput)}
                  className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin Hasil</span>
                </button>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 text-xs text-slate-200 whitespace-pre-wrap leading-relaxed max-h-80 overflow-y-auto">
                {executionOutput}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
