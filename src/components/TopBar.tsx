import React from 'react';
import { Bell, Volume2, VolumeX, Sparkles, Cpu, Scale, Terminal, CheckCircle2, Film } from 'lucide-react';

interface TopBarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  unreadAlertCount: number;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  onOpenQuickOpportunity: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  setActiveTab,
  unreadAlertCount,
  soundEnabled,
  setSoundEnabled,
  onOpenQuickOpportunity,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 transition-colors">
      {/* Primary Top Bar Row */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#dashboard"
          onClick={(e) => {
            e.preventDefault();
            setActiveTab('proses-awal');
          }}
          className="text-lg md:text-xl font-bold tracking-tight text-white flex items-center gap-2 whitespace-nowrap shrink-0"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
          Affiliatren<span className="text-emerald-400">AI</span>
        </a>

        {/* Zone 2: Navigation Links (Scrollable on tablet/mobile, clean single-line) */}
        <nav className="flex items-center gap-4 lg:gap-5 text-xs lg:text-sm font-medium text-slate-300 overflow-x-auto py-1 scrollbar-none">
          <button
            onClick={() => setActiveTab('proses-awal')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors flex items-center gap-1.5 ${
              activeTab === 'proses-awal' ? 'text-emerald-400 font-bold border-b-2 border-emerald-400' : 'hover:text-emerald-300 text-emerald-400/90'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Proses Awal (4 Fondasi)</span>
          </button>

          <button
            onClick={() => setActiveTab('viral-video-prompt')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors flex items-center gap-1.5 ${
              activeTab === 'viral-video-prompt' ? 'text-rose-400 font-bold border-b-2 border-rose-400' : 'hover:text-rose-300 text-rose-300'
            }`}
          >
            <Film className="w-3.5 h-3.5 text-rose-400" />
            <span>Prompt Video Viral</span>
          </button>

          <button
            onClick={() => setActiveTab('explorer')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
              activeTab === 'explorer' ? 'text-emerald-400 font-semibold border-b-2 border-emerald-400' : 'hover:text-white'
            }`}
          >
            Katalog Tren
          </button>

          <button
            onClick={() => setActiveTab('mandor-orchestrator')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors flex items-center gap-1.5 ${
              activeTab === 'mandor-orchestrator' ? 'text-indigo-400 font-semibold border-b-2 border-indigo-400' : 'hover:text-white text-indigo-300'
            }`}
          >
            <Cpu className="w-3.5 h-3.5 text-indigo-400" />
            <span>Mandor & Batch 1.000</span>
          </button>

          <button
            onClick={() => setActiveTab('council-audit')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors flex items-center gap-1.5 ${
              activeTab === 'council-audit' ? 'text-sky-400 font-semibold border-b-2 border-sky-400' : 'hover:text-white'
            }`}
          >
            <Scale className="w-3.5 h-3.5 text-sky-400" />
            <span>Council 99%</span>
          </button>

          <button
            onClick={() => setActiveTab('rcor-prompter')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors flex items-center gap-1.5 ${
              activeTab === 'rcor-prompter' ? 'text-amber-400 font-semibold border-b-2 border-amber-400' : 'hover:text-white'
            }`}
          >
            <Terminal className="w-3.5 h-3.5 text-amber-400" />
            <span>RCOR Studio</span>
          </button>

          <button
            onClick={() => setActiveTab('dashboard-10m')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
              activeTab === 'dashboard-10m' ? 'text-emerald-400 font-semibold border-b-2 border-emerald-400' : 'hover:text-white'
            }`}
          >
            Target 10Jt/Bln
          </button>

          <button
            onClick={() => setActiveTab('radar')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors relative ${
              activeTab === 'radar' ? 'text-emerald-400 font-semibold border-b-2 border-emerald-400' : 'hover:text-white'
            }`}
          >
            Radar Peluang
            {unreadAlertCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 text-[9px] bg-emerald-500 text-slate-950 font-bold rounded-full">
                {unreadAlertCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('competitor')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
              activeTab === 'competitor' ? 'text-emerald-400 font-semibold border-b-2 border-emerald-400' : 'hover:text-white'
            }`}
          >
            Kompetitor
          </button>

          <button
            onClick={() => setActiveTab('media-downloader')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
              activeTab === 'media-downloader' ? 'text-emerald-400 font-semibold border-b-2 border-emerald-400' : 'hover:text-white'
            }`}
          >
            Unduh Media
          </button>

          <button
            onClick={() => setActiveTab('api-sync')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
              activeTab === 'api-sync' ? 'text-emerald-400 font-semibold border-b-2 border-emerald-400' : 'hover:text-white'
            }`}
          >
            API
          </button>
        </nav>

        {/* Zone 3: 1 primary action + alert controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            title={soundEnabled ? 'Suara notifikasi aktif' : 'Suara notifikasi mati'}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            aria-label="Toggle Sound"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setActiveTab('radar')}
            className="relative p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            aria-label="Lihat Notifikasi Peluang"
          >
            <Bell className="w-4 h-4" />
            {unreadAlertCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-400"></span>
            )}
          </button>

          <button
            onClick={onOpenQuickOpportunity}
            className="px-3 py-1.5 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-all shadow-sm flex items-center gap-1.5 whitespace-nowrap shrink-0 active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Pindai Tren AI</span>
          </button>
        </div>
      </div>
    </header>
  );
};
