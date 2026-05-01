import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import RNLinearGradient from 'react-native-linear-gradient';
import { fetchHomeDashboard } from '../services/homeDashboardApi';
import { subscribeToGoldRate } from '../services/goldRateSocket';
import { getEnabledComponent, ScreenRenderer } from '../sdui/ScreenRenderer';
import { componentRegistry } from '../sdui/registry';
import { colors, spacing } from '../sdui/theme';
import type {
  LiveGoldRatePayload,
  SDUIRenderContext,
  SDUIScreen,
} from '../sdui/types';

type GoldDashboardScreenProps = {
  onNavigate?: (route: string) => void;
};

function GoldDashboardScreen({ onNavigate }: GoldDashboardScreenProps) {
  const [screen, setScreen] = useState<SDUIScreen | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [liveGoldRate, setLiveGoldRate] = useState<
    LiveGoldRatePayload['data'] | null
  >(null);

  const loadScreen = useCallback(async (showRefresh = false) => {
    setError(null);

    if (showRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const response = await fetchHomeDashboard();
      setScreen(response.screen);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : 'Unable to load dashboard schema',
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadScreen();
  }, [loadScreen]);

  useEffect(() => {
    if (!screen?.feature_flags.enable_live_gold_rate) {
      return undefined;
    }

    return subscribeToGoldRate(payload => {
      setLiveGoldRate(payload.data);
    });
  }, [screen?.feature_flags.enable_live_gold_rate]);

  const context: SDUIRenderContext = useMemo(
    () => ({
      emitAnalytics: (eventName, payload = {}) => {
        console.log('[Analytics]', eventName, payload);
      },
      featureFlags: screen?.feature_flags || {},
      liveGoldRate,
      navigate: onNavigate,
    }),
    [liveGoldRate, onNavigate, screen?.feature_flags],
  );
  const bottomNavComponent = screen
    ? getEnabledComponent(screen.components, 'bottom_nav', context)
    : undefined;
  const BottomNavComponent = bottomNavComponent
    ? componentRegistry[bottomNavComponent.type]
    : undefined;

  if (loading && !screen) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color={colors.goldLight} size="large" />
        <Text style={styles.loadingText}>Loading dashboard schema...</Text>
      </View>
    );
  }

  if (error && !screen) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorTitle}>Dashboard unavailable</Text>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity
          accessibilityRole="button"
          onPress={() => loadScreen()}
          style={styles.retryButton}
        >
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <RNLinearGradient
      colors={['#191919', '#111212', '#080909']}
      locations={[0, 0.5, 1]}
      style={styles.screen}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadScreen(true)}
            tintColor={colors.goldLight}
          />
        }
        showsVerticalScrollIndicator={false}
      >
        {screen ? (
          <ScreenRenderer
            components={screen.components}
            context={context}
            excludedTypes={['bottom_nav']}
          />
        ) : null}
      </ScrollView>
      {BottomNavComponent && bottomNavComponent ? (
        <View style={styles.bottomDock}>
          <BottomNavComponent
            context={context}
            data={bottomNavComponent.data}
          />
        </View>
      ) : null}
    </RNLinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
    flex: 1,
  },
  content: {
    gap: 11,
    paddingBottom: 128,
    paddingHorizontal: spacing.screenX,
    paddingTop: 6,
  },
  bottomDock: {
    bottom: 21,
    left: spacing.screenX,
    position: 'absolute',
    right: spacing.screenX,
  },
  centered: {
    alignItems: 'center',
    backgroundColor: colors.background,
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  loadingText: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0,
    marginTop: 14,
  },
  errorTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0,
    marginBottom: 8,
    textAlign: 'center',
  },
  errorText: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0,
    lineHeight: 21,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: colors.gold,
    borderRadius: 8,
    marginTop: 18,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  retryButtonText: {
    color: '#171209',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0,
  },
});

export default GoldDashboardScreen;
