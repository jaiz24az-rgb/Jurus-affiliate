import React, { useState, useMemo } from 'react';
import {
  Video,
  Sparkles,
  Copy,
  Check,
  Film,
  Camera,
  Mic,
  Type as TypeIcon,
  Music,
  RefreshCw,
  AlertCircle,
  ExternalLink,
  Layers,
  Scale,
  Wand2,
  BookmarkCheck,
  Terminal,
} from 'lucide-react';
import { AffiliateProduct, ViralVideoPromptBlueprint } from '../types/affiliate';
import { formatRupiah } from '../utils/formatters';

interface ViralVideoPromptStudioProps {
  products: AffiliateProduct[];
  selectedProduct: AffiliateProduct;
  onSelectProduct: (product: AffiliateProduct) => void;
  onSendToCouncil: (scriptText: string, product: AffiliateProduct) => void;
  onSendToRcor: (promptPreset: { role: string; context: string; task: string; output: string; reference: string }) => void;
}

const VIDEO_STYLES = [
  { id: 'POV Racun Belanja', desc: 'Enerjik, relatable, langsung bikin penasaran di detik ke-1' },
  { id: 'Problem-Solution Ekstrem', desc: 'Tunjukkan masalah menyebalkan lalu buktikan solusi instan' },
  { id: 'Before-After Split Screen', desc: 'Perbandingan visual kontras sebelum dan sesudah pakai' },
  { id: 'ASMR Unboxing Aesthetic', desc: 'Suara crisp, pencahayaan estetik, cocok untuk skincare & gadget' },
  { id: 'Battle Review vs Kompetitor', desc: 'Bandingkan keunggulan nilai produk tanpa menjatuhkan' },
  { id: 'Storytelling Relatable', desc: 'Cerita pengalaman jujur sehari-hari yang memicu komentar' },
];

const PLATFORMS = ['TikTok FYP', 'Shopee Video', 'Instagram Reels / Shorts'];
const DURATIONS = ['15 detik', '30 detik', '45 detik'];

export const ViralVideoPromptStudio: React.FC<ViralVideoPromptStudioProps> = ({
  products,
  selectedProduct,
  onSelectProduct,
  onSendToCouncil,
  onSendToRcor,
}) => {
  const [customTopic, setCustomTopic] = useState<string>('');
  const [videoStyle, setVideoStyle] = useState<string>(VIDEO_STYLES[0].id);
  const [targetPlatform, setTargetPlatform] = useState<string>(PLATFORMS[0]);
  const [duration, setDuration] = useState<string>(DURATIONS[1]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [blueprint, setBlueprint] = useState<ViralVideoPromptBlueprint | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeSubject = customTopic.trim() || selectedProduct.title;

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2200);
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/ai/viral-video-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productTitle: selectedProduct.title,
          category: selectedProduct.category,
          price: selectedProduct.price,
          commissionPerSale: selectedProduct.commissionPerSale,
          targetPlatform,
          videoStyle,
          duration,
          customTopic,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setErrorMsg(json.error || 'Gagal membuat prompt video viral dari server AI.');
      } else if (json.data) {
        setBlueprint(json.data);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Koneksi ke server AI terputus.');
    } finally {
      setIsGenerating(false);
    }
  };

  // Bank 6 Prompt Video Viral Siap Pakai (otomatis terisi produk/topik aktif)
  const readyPromptBank = useMemo(() => {
    const title = activeSubject;
    const priceStr = formatRupiah(selectedProduct.price);
    const commStr = formatRupiah(selectedProduct.commissionPerSale);

    return [
      {
        id: 'bank-veo-hook',
        badge: 'AI Video Generator (Veo / Kling / Sora)',
        title: '1. Prompt Visual Hook Sinematik 9:16 (FYP Magnet)',
        desc: 'Tempel langsung ke AI Text-to-Video untuk menghasilkan klip pembuka yang menghentikan jari penonton.',
        prompt: `Vertical 9:16 ultra-realistic commercial UGC video, 4K 60fps. Opening 0-3s close-up handheld shot of an expressive Indonesian creator holding "${title}" directly toward the lens with genuine shock and excitement, bright softbox studio lighting, crisp depth of field, subtle dynamic whip-pan transition to sleek macro B-roll showing the product's premium texture and real-time usage. Vibrant modern e-commerce color grading, clean background, energetic pacing, no watermarks, no distorted text.`,
        rcorPreset: {
          role: 'Creative Director Video Viral TikTok & Prompt Engineer Veo/Kling',
          context: `Membuat visual video pendek vertikal 9:16 untuk "${title}" (${priceStr}) dengan target FYP organik.`,
          task: 'Susun 4 prompt visual sinematik per adegan (0-3s, 3-12s, 12-22s, 22-30s) beserta gerakan kamera dan pencahayaan.',
          output: 'Daftar prompt bahasa Inggris siap tempel ke Veo/Kling + teks layar bahasa Indonesia.',
          reference: 'Gaya visual UGC kreator top Shopee Video & TikTok Shop dengan retention rate >45%.',
        },
      },
      {
        id: 'bank-pov-racun',
        badge: 'Skrip & Visual POV (TikTok / Shopee Video)',
        title: '2. Prompt Formula POV "Nyesel Baru Tahu Sekarang"',
        desc: 'Cocok untuk memicu FOMO dan komentar penasaran di kolom diskusi.',
        prompt: `Buatkan naskah dan arahan visual video viral 30 detik bergaya POV jujur untuk produk "${title}" (Harga ${priceStr}).\n- Detik 0-3 (Hook): Mulai dengan ekspresi kaget + kalimat "Sumpah nyesel banget baru tahu ada barang kayak gini sekarang, kenapa gak dari kemarin?!" sambil mendekatkan produk ke kamera.\n- Detik 3-12 (Masalah): Tunjukkan masalah klasik yang boros waktu/uang sebelum memakai produk ini.\n- Detik 12-22 (Demo Nyata): Tampilkan 3 shot cepat bukti kerja produk secara real-time.\n- Detik 22-30 (Closing Stabil): Arahkan penonton klaim voucher sebelum tap keranjang kuning karena stok promo terbatas.\nSertakan teks overlay CapCut (maksimal 5 kata per layar) dan 5 hashtag viral.`,
        rcorPreset: {
          role: 'Top Viral Short-Form Copywriter Indonesia',
          context: `Promosi "${title}" harga ${priceStr} dengan komisi ${commStr} per transaksi.`,
          task: 'Tulis naskah POV 30 detik dengan hook penahan scroll, teks overlay CapCut, dan CTA keranjang kuning.',
          output: 'Tabel 4 adegan berisi timestamp, narasi voiceover, teks layar, dan aksi kamera.',
          reference: 'Struktur video viral @RacunBelanja dengan CTR keranjang >4%.',
        },
      },
      {
        id: 'bank-asmr-broll',
        badge: 'ASMR & Aesthetic B-Roll',
        title: '3. Prompt Video ASMR Unboxing & Aesthetic Macro',
        desc: 'Tanpa perlu tampil wajah (faceless affiliate), mengandalkan suara renyah & visual estetik.',
        prompt: `Vertical 9:16 faceless aesthetic ASMR product showcase video. Warm morning sunlight streaming across a clean minimalist wooden desk. Top-down and 45-degree macro slider shots of hands neatly unboxing "${title}", crisp tactile focus on packaging peel, satisfying click/snap motion, smooth slow-motion 120fps close-up highlighting fine details and finish. Cozy lifestyle ambiance, shallow depth of field f/1.8, photorealistic commercial look, 4K.`,
        rcorPreset: {
          role: 'Faceless Affiliate Video Director & ASMR Sound Designer',
          context: `Memproduksi konten tanpa tampil wajah (faceless) untuk "${title}" agar aman di-batch ke banyak akun.`,
          task: 'Buat panduan shot-list B-Roll ASMR 8 klip masing-masing 2 detik + isyarat suara (SFX) + teks subtitel estetik.',
          output: 'Checklist 8 shot kamera HP + panduan editing beat CapCut.',
          reference: 'Gaya video estetik Pinterest & TikTok Shop minimalisme.',
        },
      },
      {
        id: 'bank-split-screen',
        badge: 'Before vs After (Bukti Konversi Tinggi)',
        title: '4. Prompt Video Split-Screen Masalah vs Solusi',
        desc: 'Memvisualisasikan perbedaan kontras sebelum dan sesudah menggunakan produk.',
        prompt: `Vertical 9:16 split-screen comparison video, hyper-realistic. Top half in slightly desaturated cool tones showing frustrating everyday struggle without "${title}". Bottom half in vibrant crisp warm studio lighting showing effortless smooth result using "${title}". Clean sharp white divider line in the middle, synchronized camera pan, clear visual contrast that tells the entire story within 5 seconds without needing complex explanation, 4K.`,
        rcorPreset: {
          role: 'Direct-Response Video Ads Strategist',
          context: `Menjelaskan manfaat utama "${title}" (${priceStr}) secara instan dalam 3 detik pertama.`,
          task: 'Rancang konsep visual Before-After split screen dan skrip pematah keraguan pembeli.',
          output: 'Konsep visual sisi kiri/kanan, headline teks atas/bawah, dan narasi penutup.',
          reference: 'Iklan performa tinggi dengan ROAS > 5x.',
        },
      },
      {
        id: 'bank-battle-review',
        badge: 'Strategi Menang dari Kompetitor',
        title: '5. Prompt Video Blind Test / Perbandingan Cerdas',
        desc: 'Menjawab keraguan pembeli yang membandingkan harga dengan toko sebelah.',
        prompt: `Buatkan konsep video perbandingan objektif 35 detik untuk "${title}" (${priceStr}) melawan produk generik di pasaran.\n1. Detik 0-3 Hook: "Beli yang murah 30 ribuan vs yang ini ${priceStr} — jangan kaget lihat bedanya!"\n2. Detik 3-18 Uji Ketahanan: Bandingkan kualitas bahan, ketebalan/fitur, dan keawetan pemakaian.\n3. Detik 18-28 Value Justification: Jelaskan garansi resmi toko & bonus yang bikin jauh lebih hemat jangka panjang.\n4. Detik 28-35 CTA: "Cek etalase nomor 1 di keranjang kuning mumpung voucher gratis ongkir masih nyala."\nBerikan juga saran komentar tersemat (pinned comment) untuk memicu diskusi.`,
        rcorPreset: {
          role: 'E-Commerce Product Analyst & Persuasive Reviewer',
          context: `Mengalahkan kompetitor harga lebih murah untuk produk "${title}".`,
          task: 'Buat naskah blind test jujur yang fokus pada ketahanan, garansi, dan total value.',
          output: 'Naskah full 35 detik + 3 variasi jawaban komentar keraguan pembeli.',
          reference: 'Review perbandingan jujur kreator gadget & home living.',
        },
      },
      {
        id: 'bank-batch-hooks',
        badge: 'Untuk Mandor 1.000 Konten (Anti-Shadowban)',
        title: '6. Prompt Generator 10 Hook Viral Anti-Duplikat',
        desc: 'Menghasilkan 10 variasi pembuka video berbeda dari 1 aset B-Roll agar lolos deteksi duplikat.',
        prompt: `Bertindaklah sebagai Strategist Konten Massal Affiliate. Untuk satu produk "${title}" (${selectedProduct.category}, harga ${priceStr}), buatkan 10 variasi HOOK 0-3 DETIK yang sangat berbeda secara emosi dan sudut pandang agar video B-Roll yang sama dapat diunggah ulang tanpa terkena shadowban:\n- 2 Hook Shock Value / FOMO\n- 2 Hook Reverse Psychology ("Jangan beli ini kalau...")\n- 2 Hook Pain Point / Masalah Harian\n- 2 Hook Harga & Diskon Kilat\n- 2 Hook Rasa Penasaran / Pertanyaan Pancingan Komentar\nSertakan rekomendasi teks besar di layar (3-5 kata) untuk masing-masing hook.`,
        rcorPreset: {
          role: 'Mandor Digital Content Batching Orchestrator',
          context: `Memproduksi variasi konten massal untuk "${title}" dengan variasi hash dan sudut hook berbeda.`,
          task: 'Hasilkan 10 variasi hook 0-3 detik dengan angle psikologi berbeda + rekomendasi teks overlay.',
          output: 'Daftar bernomor 1-10 siap copy ke jadwal drip production.',
          reference: 'Sistem produksi batch konten affiliate anti-shadowban.',
        },
      },
    ];
  }, [activeSubject, selectedProduct]);

  const handleCompileFullBlueprint = () => {
    if (!blueprint) return;
    const scenesText = blueprint.scenes
      .map(
        (s, idx) =>
          `[Adegan ${idx + 1}: ${s.timeRange} - ${s.phaseLabel}]\nVisual Prompt: ${s.visualPrompt}\nKamera: ${s.cameraMotion}\nTeks Layar: ${s.onScreenText}\nVoiceover: "${s.voiceoverId}"\nSFX: ${s.sfxCue}`
      )
      .join('\n\n');

    return `=== ${blueprint.title} (${blueprint.platform} · ${blueprint.duration}) ===

[MASTER AI VIDEO PROMPT (Veo / Kling / Runway / Sora)]
${blueprint.masterAiVideoPrompt}

[NEGATIVE PROMPT]
${blueprint.negativePrompt}

[STORYBOARD PER DETIK]
${scenesText}

[3 VARIASI HOOK 0-3 DETIK]
${blueprint.hookVariations.map((h, i) => `${i + 1}. ${h}`).join('\n')}

[CAPTION & HASHTAGS]
${blueprint.caption}
${blueprint.hashtags.join(' ')}

[REKOMENDASI AUDIO / BGM]
${blueprint.bgmRecommendation}`;
  };

  return (
    <div className="space-y-8">
      {/* HERO HEADER */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-rose-950/30 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2 text-xs text-rose-400 font-semibold tracking-wide">
              <Film className="w-4 h-4 text-rose-400" />
              <span>PROMPT VIDEO VIRAL STUDIO (VEO · KLING · SORA · CAPCUT)</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Generator Prompt & Blueprint Video Viral FYP
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Buat <strong>Prompt Visual AI Video (9:16)</strong> sekaligus <strong>Storyboard Naskah Detik-per-Detik</strong> yang dirancang khusus untuk menahan scroll dalam 3 detik pertama dan mengonversi penonton ke keranjang kuning.
            </p>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="px-5 py-3.5 bg-rose-500 hover:bg-rose-400 text-white font-bold text-xs md:text-sm rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 shrink-0 active:scale-95 disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Merancang Prompt Viral...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" />
                <span>Generate Prompt Video Viral (AI)</span>
              </>
            )}
          </button>
        </div>

        {/* CONFIGURATOR CONTROLS */}
        <div className="pt-4 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Produk Affiliate */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Produk Affiliate
            </label>
            <select
              value={selectedProduct.id}
              onChange={(e) => {
                const p = products.find((item) => item.id === e.target.value);
                if (p) onSelectProduct(p);
              }}
              aria-label="Pilih Produk Affiliate"
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-rose-500"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  [{p.platform.toUpperCase()}] {p.title.slice(0, 40)}...
                </option>
              ))}
            </select>
          </div>

          {/* Topik Kustom Opsional */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Topik Kustom (Opsional)
            </label>
            <input
              type="text"
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              placeholder="Kosongkan untuk pakai produk terpilih..."
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-rose-500"
            />
          </div>

          {/* Platform Target */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Platform Target
            </label>
            <select
              value={targetPlatform}
              onChange={(e) => setTargetPlatform(e.target.value)}
              aria-label="Pilih Platform Target"
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-rose-500"
            >
              {PLATFORMS.map((pl) => (
                <option key={pl} value={pl}>
                  {pl}
                </option>
              ))}
            </select>
          </div>

          {/* Durasi Video */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Durasi Video
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {DURATIONS.map((d) => (
                <button
                  key={d}
                  onClick={() => setDuration(d)}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-colors ${
                    duration === d
                      ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Gaya Video Viral Selector */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 font-semibold uppercase tracking-wider text-[11px]">
              Pilih Gaya Video Viral (Angle Psikologi Penonton):
            </span>
            <a
              href={selectedProduct.affiliateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Buka Link Produk ({formatRupiah(selectedProduct.price)})</span>
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {VIDEO_STYLES.map((st) => (
              <button
                key={st.id}
                onClick={() => setVideoStyle(st.id)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  videoStyle === st.id
                    ? 'bg-rose-500/15 border-rose-500/70 text-white'
                    : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="text-xs font-bold flex items-center justify-between">
                  <span>{st.id}</span>
                  {videoStyle === st.id && <Check className="w-3.5 h-3.5 text-rose-400" />}
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{st.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ERROR FEEDBACK */}
      {errorMsg && (
        <div className="bg-amber-950/30 border border-amber-500/40 rounded-xl p-4 flex items-start gap-3 text-xs text-amber-200">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-amber-300">Informasi Eksekusi AI</div>
            <p className="mt-0.5 text-slate-300">{errorMsg}</p>
          </div>
        </div>
      )}

      {/* AI GENERATED VIRAL VIDEO BLUEPRINT */}
      {blueprint && (
        <div className="bg-slate-900 border border-rose-500/40 rounded-2xl p-6 space-y-6 shadow-xl">
          {/* Header Result */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <div className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                <span>BLUEPRINT VIDEO VIRAL SIAP PRODUKSI ({blueprint.platform} · {blueprint.duration})</span>
              </div>
              <h2 className="text-xl font-bold text-white mt-1">{blueprint.title}</h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                onClick={() => {
                  const full = handleCompileFullBlueprint() || '';
                  handleCopy(full, 'full-blueprint');
                }}
                className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5"
              >
                {copiedKey === 'full-blueprint' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'full-blueprint' ? 'Semua Tersalin!' : 'Salin Semua Blueprint'}</span>
              </button>

              <button
                onClick={() => {
                  const scriptToAudit = blueprint.scenes
                    .map((s) => `[${s.timeRange}] ${s.voiceoverId}`)
                    .join('\n');
                  onSendToCouncil(scriptToAudit, selectedProduct);
                }}
                className="px-3.5 py-2 bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs rounded-lg transition-colors flex items-center gap-1.5"
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Audit di Council 99%</span>
              </button>
            </div>
          </div>

          {/* Master AI Video Prompt (Veo / Kling / Runway / Sora) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                  <Video className="w-4 h-4" />
                  <span>MASTER PROMPT AI VIDEO (Veo / Kling / Sora / Runway)</span>
                </span>
                <button
                  onClick={() => handleCopy(blueprint.masterAiVideoPrompt, 'master-prompt')}
                  className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
                >
                  {copiedKey === 'master-prompt' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'master-prompt' ? 'Tersalin' : 'Salin Prompt'}</span>
                </button>
              </div>
              <p className="text-xs font-mono text-slate-200 leading-relaxed select-all bg-slate-900/70 p-3 rounded-lg border border-slate-800/80">
                {blueprint.masterAiVideoPrompt}
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400">NEGATIVE PROMPT</span>
                <button
                  onClick={() => handleCopy(blueprint.negativePrompt, 'neg-prompt')}
                  className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
                >
                  {copiedKey === 'neg-prompt' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>Salin</span>
                </button>
              </div>
              <p className="text-[11px] font-mono text-slate-400 leading-relaxed bg-slate-900/70 p-3 rounded-lg border border-slate-800/80">
                {blueprint.negativePrompt}
              </p>
            </div>
          </div>

          {/* Scene-by-Scene Storyboard */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-400" />
              <span>Storyboard Adegan Per Detik (AI Video + Shooting HP / CapCut)</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {blueprint.scenes.map((scene, idx) => (
                <div
                  key={idx}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3 hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono font-bold text-xs">
                        {scene.timeRange}
                      </span>
                      <span className="text-xs font-bold text-white">{scene.phaseLabel}</span>
                    </div>

                    <button
                      onClick={() =>
                        handleCopy(
                          `Visual: ${scene.visualPrompt}\nKamera: ${scene.cameraMotion}\nTeks Layar: ${scene.onScreenText}\nVoiceover: ${scene.voiceoverId}`,
                          `scene-${idx}`
                        )
                      }
                      className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1"
                    >
                      {copiedKey === `scene-${idx}` ? (
                        <Check className="w-3 h-3 text-emerald-400" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                      <span>Salin</span>
                    </button>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-start gap-2">
                      <Camera className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-slate-400 font-semibold">Prompt Visual & Kamera: </span>
                        <span className="text-slate-200">{scene.visualPrompt}</span>
                        <div className="text-[11px] text-sky-400 mt-0.5">Gerakan: {scene.cameraMotion}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <TypeIcon className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-slate-400 font-semibold">Teks Layar (Overlay): </span>
                        <span className="text-amber-300 font-bold">"{scene.onScreenText}"</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Mic className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-slate-400 font-semibold">Voiceover (Narasi): </span>
                        <span className="text-emerald-200 italic">"{scene.voiceoverId}"</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] text-slate-400 pt-1">
                      <Music className="w-3 h-3 text-purple-400 shrink-0" />
                      <span>SFX / Transisi: {scene.sfxCue}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hook Variations + Caption + Audio */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                3 Variasi Hook 0-3 Detik (Untuk A/B Testing Anti-Shadowban)
              </h4>
              <div className="space-y-2">
                {blueprint.hookVariations.map((hook, i) => (
                  <div
                    key={i}
                    className="p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200 flex items-center justify-between gap-2"
                  >
                    <span>
                      <strong className="text-amber-400 mr-1.5">#{i + 1}</strong>
                      {hook}
                    </span>
                    <button
                      onClick={() => handleCopy(hook, `hookvar-${i}`)}
                      className="text-slate-400 hover:text-white shrink-0"
                    >
                      {copiedKey === `hookvar-${i}` ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  Caption, Hashtags & Rekomendasi BGM
                </h4>
                <button
                  onClick={() =>
                    handleCopy(`${blueprint.caption}\n\n${blueprint.hashtags.join(' ')}`, 'caption-tags')
                  }
                  className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
                >
                  {copiedKey === 'caption-tags' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>Salin Caption</span>
                </button>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">{blueprint.caption}</p>
              <div className="flex flex-wrap gap-1.5">
                {blueprint.hashtags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-mono text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20"
                  >
                    {tag.startsWith('#') ? tag : `#${tag}`}
                  </span>
                ))}
              </div>
              <div className="pt-2 border-t border-slate-800 text-xs text-slate-300 flex items-start gap-2">
                <Music className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-purple-300">Rekomendasi BGM: </strong>
                  {blueprint.bgmRecommendation}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BANK 6 PROMPT VIDEO VIRAL SIAP PAKAI */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <BookmarkCheck className="w-5 h-5 text-emerald-400" />
              <span>Bank Prompt Video Viral Siap Pakai (Langsung Salin)</span>
            </h2>
            <p className="text-xs text-slate-400">
              Seluruh template di bawah otomatis terisi dengan produk aktif:{' '}
              <strong className="text-emerald-400">{activeSubject}</strong>. Bisa langsung ditempel ke Veo, Kling, Sora, Runway, atau ChatGPT/Gemini.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {readyPromptBank.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl p-5 flex flex-col justify-between space-y-4 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-rose-400 uppercase tracking-wider">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white">{item.title}</h3>
                <p className="text-xs text-slate-400">{item.desc}</p>

                <div className="bg-slate-950 border border-slate-800/90 rounded-lg p-3 text-xs font-mono text-slate-200 whitespace-pre-wrap leading-relaxed max-h-44 overflow-y-auto">
                  {item.prompt}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={() => handleCopy(item.prompt, item.id)}
                  className="flex-1 py-2 px-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  {copiedKey === item.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === item.id ? 'Prompt Tersalin!' : 'Salin Prompt'}</span>
                </button>

                <button
                  onClick={() => onSendToRcor(item.rcorPreset)}
                  className="py-2 px-3 bg-slate-800 hover:bg-slate-700 text-amber-300 font-semibold text-xs rounded-lg transition-colors border border-slate-700 flex items-center gap-1.5 shrink-0"
                  title="Edit lebih lanjut di RCOR Studio"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Buka di RCOR</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
