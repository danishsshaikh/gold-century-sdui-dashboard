export type FeatureFlags = Record<string, boolean>;

export type SDUIComponentNode<TData = unknown> = {
  id?: string;
  type: string;
  feature_flag?: string;
  data: TData;
};

export type SDUIScreen = {
  screen_id: string;
  version: string;
  feature_flags: FeatureFlags;
  components: SDUIComponentNode[];
};

export type SDUIResponse = {
  screen: SDUIScreen;
};

export type LiveGoldRatePayload = {
  event: 'gold_rate_updated';
  data: {
    new_price: string;
    change: string;
    updated_at: string;
  };
};

export type SDUIRenderContext = {
  featureFlags: FeatureFlags;
  liveGoldRate?: LiveGoldRatePayload['data'] | null;
  emitAnalytics: (eventName: string, payload?: Record<string, unknown>) => void;
  navigate?: (route: string) => void;
};

export type HeaderData = {
  greeting: string;
  user_name: string;
  profile_icon?: string;
  notification_icon?: string;
};

export type GoldRateBannerData = {
  title: string;
  price: string;
  change: string;
  updated_at: string;
  cta_text: string;
  purity_badge?: string;
  refresh_seconds?: number;
};

export type InvestmentCardItem = {
  title: string;
  description: string;
  icon: string;
  cta: string;
  feature_flag?: string;
};

export type InvestmentCardsData = {
  title: string;
  items: InvestmentCardItem[];
};

export type BannerCarouselItem = {
  id: string;
  image?: string;
  title: string;
  subtitle: string;
  cta?: string;
  redirect_url: string;
};

export type BannerCarouselData = {
  auto_scroll_ms?: number;
  items: BannerCarouselItem[];
};

export type RecommendedProduct = {
  id: string;
  title: string;
  image?: string;
  returns: string;
  risk_label: string;
  cta: string;
};

export type RecommendedProductsData = {
  title: string;
  items: RecommendedProduct[];
};

export type DynamicFormField =
  | {
      id: string;
      type: 'input';
      label: string;
      placeholder: string;
      keyboard_type?: 'numeric' | 'default';
    }
  | {
      id: string;
      type: 'dropdown';
      label: string;
      options: string[];
    };

export type DynamicFormData = {
  title: string;
  subtitle?: string;
  fields: DynamicFormField[];
  cta: string;
  annual_return_rate: number;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type FAQSectionData = {
  title: string;
  items: FAQItem[];
};

export type StickyCTAData = {
  text: string;
  redirect_url?: string;
};

export type PriceTrendChartData = {
  title: string;
  range_label: string;
  change_label: string;
  selected_range: string;
  ranges: string[];
  points: number[];
  tooltip?: {
    date: string;
    price: string;
  };
};

export type BottomNavItem = {
  label: string;
  icon: string;
  active?: boolean;
};

export type BottomNavData = {
  items: BottomNavItem[];
};
