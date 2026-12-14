import React, { useState, useEffect } from 'react';
import { TopBar } from './components/TopBar';
import { TrendExplorer } from './components/TrendExplorer';
import { DashboardRevenue10M } from './components/DashboardRevenue10M';
import { CompetitorSpy } from './components/CompetitorSpy';
import { OpportunityRadar } from './components/OpportunityRadar';
import { MediaDownloaderHub } from './components/MediaDownloaderHub';
import { ApiSyncHub } from './components/ApiSyncHub';
import { MandorProductionHub } from './components/MandorProductionHub';
import { CouncilCheckAndBalance } from './components/CouncilCheckAndBalance';
import { RcorPromptStudio } from './components/RcorPromptStudio';
import { InitialSyncWorkflow } from './components/InitialSyncWorkflow';
import { ViralVideoPromptStudio } from './components/ViralVideoPromptStudio';
import { MediaModal } from './components/MediaModal';
import { AiScriptModal } from './components/AiScriptModal';
import { OpportunityToast } from './components/OpportunityToast';
import { INITIAL_PRODUCTS, INITIAL_EARNINGS, INITIAL_ALERTS } from './data/mockProducts';
import { getInitialStrategyPreset } from './data/initialProcessPresets';
import { AffiliateProduct, OpportunityAlert, InitialProcessStrategy, RcorPromptData } from './types/affiliate';
import { playOpportunityChime } from './utils/formatters';

export default function App() {
  const [products, setProducts] = useState<AffiliateProduct[]>(INITIAL_PRODUCTS);
  const [earnings, setEarnings] = useState(INITIAL_EARNINGS);
  const [alerts, setAlerts] = useState<OpportunityAlert[]>(INITIAL_ALERTS);
  const [activeTab, setActiveTab] = useState<string>('proses-awal');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [councilAuditScript, setCouncilAuditScript] = useState<string | undefined>(undefined);
  const [rcorExternalPreset, setRcorExternalPreset] = useState<RcorPromptData | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<AffiliateProduct>(INITIAL_PRODUCTS[0]);
  const [initialStrategy, setInitialStrategy] = useState<InitialProcessStrategy>(() =>
    getInitialStrategyPreset(INITIAL_PRODUCTS[0])
  );

  // Modal states
  const [mediaModalProduct, setMediaModalProduct] = useState<AffiliateProduct | null>(null);
  const [aiScriptModalProduct, setAiScriptModalProduct] = useState<AffiliateProduct | null>(null);
  const [activeToastAlert, setActiveToastAlert] = useState<OpportunityAlert | null>(null);

  const unreadAlertCount = alerts.filter((a) => !a.isRead).length;

  const handleToggleWatchlist = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, inWatchlist: !p.inWatchlist } : p))
    );
  };

  const handleMarkAsRead = (alertId: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, isRead: true } : a))
    );
  };

  const handleSimulateNewOpportunity = () => {
    // Pick random product
    const randomProduct = products[Math.floor(Math.random() * products.length)];
    const randomTypes = ['commission_surge', 'price_drop', 'viral_spike'] as const;
    const type = randomTypes[Math.floor(Math.random() * randomTypes.length)];

    let headline = '';
    let detail = '';
    let impact = '';

    if (type === 'commission_surge') {
      headline = `Komisi ${randomProduct.title.slice(0, 32)}... Naik Jadi ${randomProduct.commissionRate + 4}%!`;
      detail = `Seller mengaktifkan bonus insentif affiliate dadakan. Potensi cuan tambahan +Rp 5.200 per transaksi!`;
      impact = '+Rp 1.150.000 / hari';
    } else if (type === 'price_drop') {
      const discountPrice = Math.round(randomProduct.price * 0.85);
      headline = `Flash Sale Instan: Turun Jadi Rp ${discountPrice.toLocaleString('id-ID')}!`;
      detail = `Celah konversi tinggi karena harga toko kita sekarang lebih murah 15% dibanding kompetitor.`;
      impact = '+Rp 1.450.000 / hari';
    } else {
      headline = `Lonjakan FYP TikTok +165% untuk Kategori ${randomProduct.category}!`;
      detail = `Pencarian kata kunci melonjak drastis dalam 2 jam terakhir. Waktu terbaik untuk mengunggah video review.`;
      impact = '+Rp 920.000 / hari';
    }

    const newAlert: OpportunityAlert = {
      id: `alert-${Date.now()}`,
      timestamp: 'Baru saja',
      type,
      productId: randomProduct.id,
      productTitle: randomProduct.title,
      platform: randomProduct.platform,
      headline,
      detail,
      potentialProfitImpact: impact,
      isRead: false,
      affiliateUrl: randomProduct.affiliateUrl,
      productImage: randomProduct.imageUrl,
      price: randomProduct.price,
      commissionRate: randomProduct.commissionRate,
      commissionPerSale: randomProduct.commissionPerSale,
    };

    setAlerts((prev) => [newAlert, ...prev]);
    setActiveToastAlert(newAlert);

    if (soundEnabled) {
      playOpportunityChime();
    }

    if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      try {
        new Notification(headline, {
          body: detail,
        });
      } catch (e) {
        // ignore
      }
    }
  };

  // Periodic automatic simulated real-time market pulse (every 60s)
  useEffect(() => {
    const timer = setInterval(() => {
      // 30% chance to trigger subtle alert simulation
      if (Math.random() > 0.6) {
        handleSimulateNewOpportunity();
      }
    }, 60000);

    return () => clearInterval(timer);
  }, [products, soundEnabled]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Bar Navigation */}
      <TopBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        unreadAlertCount={unreadAlertCount}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        onOpenQuickOpportunity={handleSimulateNewOpportunity}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-6 md:py-8">
        {activeTab === 'proses-awal' && (
          <InitialSyncWorkflow
            products={products}
            selectedProduct={selectedProduct}
            onSelectProduct={setSelectedProduct}
            onNavigateToMandor={(strat) => {
              setInitialStrategy(strat);
              setActiveTab('mandor-orchestrator');
            }}
            onNavigateToCouncil={(script, prod) => {
              setCouncilAuditScript(script);
              setSelectedProduct(prod);
              setActiveTab('council-audit');
            }}
            onNavigateToDashboard={() => setActiveTab('dashboard-10m')}
          />
        )}

        {activeTab === 'explorer' && (
          <TrendExplorer
            products={products}
            onSelectProductForCompetitor={(prod) => {
              setSelectedProduct(prod);
              setActiveTab('competitor');
            }}
            onOpenMediaModal={(prod) => setMediaModalProduct(prod)}
            onOpenAiScript={(prod) => setAiScriptModalProduct(prod)}
            onToggleWatchlist={handleToggleWatchlist}
            onTriggerOpportunityScan={handleSimulateNewOpportunity}
            onNavigateToInitialWorkflow={() => setActiveTab('proses-awal')}
          />
        )}

        {activeTab === 'mandor-orchestrator' && (
          <MandorProductionHub
            products={products}
            selectedProduct={selectedProduct}
            onSelectProduct={setSelectedProduct}
            initialStrategy={initialStrategy}
            onNavigateToInitialWorkflow={() => setActiveTab('proses-awal')}
            onOpenCouncilAudit={(script, prod) => {
              setCouncilAuditScript(script);
              setSelectedProduct(prod);
              setActiveTab('council-audit');
            }}
          />
        )}

        {activeTab === 'council-audit' && (
          <CouncilCheckAndBalance
            products={products}
            selectedProduct={selectedProduct}
            onSelectProduct={setSelectedProduct}
            initialDraftScript={councilAuditScript}
          />
        )}

        {activeTab === 'viral-video-prompt' && (
          <ViralVideoPromptStudio
            products={products}
            selectedProduct={selectedProduct}
            onSelectProduct={setSelectedProduct}
            onSendToCouncil={(script, prod) => {
              setCouncilAuditScript(script);
              setSelectedProduct(prod);
              setActiveTab('council-audit');
            }}
            onSendToRcor={(preset) => {
              setRcorExternalPreset(preset);
              setActiveTab('rcor-prompter');
            }}
          />
        )}

        {activeTab === 'rcor-prompter' && (
          <RcorPromptStudio
            products={products}
            selectedProduct={selectedProduct}
            onSelectProduct={setSelectedProduct}
            externalPreset={rcorExternalPreset}
          />
        )}

        {activeTab === 'dashboard-10m' && <DashboardRevenue10M earnings={earnings} products={products} />}

        {activeTab === 'competitor' && (
          <CompetitorSpy
            products={products}
            selectedProduct={selectedProduct}
            onSelectProduct={setSelectedProduct}
          />
        )}

        {activeTab === 'radar' && (
          <OpportunityRadar
            alerts={alerts}
            products={products}
            soundEnabled={soundEnabled}
            setSoundEnabled={setSoundEnabled}
            onSimulateNewOpportunity={handleSimulateNewOpportunity}
            onMarkAsRead={handleMarkAsRead}
            onOpenMediaModal={(prod) => setMediaModalProduct(prod)}
            onOpenAiScript={(prod) => setAiScriptModalProduct(prod)}
            onSelectProductForCompetitor={(prod) => {
              setSelectedProduct(prod);
              setActiveTab('competitor');
            }}
          />
        )}

        {activeTab === 'media-downloader' && (
          <MediaDownloaderHub
            products={products}
            selectedProduct={selectedProduct}
            onSelectProduct={setSelectedProduct}
          />
        )}

        {activeTab === 'api-sync' && <ApiSyncHub />}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 px-4 md:px-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-400">Affiliatren AI Engine</span>
            <span aria-hidden="true">·</span>
            <span>Shopee, TikTok Shop, & Tokopedia Affiliate Intelligence Platform</span>
          </div>
          <div>Target Roadmap: Rp 10.000.000+/Bulan Konsisten · Real-time Push & Media Hub</div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <MediaModal
        product={mediaModalProduct}
        onClose={() => setMediaModalProduct(null)}
      />

      <AiScriptModal
        product={aiScriptModalProduct}
        onClose={() => setAiScriptModalProduct(null)}
      />

      {/* Real-time Floating Opportunity Alert Toast */}
      <OpportunityToast
        alert={activeToastAlert}
        onClose={() => setActiveToastAlert(null)}
        onViewDetails={(a) => {
          setActiveToastAlert(null);
          setActiveTab('radar');
        }}
      />
    </div>
  );
}
