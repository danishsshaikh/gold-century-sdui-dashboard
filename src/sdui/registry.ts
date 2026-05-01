import type { ComponentType } from 'react';
import {
  BannerCarousel,
  BottomNav,
  DynamicForm,
  FAQSection,
  GoldRateBanner,
  HeaderSection,
  InvestmentCards,
  PriceTrendChart,
  RecommendedProducts,
  StickyCTA,
} from './components';
import type { SDUIRenderContext } from './types';

export type RegisteredComponentProps = {
  data: unknown;
  context: SDUIRenderContext;
};

export const componentRegistry: Record<
  string,
  ComponentType<RegisteredComponentProps>
> = {
  banner_carousel: BannerCarousel as ComponentType<RegisteredComponentProps>,
  bottom_nav: BottomNav as ComponentType<RegisteredComponentProps>,
  dynamic_form: DynamicForm as ComponentType<RegisteredComponentProps>,
  faq_section: FAQSection as ComponentType<RegisteredComponentProps>,
  gold_rate_banner: GoldRateBanner as ComponentType<RegisteredComponentProps>,
  header: HeaderSection as ComponentType<RegisteredComponentProps>,
  investment_cards: InvestmentCards as ComponentType<RegisteredComponentProps>,
  price_trend_chart: PriceTrendChart as ComponentType<RegisteredComponentProps>,
  recommended_products: RecommendedProducts as ComponentType<RegisteredComponentProps>,
  sticky_cta: StickyCTA as ComponentType<RegisteredComponentProps>,
};
