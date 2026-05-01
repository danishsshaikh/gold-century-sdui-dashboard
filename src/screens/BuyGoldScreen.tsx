import React, { useMemo, useState } from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import RNLinearGradient from 'react-native-linear-gradient';
import Svg, { Circle, G, Path } from 'react-native-svg';
import { LineChart } from 'react-native-gifted-charts';
import { colors, shadow, spacing } from '../sdui/theme';

const goldBarImage = require('../assets/images/goldbar.png');

type BuyGoldScreenProps = {
  onBack: () => void;
};

function BackIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24">
      <Path
        d="M14.8 5 8 11.8l6.8 6.8"
        fill="none"
        stroke="#10100F"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={3.4}
      />
    </Svg>
  );
}

function BellIcon() {
  return (
    <Svg width={32} height={32} viewBox="0 0 34 34">
      <Path
        d="M10 25h15c-2-2.4-2.4-5.3-2.4-9.1 0-4.8-2.5-7.8-6.2-7.8s-6.2 3-6.2 7.8c0 3.8-.4 6.7-2.4 9.1H10Z"
        fill={colors.goldLight}
      />
      <Path
        d="M14 27.2c.7 1.7 1.8 2.6 3.4 2.6s2.8-.9 3.4-2.6H14Z"
        fill={colors.goldLight}
      />
      <Circle cx="24.5" cy="7.5" r="4.3" fill={colors.text} />
    </Svg>
  );
}

function ClockIcon() {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24">
      <Circle cx="12" cy="12" r="10" fill="#E8C86F" />
      <Path
        d="M12 6.8v5.6l3.5 2"
        fill="none"
        stroke="#3B2B08"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.2}
      />
    </Svg>
  );
}

function InfoIcon() {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24">
      <Circle cx="12" cy="12" r="10" fill="#E8C86F" />
      <Path
        d="M12 10.4v6.2M12 7.3h.1"
        fill="none"
        stroke="#3B2B08"
        strokeLinecap="round"
        strokeWidth={2.4}
      />
    </Svg>
  );
}

function BuyGoldMark() {
  return (
    <Svg width={36} height={26} viewBox="0 0 72 48">
      <G fill="#FFFFFF">
        <Path d="M13 31h19l5 10H8l5-10Z" />
        <Path d="M39 31h19l5 10H34l5-10Z" opacity="0.96" />
        <Path d="M25 17h20l5 10H20l5-10Z" opacity="0.98" />
        <Path d="M18 5h4v6h6v4h-6v6h-4v-6h-6v-4h6V5Z" />
        <Path d="M56 4h3v5h5v3h-5v5h-3v-5h-5V9h5V4Z" />
      </G>
    </Svg>
  );
}

function Radio({ active }: { active: boolean }) {
  return (
    <View style={[styles.radio, active ? styles.radioActive : null]}>
      {active ? <View style={styles.radioDot} /> : null}
    </View>
  );
}

function BuyGoldScreen({ onBack }: BuyGoldScreenProps) {
  const [amount, setAmount] = useState('2100.00');
  const chartData = useMemo(
    () =>
      [
        15, 19, 24, 31, 31, 55, 66, 50, 64, 65, 68, 57, 78, 66, 73, 62, 29, 25,
        14,
      ].map(value => ({ value })),
    [],
  );
  const grams = ((Number(amount) || 0) / 6211.2).toFixed(4);

  return (
    <RNLinearGradient
      colors={['#191919', '#111212', '#080909']}
      locations={[0, 0.52, 1]}
      style={styles.screen}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity
            accessibilityRole="button"
            onPress={onBack}
            style={styles.backButton}
          >
            <BackIcon />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Buy Gold</Text>
          <TouchableOpacity
            accessibilityRole="button"
            style={styles.bellButton}
          >
            <BellIcon />
          </TouchableOpacity>
        </View>

        <View style={styles.priceCard}>
          <RNLinearGradient
            colors={['#2C2C2C', '#252525', '#222222']}
            end={{ x: 1, y: 1 }}
            start={{ x: 0, y: 0 }}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.priceTop}>
            <View style={styles.liveRow}>
              <View style={styles.liveDot} />
              <Text style={styles.liveLabel}>Live Price</Text>
            </View>
            <View style={styles.refreshBlock}>
              <Text style={styles.refreshText}>Price will refresh in</Text>
              <View style={styles.timerRow}>
                <ClockIcon />
                <Text style={styles.timerText}>5:54</Text>
              </View>
            </View>
          </View>
          <View style={styles.priceBody}>
            <View style={styles.priceCopy}>
              <Text style={styles.priceText}>₹5,211.20/g</Text>
              <View style={styles.noteRow}>
                <Text style={styles.priceNote}>
                  This price includes 3% GST,{'\n'}locker charges and insurance
                </Text>
                <InfoIcon />
              </View>
              <View style={styles.purityBadge}>
                <Text style={styles.purityText}>24K • 999%</Text>
              </View>
            </View>
            <RNLinearGradient
              colors={['rgba(232,200,111,0.08)', 'rgba(232,200,111,0)']}
              style={styles.goldGlow}
            />
            <View style={styles.goldImageShadow}>
              <Image
                resizeMode="contain"
                source={goldBarImage}
                style={styles.goldImage}
              />
            </View>
          </View>
          <View style={styles.priceDivider} />
          <View style={styles.balanceRow}>
            <Text style={styles.balanceLabel}>
              Your current gold balance is:
            </Text>
            <Text style={styles.balanceValue}>11.7306g</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          Buy 24K, 999.9 purest digital gold
        </Text>
        <View style={styles.formCard}>
          <View style={styles.modeRow}>
            <View style={styles.modeItem}>
              <Radio active />
              <Text style={styles.modeText}>In Rupees</Text>
            </View>
            <View style={styles.modeItem}>
              <Radio active={false} />
              <Text style={styles.modeText}>In Grams</Text>
            </View>
          </View>
          <View style={styles.amountRow}>
            <TextInput
              keyboardType="numeric"
              onChangeText={setAmount}
              style={styles.amountInput}
              value={amount}
            />
            <Text style={styles.gramText}>= {grams}g</Text>
          </View>
          <Text style={styles.taxText}>(Includes 3% GST)</Text>
          <View style={styles.chipRow}>
            {['+ ₹1000.00', '+ ₹3000.00', '+ ₹5000.00'].map(chip => (
              <TouchableOpacity
                accessibilityRole="button"
                key={chip}
                style={styles.chip}
              >
                <Text style={styles.chipText}>{chip}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity
            accessibilityRole="button"
            style={styles.primaryButton}
          >
            <RNLinearGradient
              colors={['#D3A52A', '#BD8400', '#9E6900', '#BE8500', '#D4A62A']}
              end={{ x: 1, y: 0.5 }}
              locations={[0, 0.25, 0.5, 0.75, 1]}
              start={{ x: 0, y: 0.5 }}
              style={styles.primaryButtonFill}
            >
              <BuyGoldMark />
              <Text style={styles.primaryButtonText}>BUY GOLD</Text>
            </RNLinearGradient>
          </TouchableOpacity>
          <Text style={styles.guaranteeText}>
            Buy 24K, 999.9 purity guaranteed by MMTC-PAMP
          </Text>
        </View>

        <View style={styles.chartTitleRow}>
          <Text style={styles.chartTitle}>Gold Price Trends</Text>
          <Text style={styles.chartGain}>3m (6.16%)</Text>
          <View style={styles.upBadge}>
            <Text style={styles.upBadgeText}>^</Text>
          </View>
        </View>
        <View style={styles.chartWrap}>
          <LineChart
            areaChart
            curved
            data={chartData}
            endFillColor="rgba(29, 27, 22, 0.05)"
            endOpacity={0.05}
            height={118}
            hideDataPoints
            hideRules
            hideYAxisText
            initialSpacing={0}
            noOfSections={3}
            spacing={(contentWidth - 12) / Math.max(chartData.length - 1, 1)}
            startFillColor="#D8B667"
            startOpacity={0.42}
            thickness={2}
            width={contentWidth - 18}
            xAxisColor="transparent"
            xAxisThickness={0}
            yAxisColor="transparent"
            yAxisThickness={0}
            color="#D7B96D"
          />
        </View>
      </ScrollView>
    </RNLinearGradient>
  );
}

const contentWidth = Dimensions.get('window').width - spacing.screenX * 2;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingBottom: 28,
    paddingHorizontal: spacing.screenX,
    paddingTop: 10,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 52,
  },
  backButton: {
    alignItems: 'center',
    backgroundColor: '#E5C46C',
    borderRadius: 17,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  headerTitle: {
    color: '#D5B36A',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0,
  },
  bellButton: {
    alignItems: 'center',
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  priceCard: {
    borderRadius: 28,
    marginTop: 18,
    overflow: 'hidden',
    padding: 16,
    ...shadow,
  },
  priceTop: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  liveRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  liveDot: {
    backgroundColor: '#FF1818',
    borderRadius: 5,
    height: 10,
    width: 10,
  },
  liveLabel: {
    color: '#C8AA67',
    fontSize: 16,
    fontWeight: '800',
  },
  refreshBlock: {
    alignItems: 'flex-end',
  },
  refreshText: {
    color: '#B79E68',
    fontSize: 13,
    fontWeight: '700',
  },
  timerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 5,
    marginTop: 6,
  },
  timerText: {
    color: '#BFA569',
    fontSize: 14,
    fontWeight: '800',
  },
  priceBody: {
    flexDirection: 'row',
    marginTop: 20,
  },
  priceCopy: {
    flex: 1,
  },
  priceText: {
    color: '#D8BB76',
    fontSize: 29,
    fontWeight: '500',
    letterSpacing: 0,
  },
  noteRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  priceNote: {
    color: '#8E8268',
    fontSize: 10.5,
    fontWeight: '800',
    lineHeight: 13,
  },
  purityBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#E8C86F',
    borderRadius: 16,
    marginTop: 16,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  purityText: {
    color: '#33290E',
    fontSize: 11,
    fontWeight: '900',
  },
  goldGlow: {
    borderRadius: 48,
    height: 96,
    position: 'absolute',
    right: 10,
    top: 22,
    width: 110,
  },
  goldImageShadow: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 112,
  },
  goldImage: {
    height: 72,
    width: 106,
  },
  priceDivider: {
    backgroundColor: '#3C372D',
    height: 1,
    marginTop: 22,
  },
  balanceRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
  },
  balanceLabel: {
    color: '#BDA36A',
    fontSize: 13.5,
    fontWeight: '700',
  },
  balanceValue: {
    color: '#D8BB76',
    fontSize: 14,
    fontWeight: '900',
  },
  sectionTitle: {
    color: '#D1B06B',
    fontSize: 16,
    fontWeight: '900',
    marginTop: 26,
  },
  formCard: {
    backgroundColor: '#252525',
    borderRadius: 28,
    marginTop: 14,
    padding: 16,
    ...shadow,
  },
  modeRow: {
    flexDirection: 'row',
    gap: 36,
  },
  modeItem: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  radio: {
    alignItems: 'center',
    borderColor: '#D2B66F',
    borderRadius: 13,
    borderWidth: 2,
    height: 26,
    justifyContent: 'center',
    width: 26,
  },
  radioActive: {
    borderColor: '#E8C86F',
  },
  radioDot: {
    backgroundColor: '#E8C86F',
    borderRadius: 7,
    height: 14,
    width: 14,
  },
  modeText: {
    color: '#CFB16E',
    fontSize: 15,
    fontWeight: '900',
  },
  amountRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    marginTop: 28,
  },
  amountInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    color: '#262626',
    flex: 1,
    fontSize: 24,
    fontWeight: '400',
    height: 62,
    paddingHorizontal: 18,
  },
  gramText: {
    color: '#BDA36A',
    fontSize: 13.5,
    fontWeight: '800',
    width: 82,
  },
  taxText: {
    color: '#BDA36A',
    fontSize: 13,
    fontWeight: '800',
    marginTop: 9,
  },
  chipRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 26,
  },
  chip: {
    backgroundColor: '#E8C86F',
    borderRadius: 16,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },
  chipText: {
    color: '#2B230B',
    fontSize: 13,
    fontWeight: '900',
  },
  primaryButton: {
    borderColor: '#E0B943',
    borderRadius: 8,
    borderWidth: 1,
    height: 56,
    marginTop: 42,
    overflow: 'hidden',
  },
  primaryButtonFill: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    height: '100%',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1.05,
  },
  guaranteeText: {
    color: '#7F796C',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 14,
    textAlign: 'center',
  },
  chartTitleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 30,
  },
  chartTitle: {
    color: '#B9914F',
    flex: 1,
    fontSize: 16,
    fontWeight: '900',
  },
  chartGain: {
    color: '#00956E',
    fontSize: 14,
    fontWeight: '900',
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
  },
  chartWrap: {
    height: 118,
    marginTop: 14,
    overflow: 'hidden',
  },
});

export default BuyGoldScreen;
