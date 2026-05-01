import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  ImageSourcePropType,
  GestureResponderEvent,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import RNLinearGradient from 'react-native-linear-gradient';
import Svg, { Circle, G, Path } from 'react-native-svg';
import { colors, shadow, spacing } from './theme';
import type {
  BannerCarouselData,
  BottomNavData,
  DynamicFormData,
  FAQSectionData,
  GoldRateBannerData,
  HeaderData,
  InvestmentCardsData,
  PriceTrendChartData,
  RecommendedProductsData,
  SDUIRenderContext,
  StickyCTAData,
} from './types';

const { width: windowWidth } = Dimensions.get('window');
const contentWidth = windowWidth - spacing.screenX * 2;
const goldBarImage = require('../assets/images/goldbar.png');
const upiImage = require('../assets/images/UPI.png');
const localImageTokens: Record<string, ImageSourcePropType> = {
  'asset://goldbar': goldBarImage,
  'asset://upi': upiImage,
  gold: goldBarImage,
  upi: upiImage,
};

type RendererProps<T> = {
  data: T;
  context: SDUIRenderContext;
};

function isEnabled(
  featureFlag: string | undefined,
  context: SDUIRenderContext,
) {
  return featureFlag ? context.featureFlags[featureFlag] !== false : true;
}

function resolveImageSource(value?: string): ImageSourcePropType | undefined {
  if (!value) {
    return undefined;
  }

  if (localImageTokens[value]) {
    return localImageTokens[value];
  }

  if (value.startsWith('http://') || value.startsWith('https://')) {
    return { uri: value };
  }

  return undefined;
}

function GoldBars({
  compact = false,
  tiny = false,
  hero = false,
}: {
  compact?: boolean;
  tiny?: boolean;
  hero?: boolean;
}) {
  const style = tiny
    ? styles.goldImageTiny
    : compact
      ? styles.goldImageCompact
      : hero
        ? styles.goldImageHero
        : styles.goldImage;

  return <Image resizeMode="contain" source={goldBarImage} style={style} />;
}

function LogoLockup({ small = false }: { small?: boolean }) {
  return (
    <View style={styles.logoLockup}>
      <GoldBars tiny={small} />
      <View style={styles.logoDivider} />
      <View>
        <Text style={[styles.logoText, small ? styles.logoTextSmall : null]}>
          Gold
        </Text>
        <Text style={[styles.logoText, small ? styles.logoTextSmall : null]}>
          Century
        </Text>
      </View>
    </View>
  );
}

function RoundIcon({
  label,
  size = 34,
  active = false,
  color,
}: {
  label: string;
  size?: number;
  active?: boolean;
  color?: string;
}) {
  const iconColor = color || (active ? colors.gold : colors.goldLight);

  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      {label === 'home' ? (
        <Path
          d="M5 15.4 16 6l11 9.4-2.3 2.5-1.6-1.4V27h-5.6v-7.2h-3V27H8.9V16.5l-1.6 1.4L5 15.4Z"
          fill={iconColor}
        />
      ) : null}
      {label === 'profile' ? (
        <G fill={iconColor}>
          <Circle cx="16" cy="10" r="5.2" />
          <Path d="M7.6 27c.7-5.1 3.6-8.1 8.4-8.1s7.7 3 8.4 8.1H7.6Z" />
        </G>
      ) : null}
      {label === 'wallet' ? (
        <G fill={iconColor}>
          <Path d="M5 9.4c0-2.1 1.5-3.4 3.8-3.4H25v4H9.3c-.9 0-1.4.4-1.4 1.1s.5 1.1 1.4 1.1H27v13.2H7.8c-1.8 0-2.8-1-2.8-2.8V9.4Z" />
          <Path d="M21 16h6v5.5h-6c-1.7 0-2.8-1.1-2.8-2.8S19.3 16 21 16Zm.4 2.1a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6Z" />
        </G>
      ) : null}
      {label === 'buy' || label === 'sell' ? (
        <G fill={iconColor}>
          <Path d="M8 22h16v3H8zM10 16h4v4h-4zM18 16h4v4h-4zM14 9h4v5h-4z" />
          <Path
            d={label === 'buy' ? 'M16 3 11 8h10L16 3Z' : 'M16 3l5 5H11l5-5Z'}
          />
          <Circle cx="7" cy="12" r="1.4" />
          <Circle cx="25" cy="12" r="1.4" />
        </G>
      ) : null}
    </Svg>
  );
}

function SchemaIcon({
  name,
  size = 36,
  color = colors.goldLight,
  imageStyle,
}: {
  name?: string;
  size?: number;
  color?: string;
  imageStyle?: object;
}) {
  const source = resolveImageSource(name);

  if (source) {
    return (
      <Image
        resizeMode="contain"
        source={source}
        style={[{ height: size, width: size }, imageStyle]}
      />
    );
  }

  if (name === 'bell') {
    return <BellIcon color={color} size={size} />;
  }

  return <RoundIcon color={color} label={name || 'profile'} size={size} />;
}

function BellIcon({
  color = colors.goldLight,
  size = 34,
}: {
  color?: string;
  size?: number;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 34 34">
      <Path
        d="M10 25h15c-2-2.4-2.4-5.3-2.4-9.1 0-4.8-2.5-7.8-6.2-7.8s-6.2 3-6.2 7.8c0 3.8-.4 6.7-2.4 9.1H10Z"
        fill={color}
      />
      <Path
        d="M14 27.2c.7 1.7 1.8 2.6 3.4 2.6s2.8-.9 3.4-2.6H14Z"
        fill={color}
      />
      <Circle cx="24.5" cy="7.5" r="4.3" fill={colors.text} />
    </Svg>
  );
}

function PartnerSeal() {
  return (
    <Svg width={42} height={42} viewBox="0 0 42 42">
      <Circle
        cx="21"
        cy="21"
        r="19"
        fill="none"
        stroke="#1A1710"
        strokeWidth="1.4"
      />
      <Circle
        cx="21"
        cy="21"
        r="9"
        fill="none"
        stroke="#1A1710"
        strokeWidth="1.2"
      />
      {Array.from({ length: 10 }).map((_, index) => {
        const angle = (index / 10) * Math.PI * 2;
        const x = 21 + Math.cos(angle) * 14.2;
        const y = 21 + Math.sin(angle) * 14.2;

        return <Circle key={index} cx={x} cy={y} r="1.5" fill="#1A1710" />;
      })}
    </Svg>
  );
}

function BuyGoldMark() {
  return (
    <Svg width={38} height={27} viewBox="0 0 72 48">
      <G fill="#FFFFFF">
        <Path d="M13 31h19l5 10H8l5-10Z" />
        <Path d="M39 31h19l5 10H34l5-10Z" opacity="0.96" />
        <Path d="M25 17h20l5 10H20l5-10Z" opacity="0.98" />
        <Path d="M18 5h4v6h6v4h-6v6h-4v-6h-6v-4h6V5Z" />
        <Path d="M56 4h3v5h5v3h-5v5h-3v-5h-5V9h5V4Z" />
        <Circle cx="28" cy="9" r="2" opacity="0.9" />
      </G>
    </Svg>
  );
}

function ChevronIcon({ open = false }: { open?: boolean }) {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24">
      <Path
        d={open ? 'M7 14l5-5 5 5' : 'M7 10l5 5 5-5'}
        fill="none"
        stroke="#E6C679"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.4}
      />
    </Svg>
  );
}

function PlusIcon() {
  return (
    <Svg width={15} height={15} viewBox="0 0 24 24">
      <Path
        d="M12 5v14M5 12h14"
        fill="none"
        stroke="#E6C679"
        strokeLinecap="round"
        strokeWidth={2.4}
      />
    </Svg>
  );
}

const rangeProfiles: Record<
  string,
  { spanDays: number; scale: number; lift: number }
> = {
  '1M': { spanDays: 30, scale: 0.72, lift: 6 },
  '3M': { spanDays: 90, scale: 1, lift: 0 },
  '6M': { spanDays: 180, scale: 0.92, lift: 10 },
  '1Y': { spanDays: 365, scale: 0.82, lift: 18 },
  '3Y': { spanDays: 1095, scale: 1.08, lift: 4 },
};

function getRangeProfile(range: string) {
  return rangeProfiles[range] || rangeProfiles['3M'];
}

function buildRangePoints(points: number[], range: string) {
  const profile = getRangeProfile(range);

  return points.map((point, index) => {
    const wave = Math.sin((index + 1) * (range === '1M' ? 0.9 : 0.54)) * 5;
    const longTrend = range === '1Y' || range === '3Y' ? index * 0.9 : 0;

    return Math.max(
      8,
      Math.round(point * profile.scale + profile.lift + wave + longTrend),
    );
  });
}

function formatChartDate(
  range: string,
  selectedIndex: number,
  pointCount: number,
) {
  const profile = getRangeProfile(range);
  const start = new Date(2022, 1, 19);
  const progress = pointCount > 1 ? selectedIndex / (pointCount - 1) : 0;
  const date = new Date(start);
  date.setDate(start.getDate() + Math.round(progress * profile.spanDays));

  return date.toLocaleDateString('en-GB');
}

function formatGoldPrice(value: number, range: string) {
  const profile = getRangeProfile(range);
  const price = 4880 + value * 6.9 + profile.lift * 4.2;

  return `₹${price.toLocaleString('en-IN', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  })}`;
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function HeroBannerVisual({ image }: { image?: string }) {
  const source = resolveImageSource(image);

  if (source) {
    return (
      <Image
        resizeMode="contain"
        source={source}
        style={styles.heroBannerImage}
      />
    );
  }

  return <GoldBars hero />;
}

export function HeaderSection({ data }: RendererProps<HeaderData>) {
  return (
    <View style={styles.header}>
      <TouchableOpacity accessibilityRole="button" style={styles.backButton}>
        <SchemaIcon color="#10100F" name={data.profile_icon} size={21} />
      </TouchableOpacity>
      <LogoLockup small />
      <TouchableOpacity accessibilityRole="button" style={styles.bellButton}>
        <SchemaIcon name={data.notification_icon} size={34} />
      </TouchableOpacity>
      <Text style={styles.hiddenMeta}>
        {data.greeting} {data.user_name}
      </Text>
    </View>
  );
}

export function GoldRateBanner({
  data,
  context,
}: RendererProps<GoldRateBannerData>) {
  const pulse = useRef(new Animated.Value(0)).current;
  const display = context.liveGoldRate
    ? {
        price: context.liveGoldRate.new_price,
        change: context.liveGoldRate.change,
        updated_at: context.liveGoldRate.updated_at,
      }
    : data;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          duration: 850,
          toValue: 1,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          duration: 850,
          toValue: 0,
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [pulse]);

  const scale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.55],
  });

  return (
    <View style={styles.liveCard}>
      <View style={styles.liveTop}>
        <View style={styles.liveRow}>
          <View style={styles.liveDotWrap}>
            <Animated.View
              style={[styles.livePulse, { transform: [{ scale }] }]}
            />
            <View style={styles.liveDot} />
          </View>
          <Text style={styles.liveText}>Live Price</Text>
        </View>
        <Text style={styles.refreshText}>Updated {display.updated_at}</Text>
      </View>
      <View style={styles.liveBody}>
        <View style={styles.liveCopy}>
          <Text style={styles.livePrice}>{display.price}</Text>
          <Text style={styles.liveLabel}>{data.title}</Text>
          {data.purity_badge ? (
            <View style={styles.purityBadge}>
              <Text style={styles.purityText}>{data.purity_badge}</Text>
            </View>
          ) : null}
        </View>
        <View style={styles.liveGoldVisual}>
          <GoldBars />
        </View>
      </View>
      <View style={styles.liveDivider} />
      <View style={styles.liveFooter}>
        <View>
          <Text style={styles.liveLabel}>Rate movement</Text>
          <Text style={styles.positiveChange}>{display.change}</Text>
        </View>
        <TouchableOpacity
          accessibilityRole="button"
          onPress={() => context.emitAnalytics('gold_rate_cta_pressed')}
          style={styles.smallGoldButton}
        >
          <Text style={styles.smallGoldButtonText}>{data.cta_text}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export function InvestmentCards({
  data,
  context,
}: RendererProps<InvestmentCardsData>) {
  const visibleItems = data.items.filter(item =>
    isEnabled(item.feature_flag, context),
  );

  return (
    <FlatList
      contentContainerStyle={styles.actionGrid}
      data={visibleItems}
      horizontal
      keyExtractor={item => item.title}
      renderItem={({ item }) => (
        <Pressable
          onPress={() =>
            context.emitAnalytics('investment_card_pressed', {
              title: item.title,
            })
          }
          style={styles.actionCard}
        >
          <RNLinearGradient
            colors={['#2A2A2A', '#232323', '#1E1F1F']}
            end={{ x: 1, y: 1 }}
            start={{ x: 0, y: 0 }}
            style={styles.cardGradientFill}
          />
          <View
            style={[
              styles.actionAssetWrap,
              item.icon === 'upi'
                ? styles.actionAssetWrapUpi
                : styles.actionAssetWrapGold,
            ]}
          >
            <SchemaIcon
              imageStyle={
                item.icon === 'upi'
                  ? styles.upiImage
                  : item.icon === 'gold'
                    ? styles.actionGoldImage
                    : undefined
              }
              name={item.icon}
              size={item.icon === 'upi' ? 102 : 58}
            />
          </View>
          <Text style={styles.actionTitle}>{item.title}</Text>
          <View style={styles.actionMetaSlot}>
            {item.description ? (
              <Text numberOfLines={2} style={styles.actionDescription}>
                {item.description}
              </Text>
            ) : null}
          </View>
          <View style={styles.actionFooter}>
            <View style={styles.actionCta}>
              <Text style={styles.actionCtaText}>{item.cta}</Text>
            </View>
          </View>
        </Pressable>
      )}
      showsHorizontalScrollIndicator={false}
    />
  );
}

export function BannerCarousel({
  data,
  context,
}: RendererProps<BannerCarouselData>) {
  const listRef = useRef<FlatList>(null);
  const [page, setPage] = useState(0);

  useEffect(() => {
    if (!data.auto_scroll_ms || data.items.length < 2) {
      return undefined;
    }

    const timer = setInterval(() => {
      setPage(currentPage => {
        const nextPage = (currentPage + 1) % data.items.length;
        listRef.current?.scrollToIndex({ animated: true, index: nextPage });
        return nextPage;
      });
    }, data.auto_scroll_ms);

    return () => clearInterval(timer);
  }, [data.auto_scroll_ms, data.items.length]);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setPage(Math.round(event.nativeEvent.contentOffset.x / contentWidth));
  };

  return (
    <View>
      <FlatList
        ref={listRef}
        data={data.items}
        horizontal
        keyExtractor={item => item.id}
        onScroll={handleScroll}
        pagingEnabled
        renderItem={({ item }) => (
          <Pressable
            onPress={() => {
              context.emitAnalytics('banner_pressed', {
                id: item.id,
                redirect_url: item.redirect_url,
              });
              context.navigate?.(item.redirect_url);
            }}
            style={[styles.heroCard, { width: contentWidth }]}
          >
            <RNLinearGradient
              colors={['#F9E8AD', '#E4BE62', '#C99A35']}
              end={{ x: 1, y: 0.5 }}
              locations={[0, 0.55, 1]}
              start={{ x: 0, y: 0.5 }}
              style={styles.heroGradientFill}
            />
            <View style={styles.partnerSeal}>
              <PartnerSeal />
            </View>
            <View style={styles.heroGoldAsset}>
              <HeroBannerVisual image={item.image} />
            </View>
            <View style={styles.heroCopy}>
              <Text style={styles.heroTitle}>{item.title}</Text>
              <Text style={styles.heroSubtitle}>{item.subtitle}</Text>
            </View>
          </Pressable>
        )}
        scrollEventThrottle={16}
        showsHorizontalScrollIndicator={false}
      />
      {data.items.length > 1 ? (
        <View style={styles.dots}>
          {data.items.map((item, index) => (
            <View
              key={item.id}
              style={[styles.dot, index === page ? styles.dotActive : null]}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
}

export function RecommendedProducts({
  data,
  context,
}: RendererProps<RecommendedProductsData>) {
  return (
    <View style={styles.supportSection}>
      <Text style={styles.supportTitle}>{data.title}</Text>
      <FlatList
        contentContainerStyle={styles.productListContent}
        data={data.items}
        horizontal
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.productCard}>
            {item.image ? (
              <Image
                resizeMode="contain"
                source={{ uri: item.image }}
                style={styles.productImage}
              />
            ) : (
              <GoldBars compact />
            )}
            <View style={styles.productBody}>
              <Text style={styles.productTitle}>{item.title}</Text>
              <Text style={styles.productMeta}>{item.returns}</Text>
              <View style={styles.riskBadge}>
                <Text style={styles.riskBadgeText}>{item.risk_label}</Text>
              </View>
            </View>
            <TouchableOpacity
              accessibilityRole="button"
              onPress={() =>
                context.emitAnalytics('recommended_product_pressed', {
                  id: item.id,
                })
              }
              style={styles.productCtaButton}
            >
              <Text style={styles.productCta}>{item.cta}</Text>
            </TouchableOpacity>
          </View>
        )}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
}

export function DynamicForm({ data, context }: RendererProps<DynamicFormData>) {
  const amountField = data.fields.find(field => field.type === 'input');
  const dropdownField = data.fields.find(field => field.type === 'dropdown');
  const [amount, setAmount] = useState('2100');
  const [duration, setDuration] = useState(
    dropdownField?.type === 'dropdown' ? dropdownField.options[1] : '',
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const projectedReturn = useMemo(() => {
    const numericAmount = Number(amount.replace(/[^0-9.]/g, '')) || 0;
    const months = Number(duration.match(/\d+/)?.[0] || 0);
    const projected =
      numericAmount * (1 + data.annual_return_rate * (months / 12));
    return Math.round(projected).toLocaleString('en-IN');
  }, [amount, data.annual_return_rate, duration]);

  return (
    <View style={styles.formCard}>
      <Text style={styles.supportTitle}>{data.title}</Text>
      {data.subtitle ? (
        <Text style={styles.supportText}>{data.subtitle}</Text>
      ) : null}
      {amountField?.type === 'input' ? (
        <TextInput
          keyboardType={
            amountField.keyboard_type === 'numeric' ? 'numeric' : 'default'
          }
          onChangeText={setAmount}
          placeholder={amountField.placeholder}
          placeholderTextColor="#6D5F45"
          style={styles.formInput}
          value={amount}
        />
      ) : null}
      {dropdownField?.type === 'dropdown' ? (
        <View>
          <TouchableOpacity
            accessibilityRole="button"
            onPress={() => setDropdownOpen(current => !current)}
            style={styles.dropdownButton}
          >
            <Text style={styles.dropdownText}>{duration}</Text>
            <ChevronIcon open={dropdownOpen} />
          </TouchableOpacity>
          {dropdownOpen ? (
            <View style={styles.dropdownMenu}>
              {dropdownField.options.map(option => (
                <TouchableOpacity
                  accessibilityRole="button"
                  key={option}
                  onPress={() => {
                    setDuration(option);
                    setDropdownOpen(false);
                  }}
                  style={styles.dropdownOption}
                >
                  <Text style={styles.dropdownText}>{option}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : null}
        </View>
      ) : null}
      <Text style={styles.projectedText}>
        Projected value Rs.{projectedReturn}
      </Text>
      <TouchableOpacity
        accessibilityRole="button"
        onPress={() =>
          context.emitAnalytics('calculator_cta_pressed', {
            amount,
            duration,
            projectedReturn,
          })
        }
        style={[styles.smallGoldButton, styles.formCtaButton]}
      >
        <Text style={styles.smallGoldButtonText}>{data.cta}</Text>
      </TouchableOpacity>
    </View>
  );
}

export function FAQSection({ data }: RendererProps<FAQSectionData>) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <View style={styles.supportSection}>
      <Text style={styles.supportTitle}>{data.title}</Text>
      {data.items.map((item, index) => {
        const open = index === openIndex;

        return (
          <TouchableOpacity
            accessibilityRole="button"
            key={item.question}
            onPress={() => setOpenIndex(open ? -1 : index)}
            style={styles.faqItem}
          >
            <View style={styles.faqQuestionRow}>
              <Text style={styles.faqQuestion}>{item.question}</Text>
              {!open ? <PlusIcon /> : <ChevronIcon open />}
            </View>
            {open ? (
              <Text style={styles.supportText}>{item.answer}</Text>
            ) : null}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export function StickyCTA({ data, context }: RendererProps<StickyCTAData>) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      onPress={() => {
        context.emitAnalytics('sticky_cta_pressed', {
          redirect_url: data.redirect_url,
        });
        if (data.redirect_url) {
          context.navigate?.(data.redirect_url);
        }
      }}
      style={styles.buyGoldButton}
    >
      <RNLinearGradient
        colors={['#D3A52A', '#BD8400', '#9E6900', '#BE8500', '#D4A62A']}
        end={{ x: 1, y: 0.5 }}
        locations={[0, 0.25, 0.5, 0.75, 1]}
        start={{ x: 0, y: 0.5 }}
        style={styles.buyGoldContent}
      >
        <RNLinearGradient
          colors={[
            'rgba(255,239,168,0.28)',
            'rgba(255,255,255,0)',
            'rgba(255,239,168,0.26)',
          ]}
          end={{ x: 1, y: 0.5 }}
          pointerEvents="none"
          start={{ x: 0, y: 0.5 }}
          style={StyleSheet.absoluteFill}
        />
        <BuyGoldMark />
        <Text style={styles.buyGoldText}>{data.text}</Text>
      </RNLinearGradient>
    </TouchableOpacity>
  );
}

export function PriceTrendChart({ data }: RendererProps<PriceTrendChartData>) {
  const [selectedRange, setSelectedRange] = useState(data.selected_range);
  const [selectedIndex, setSelectedIndex] = useState(() =>
    Math.max(0, Math.floor(data.points.length * 0.44)),
  );
  const rangePoints = useMemo(
    () => buildRangePoints(data.points, selectedRange),
    [data.points, selectedRange],
  );
  const chartData = rangePoints.map(value => ({ value }));
  const selectedValue = rangePoints[selectedIndex] ?? rangePoints[0] ?? 0;
  const minValue = Math.min(...rangePoints);
  const maxValue = Math.max(...rangePoints);
  const valueRange = Math.max(maxValue - minValue, 1);
  const chartWidth = contentWidth - 18;
  const selectedX =
    rangePoints.length > 1
      ? (selectedIndex / (rangePoints.length - 1)) * chartWidth
      : 0;
  const chartTop = 56;
  const chartHeight = 112;
  const selectedY =
    chartTop +
    10 +
    (1 - (selectedValue - minValue) / valueRange) * (chartHeight - 24);
  const calloutWidth = 122;
  const calloutLeft = clamp(
    selectedX - calloutWidth / 2,
    0,
    contentWidth - calloutWidth,
  );
  const pointerLeft = clamp(selectedX - 5, 0, contentWidth - 10);
  const dotLeft = clamp(selectedX - 5, 0, contentWidth - 10);
  const dotTop = clamp(
    selectedY - 5,
    chartTop + 4,
    chartTop + chartHeight - 10,
  );
  const firstValue = rangePoints[0] || 1;
  const lastValue = rangePoints[rangePoints.length - 1] || firstValue;
  const changePercent = (((lastValue - firstValue) / firstValue) * 100).toFixed(
    2,
  );
  const tooltipDate =
    selectedRange === data.selected_range &&
    selectedIndex === Math.floor(data.points.length * 0.44)
      ? data.tooltip?.date ||
        formatChartDate(selectedRange, selectedIndex, rangePoints.length)
      : formatChartDate(selectedRange, selectedIndex, rangePoints.length);
  const tooltipPrice =
    selectedRange === data.selected_range &&
    selectedIndex === Math.floor(data.points.length * 0.44)
      ? data.tooltip?.price || formatGoldPrice(selectedValue, selectedRange)
      : formatGoldPrice(selectedValue, selectedRange);

  const updateSelectionFromEvent = (event: GestureResponderEvent) => {
    const x = clamp(event.nativeEvent.locationX, 0, chartWidth);
    const nextIndex =
      rangePoints.length > 1
        ? Math.round((x / chartWidth) * (rangePoints.length - 1))
        : 0;
    setSelectedIndex(nextIndex);
  };

  return (
    <View style={styles.chartSection}>
      <View style={styles.chartTitleRow}>
        <Text style={styles.chartTitle}>{data.title}</Text>
        <Text style={styles.chartGain}>
          {selectedRange.toLowerCase()} ({changePercent}%)
        </Text>
        <View style={styles.upBadge}>
          <Text style={styles.upBadgeText}>^</Text>
        </View>
      </View>
      <View
        onMoveShouldSetResponder={() => true}
        onResponderGrant={updateSelectionFromEvent}
        onResponderMove={updateSelectionFromEvent}
        onStartShouldSetResponder={() => true}
        style={styles.interactiveChart}
      >
        <View
          style={[styles.callout, { left: calloutLeft, width: calloutWidth }]}
        >
          <Text style={styles.calloutDate}>{tooltipDate}</Text>
          <Text style={styles.calloutPrice}>{tooltipPrice}</Text>
        </View>
        <View style={[styles.calloutPointer, { left: pointerLeft }]} />
        <View
          style={[styles.selectedChartDot, { left: dotLeft, top: dotTop }]}
        />
        <View style={styles.chartWrap}>
          <LineChart
            areaChart
            curved
            data={chartData}
            endFillColor="rgba(29, 27, 22, 0.05)"
            endOpacity={0.05}
            height={120}
            hideDataPoints
            hideRules
            hideYAxisText
            initialSpacing={0}
            isAnimated
            noOfSections={3}
            rulesType="solid"
            spacing={(contentWidth - 12) / Math.max(rangePoints.length - 1, 1)}
            startFillColor="#D8B667"
            startOpacity={0.42}
            thickness={2}
            width={chartWidth}
            xAxisColor="transparent"
            xAxisThickness={0}
            yAxisColor="transparent"
            yAxisThickness={0}
            color="#D7B96D"
          />
        </View>
      </View>
      <View style={styles.rangeRail} />
      <View style={styles.rangeRow}>
        {data.ranges.map(range => {
          const selected = range === selectedRange;

          return (
            <TouchableOpacity
              accessibilityRole="button"
              key={range}
              onPress={() => {
                setSelectedRange(range);
                setSelectedIndex(
                  Math.max(0, Math.floor(data.points.length * 0.44)),
                );
              }}
              style={[
                styles.rangePill,
                selected ? styles.rangePillActive : null,
              ]}
            >
              <Text
                style={[
                  styles.rangeText,
                  selected ? styles.rangeTextActive : null,
                ]}
              >
                {range}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

export function BottomNav({ data }: RendererProps<BottomNavData>) {
  return (
    <View style={styles.bottomNav}>
      <RNLinearGradient
        colors={['#111111', '#080909', '#050606']}
        end={{ x: 1, y: 1 }}
        start={{ x: 0, y: 0 }}
        style={styles.bottomNavFill}
      />
      {data.items.map(item => (
        <View key={item.label} style={styles.bottomNavItem}>
          <RoundIcon label={item.icon} size={24} active={item.active} />
          <Text
            style={[
              styles.bottomNavText,
              item.active ? styles.bottomNavTextActive : null,
            ]}
          >
            {item.label}
          </Text>
          {item.active ? <View style={styles.bottomIndicator} /> : null}
        </View>
      ))}
    </View>
  );
}

export function UnknownComponentFallback({
  type,
}: {
  type: string;
  context?: SDUIRenderContext;
}) {
  return (
    <View style={styles.unknownBox}>
      <Text style={styles.supportText}>Unsupported section: {type}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  hiddenMeta: {
    display: 'none',
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 56,
    paddingHorizontal: 3,
    paddingTop: 4,
  },
  backButton: {
    alignItems: 'center',
    backgroundColor: '#E5C46C',
    borderRadius: 17,
    height: 34,
    justifyContent: 'center',
    shadowColor: '#E8C978',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.16,
    shadowRadius: 7,
    width: 34,
  },
  backButtonText: {
    color: '#10100F',
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 34,
  },
  bellButton: {
    alignItems: 'center',
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  bellText: {
    color: colors.goldLight,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0,
  },
  bellDot: {
    backgroundColor: colors.text,
    borderRadius: 4,
    height: 8,
    position: 'absolute',
    right: 8,
    top: 6,
    width: 8,
  },
  logoLockup: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 9,
    marginLeft: 9,
  },
  logoDivider: {
    backgroundColor: '#74633F',
    height: 34,
    width: 1,
  },
  logoText: {
    color: '#E5C46C',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0,
    lineHeight: 22,
  },
  logoTextSmall: {
    fontSize: 14,
    lineHeight: 16,
  },
  roundIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundIconActive: {},
  roundIconText: {
    color: colors.goldLight,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0,
    textTransform: 'uppercase',
  },
  roundIconTextActive: {
    color: colors.gold,
  },
  goldImage: {
    height: 62,
    width: 88,
  },
  goldImageCompact: {
    height: 52,
    width: 76,
  },
  goldImageHero: {
    height: 84,
    width: 118,
  },
  goldImageTiny: {
    height: 30,
    width: 44,
  },
  heroCard: {
    alignItems: 'center',
    backgroundColor: '#E8C978',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 32,
    flexDirection: 'row',
    height: 130,
    justifyContent: 'space-between',
    marginTop: 9,
    overflow: 'hidden',
    paddingLeft: 16,
    paddingRight: 20,
    ...shadow,
  },
  heroGradientFill: {
    ...StyleSheet.absoluteFillObject,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 32,
  },
  partnerSeal: {
    alignItems: 'center',
    height: 36,
    justifyContent: 'center',
    left: 17,
    position: 'absolute',
    top: 16,
    transform: [{ scale: 0.86 }],
    width: 36,
  },
  partnerSealText: {
    color: '#191510',
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 0,
  },
  heroGoldAsset: {
    marginLeft: 7,
    marginTop: 23,
    width: 112,
  },
  heroBannerImage: {
    height: 86,
    width: 120,
  },
  heroCopy: {
    flex: 1,
    marginLeft: 10,
    paddingTop: 2,
  },
  heroTitle: {
    color: '#080807',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 22,
  },
  heroSubtitle: {
    color: '#493C21',
    fontSize: 9.5,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 13,
    marginTop: 9,
  },
  dots: {
    flexDirection: 'row',
    gap: 6,
    justifyContent: 'center',
    marginTop: 8,
  },
  dot: {
    backgroundColor: '#4F4738',
    borderRadius: 4,
    height: 7,
    width: 7,
  },
  dotActive: {
    backgroundColor: colors.goldLight,
    width: 18,
  },
  chartSection: {
    marginTop: -2,
  },
  chartTitleRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  chartTitle: {
    color: '#B9914F',
    flex: 1,
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0,
  },
  chartGain: {
    color: '#00956E',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0,
  },
  upBadge: {
    alignItems: 'center',
    borderColor: '#00956E',
    borderRadius: 12,
    borderWidth: 2,
    height: 24,
    justifyContent: 'center',
    marginLeft: 6,
    width: 24,
  },
  upBadgeText: {
    color: '#00956E',
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 0,
  },
  interactiveChart: {
    height: 178,
    marginTop: 8,
    position: 'relative',
  },
  callout: {
    backgroundColor: '#E8C86F',
    borderRadius: 22,
    position: 'absolute',
    top: 0,
    paddingHorizontal: 22,
    paddingVertical: 7,
    zIndex: 2,
  },
  calloutDate: {
    color: '#14110D',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0,
    textAlign: 'center',
  },
  calloutPrice: {
    color: '#14110D',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 2,
    textAlign: 'center',
  },
  calloutPointer: {
    backgroundColor: colors.goldLight,
    borderRadius: 5,
    height: 10,
    position: 'absolute',
    top: 48,
    width: 10,
    zIndex: 3,
  },
  selectedChartDot: {
    backgroundColor: '#E8C86F',
    borderColor: '#17130A',
    borderRadius: 5,
    borderWidth: 1,
    height: 10,
    position: 'absolute',
    width: 10,
    zIndex: 3,
  },
  chartWrap: {
    height: 120,
    marginTop: 56,
    overflow: 'hidden',
  },
  rangeRail: {
    borderStyle: 'dotted',
    borderTopColor: 'rgba(216, 190, 120, 0.2)',
    borderTopWidth: 1,
    marginHorizontal: 26,
    marginTop: 8,
  },
  rangeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: -17,
    zIndex: 2,
  },
  rangePill: {
    alignItems: 'center',
    backgroundColor: '#101111',
    borderColor: '#A98545',
    borderRadius: 16,
    borderWidth: 1,
    height: 32,
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 4,
    width: 46,
  },
  rangePillActive: {
    backgroundColor: '#E8C86F',
    borderColor: '#E8C86F',
  },
  rangeText: {
    color: '#E1C36E',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0,
  },
  rangeTextActive: {
    color: '#12100B',
  },
  buyGoldButton: {
    alignItems: 'center',
    borderColor: '#E0B943',
    borderRadius: 8,
    borderWidth: 1,
    height: 52,
    marginTop: 9,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.34,
    shadowRadius: 18,
    elevation: 9,
  },
  buyGoldContent: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 13,
    height: '100%',
    justifyContent: 'center',
    width: '100%',
  },
  buyGoldText: {
    color: '#FFFFFF',
    fontSize: 16.5,
    fontWeight: '800',
    letterSpacing: 1.05,
  },
  actionGrid: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 4,
    paddingRight: 6,
  },
  actionCard: {
    backgroundColor: '#202120',
    borderRadius: 8,
    borderColor: '#34332F',
    borderWidth: 1,
    display: 'flex',
    height: 206,
    overflow: 'hidden',
    paddingBottom: 18,
    paddingHorizontal: 16,
    paddingTop: 15,
    width: (contentWidth - 16) / 2,
    ...shadow,
  },
  cardGradientFill: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 8,
  },
  actionTitle: {
    color: '#E6C679',
    fontSize: 13.8,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 18,
    marginTop: 10,
    minHeight: 54,
  },
  actionMetaSlot: {
    minHeight: 31,
    paddingTop: 6,
  },
  actionDescription: {
    color: '#BDA36A',
    fontSize: 10.2,
    fontWeight: '700',
    letterSpacing: 0,
    lineHeight: 13,
  },
  actionFooter: {
    alignItems: 'flex-end',
    marginTop: 'auto',
    paddingBottom: 1,
  },
  actionCta: {
    alignSelf: 'flex-end',
    backgroundColor: 'rgba(10, 10, 8, 0.24)',
    borderColor: 'rgba(232, 200, 111, 0.5)',
    borderRadius: 15,
    borderWidth: 1,
    minHeight: 30,
    paddingHorizontal: 13,
    paddingVertical: 6,
  },
  actionCtaText: {
    color: '#E6C679',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0,
  },
  upiImage: {
    height: 42,
    width: 102,
  },
  actionGoldImage: {
    height: 52,
    width: 76,
  },
  actionAssetWrap: {
    alignItems: 'flex-start',
    height: 40,
    justifyContent: 'center',
    width: '100%',
  },
  actionAssetWrapUpi: {
    marginLeft: -2,
    marginTop: 0,
  },
  actionAssetWrapGold: {
    marginLeft: 0,
    marginTop: 1,
  },
  bottomNav: {
    alignItems: 'center',
    borderColor: '#A8874F',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 34,
    borderTopLeftRadius: 2,
    borderTopRightRadius: 34,
    borderWidth: 1,
    flexDirection: 'row',
    height: 68,
    justifyContent: 'space-around',
    marginTop: 0,
    backgroundColor: '#0D0E0E',
    overflow: 'hidden',
    paddingHorizontal: 8,
  },
  bottomNavFill: {
    ...StyleSheet.absoluteFillObject,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 34,
    borderTopLeftRadius: 2,
    borderTopRightRadius: 34,
  },
  bottomNavItem: {
    alignItems: 'center',
    flex: 1,
  },
  bottomNavText: {
    color: '#E6C76F',
    fontSize: 11.5,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 0,
  },
  bottomNavTextActive: {
    color: colors.gold,
  },
  bottomIndicator: {
    backgroundColor: colors.goldLight,
    borderRadius: 2,
    height: 3,
    marginTop: 5,
    width: 28,
  },
  liveCard: {
    backgroundColor: '#222321',
    borderColor: '#3A3325',
    borderRadius: 22,
    borderWidth: 1,
    overflow: 'hidden',
    padding: 18,
    ...shadow,
  },
  liveTop: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  liveRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  liveDotWrap: {
    alignItems: 'center',
    height: 18,
    justifyContent: 'center',
    width: 18,
  },
  livePulse: {
    backgroundColor: colors.danger,
    borderRadius: 9,
    height: 16,
    opacity: 0.2,
    position: 'absolute',
    width: 16,
  },
  liveDot: {
    backgroundColor: colors.danger,
    borderRadius: 7,
    height: 13,
    width: 13,
  },
  liveText: {
    color: '#D3B46E',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0,
  },
  refreshText: {
    color: '#9F8A61',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0,
  },
  liveBody: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
  },
  liveCopy: {
    flex: 1,
    paddingRight: 10,
  },
  livePrice: {
    color: '#D8BB76',
    fontSize: 27,
    fontWeight: '600',
    letterSpacing: 0,
  },
  liveLabel: {
    color: '#8E8268',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0,
  },
  purityBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#E8C86F',
    borderRadius: 14,
    marginTop: 13,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  liveGoldVisual: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 90,
  },
  purityText: {
    color: '#15110B',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0,
  },
  liveDivider: {
    backgroundColor: '#3A352C',
    height: 1,
    marginVertical: 16,
  },
  liveFooter: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  positiveChange: {
    color: '#00956E',
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 6,
  },
  smallGoldButton: {
    alignItems: 'center',
    backgroundColor: '#D9B64C',
    borderRadius: 8,
    justifyContent: 'center',
    minWidth: 108,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  smallGoldButtonText: {
    color: '#12100B',
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 0,
  },
  supportSection: {
    gap: 12,
  },
  supportTitle: {
    color: '#D3B46E',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0,
  },
  supportText: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0,
    lineHeight: 19,
  },
  productCard: {
    backgroundColor: '#202120',
    borderColor: '#34332F',
    borderWidth: 1,
    borderRadius: 8,
    height: 220,
    padding: 14,
    width: 158,
    ...shadow,
  },
  productListContent: {
    gap: 14,
    paddingRight: 6,
  },
  productImage: {
    height: 46,
    width: 70,
  },
  productBody: {
    minHeight: 98,
    paddingTop: 10,
  },
  productTitle: {
    color: '#E6C679',
    fontSize: 13.5,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 17,
    minHeight: 36,
  },
  productMeta: {
    color: '#B9AA8B',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0,
    marginTop: 6,
  },
  productCta: {
    color: '#E6C679',
    fontSize: 10.5,
    fontWeight: '900',
    letterSpacing: 0,
  },
  productCtaButton: {
    alignSelf: 'flex-end',
    backgroundColor: 'rgba(10, 10, 8, 0.24)',
    borderColor: 'rgba(232, 200, 111, 0.5)',
    borderRadius: 15,
    borderWidth: 1,
    marginTop: 'auto',
    minHeight: 30,
    paddingHorizontal: 13,
    paddingVertical: 6,
  },
  riskBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(232, 200, 111, 0.12)',
    borderRadius: 6,
    marginTop: 8,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  riskBadgeText: {
    color: '#BDA36A',
    fontSize: 9.5,
    fontWeight: '800',
    letterSpacing: 0,
  },
  formCard: {
    backgroundColor: '#222321',
    borderColor: '#34332F',
    borderRadius: 18,
    borderWidth: 1,
    gap: 14,
    padding: 18,
    ...shadow,
  },
  formInput: {
    backgroundColor: colors.input,
    borderRadius: 10,
    color: '#111',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  dropdownButton: {
    alignItems: 'center',
    borderColor: 'rgba(232, 200, 111, 0.42)',
    borderRadius: 10,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
  },
  dropdownText: {
    color: '#E6C679',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0,
  },
  dropdownMenu: {
    backgroundColor: '#1D1E1D',
    borderColor: 'rgba(232, 200, 111, 0.35)',
    borderRadius: 10,
    borderWidth: 1,
    marginTop: 6,
  },
  dropdownOption: {
    padding: 12,
  },
  projectedText: {
    color: '#D3B46E',
    fontSize: 13.5,
    fontWeight: '800',
    letterSpacing: 0,
  },
  formCtaButton: {
    alignSelf: 'stretch',
    marginTop: 2,
  },
  faqItem: {
    backgroundColor: '#222321',
    borderColor: '#34332F',
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 15,
    paddingVertical: 14,
  },
  faqQuestionRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between',
  },
  faqQuestion: {
    color: '#E6C679',
    flex: 1,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 18,
  },
  unknownBox: {
    borderColor: colors.goldMuted,
    borderRadius: 8,
    borderStyle: 'dashed',
    borderWidth: 1,
    padding: 12,
  },
});
