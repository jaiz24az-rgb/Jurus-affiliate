export type Platform = 'shopee' | 'tiktok' | 'tokopedia';

export interface CompetitorData {
  shopName: string;
  platform: Platform;
  price: number;
  salesCount: number;
  discountStrategy: string;
  videoCount: number;
  strengths: string;
  weaknesses: string;
}

export interface PricePoint {
  date: string;
  price: number;
}

export interface MediaAsset {
  id: string;
  title: string;
  type: 'image' | 'video_hook' | 'banner';
  url: string;
  aspectRatio: '1:1' | '16:9' | '9:16' | '4:3';
  fileSize: string;
  resolution: string;
}

export interface AffiliateProduct {
  id: string;
  title: string;
  category: 'Kecantikan & Skincare' | 'Elektronik & Gadget' | 'Peralatan Rumah' | 'Fashion & Aksesoris' | 'Makanan & Minuman';
  platform: Platform;
  originalPrice: number;
  price: number;
  commissionRate: number; // percentage, e.g. 15 for 15%
  commissionPerSale: number; // in IDR
  dailySalesVelocity: number; // units sold per day
  estimatedDailyProfit: number; // in IDR
  monthlyPotential: number; // in IDR
  targetDailySalesToHit10M: number; // how many units needed daily to make >10M/month with this product alone
  trendScore: number; // 0-100
  trendVelocityPercent: number; // e.g. +42%
  rating: number;
  reviewsCount: number;
  stockLevel: number;
  inWatchlist: boolean;
  imageUrl: string;
  affiliateUrl: string;
  sellerName: string;
  sellerCity: string;
  isFlashSale: boolean;
  commissionSurge: boolean; // special limited high-rate commission
  description: string;
  priceHistory: PricePoint[];
  competitors: CompetitorData[];
  mediaAssets: MediaAsset[];
  marketingAngles: string[];
}

export interface OpportunityAlert {
  id: string;
  timestamp: string;
  type: 'price_drop' | 'commission_surge' | 'viral_spike' | 'stock_low';
  productId: string;
  productTitle: string;
  platform: Platform;
  headline: string;
  detail: string;
  potentialProfitImpact: string;
  isRead: boolean;
  soundPlayed?: boolean;
  affiliateUrl?: string;
  productImage?: string;
  price?: number;
  commissionRate?: number;
  commissionPerSale?: number;
}

export interface DailyEarningRecord {
  date: string;
  shopeeAmount: number;
  tiktokAmount: number;
  tokopediaAmount: number;
  totalAmount: number;
  ordersCount: number;
  conversionRate: number;
  status: 'Cair' | 'Dalam Proses' | 'Pending Validasi';
}

export interface SyncWebhookLog {
  id: string;
  timestamp: string;
  targetPlatform: string;
  status: 'SUCCESS' | 'FAILED' | 'PENDING';
  itemsSynced: number;
  payloadType: string;
  responseCode: number;
}

export interface ApiSyncConfig {
  apiKey: string;
  secretToken: string;
  webhookUrl: string;
  autoSyncEnabled: boolean;
  syncIntervalMinutes: number;
  connectedPlatforms: {
    shopee: boolean;
    tiktok: boolean;
    tokopedia: boolean;
    woocommerce: boolean;
    telegramBot: boolean;
  };
}

// Mandor Digital & Specialist Sub-Agents
export type SubAgentRole = 'researcher' | 'copywriter' | 'visual_artist' | 'compliance_guard' | 'publisher';

export interface SubAgent {
  id: string;
  name: string;
  role: SubAgentRole;
  roleLabel: string;
  description: string;
  status: 'IDLE' | 'PROCESSING' | 'VALIDATING' | 'DONE';
  assignedTasksCount: number;
  completedTasksCount: number;
  accuracyRate: number; // e.g. 98.7%
}

// Batch 1000 Content Production Item
export interface BatchContentItem {
  id: string;
  batchNumber: number;
  productId: string;
  productTitle: string;
  platform: Platform;
  hookThreeSeconds: string;
  contentAngle: string;
  videoFormat: 'Reel 9:16' | 'Shopee Video 9:16' | 'Tokopedia Feed 1:1' | 'Carousel 4:5';
  status: 'QUEUED' | 'GENERATING' | 'COUNCIL_REVIEW' | 'READY_SCHEDULE' | 'PUBLISHED';
  scheduledDripTime: string;
  antiShadowbanJitterSeconds: number; // random jitter to prevent algorithmic shadowban
  hashEntropy: string; // unique visual/metadata signature
  caption: string;
  hashtags: string[];
}

// Council Anti-Halusinasi (3-Agent Check & Balance Loop)
export interface CouncilReviewResult {
  drafterDraft: string;
  drafterModel: string;
  validatorCritique: string[];
  validatorModel: string;
  chiefAuditorConsensus: string;
  accuracyScore: number; // 99%
  complianceSafe: boolean;
  antiShadowbanSafe: boolean;
  auditTimestamp: string;
}

// RCOR Prompting Framework Structure
export interface RcorPromptData {
  role: string;
  context: string;
  task: string;
  output: string;
  reference?: string;
  targetPlatform?: Platform;
}

// 4 Fondasi Proses Awal (Insight, Leads, Closing, Anti-Boncos)
export interface AwarenessStage {
  stage: 'Unaware' | 'Problem Aware' | 'Solution Aware' | 'Most Aware';
  audienceState: string;
  hookAngle: string;
  contentExample: string;
}

export interface ObjectionKiller {
  doubt: string;
  scriptResponse: string;
}

export interface InitialProcessStrategy {
  productId: string;
  productTitle: string;
  isCalibrated: boolean;
  lastUpdated: string;
  
  // Pilar 1: Insight & Framework Digital Marketing
  marketingFramework: {
    coreAngle: string;
    targetPersona: string;
    valueProposition: string;
    awarenessStages: AwarenessStage[];
    channelAllocation: { platform: string; percent: number; format: string }[];
  };

  // Pilar 2: Strategi Mendatangkan Leads Setiap Hari
  dailyLeads: {
    dailyTargetLeads: number;
    organicFypEngine: string;
    bioLinkMagnet: string;
    broadcastBridge: string;
    goldenPostingHours: string[];
    viralCommentTriggers: string[];
  };

  // Pilar 3: Cara Meningkatkan Closing Lebih Stabil
  stableClosing: {
    targetConversionRate: number; // e.g. 3.8%
    keranjangKuningCta: string;
    pinnedCommentMastery: string;
    urgencyScarcityHook: string;
    objectionKillers: ObjectionKiller[];
  };

  // Pilar 4: Edukasi Kontrol Biaya Iklan Agar Tidak Boncos
  antiBoncos: {
    productPrice: number;
    commissionRate: number;
    commissionAmount: number;
    targetDailyProfit: number;
    dailyAdBudgetCap: number;
    maxCpaPerSale: number;
    targetBreakevenRoas: number;
    maxRecommendedCpc: number;
    goldenRules: string[];
    isSafeToRunAds: boolean;
  };
}

// Viral Video Prompt Studio
export interface ViralVideoScene {
  timeRange: string;
  phaseLabel: string;
  visualPrompt: string;
  cameraMotion: string;
  onScreenText: string;
  voiceoverId: string;
  sfxCue: string;
}

export interface ViralVideoPromptBlueprint {
  title: string;
  style: string;
  platform: string;
  duration: string;
  masterAiVideoPrompt: string;
  negativePrompt: string;
  scenes: ViralVideoScene[];
  hookVariations: string[];
  caption: string;
  hashtags: string[];
  bgmRecommendation: string;
}


