import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

function HomeScreen() {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>React Native Lab</Text>
        <Text style={styles.title}>Practice UI with calm, clean screens.</Text>
        <Text style={styles.subtitle}>
          This is your home page. Keep changing layout, spacing, colors, and
          motion here while preparing for machine coding rounds.
        </Text>
      </View>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Today&apos;s drill</Text>
        <Text style={styles.panelText}>
          Build one beautiful component, then rebuild it faster from memory.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 24,
  },
  header: {
    gap: 14,
    paddingTop: 28,
  },
  eyebrow: {
    color: '#8A5A44',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0,
    textTransform: 'uppercase',
  },
  title: {
    color: '#1D1B18',
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 39,
  },
  subtitle: {
    color: '#5F5A52',
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0,
    lineHeight: 24,
  },
  panel: {
    gap: 8,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7DED3',
    padding: 18,
  },
  panelTitle: {
    color: '#1D1B18',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0,
  },
  panelText: {
    color: '#6B625A',
    fontSize: 15,
    fontWeight: '500',
    letterSpacing: 0,
    lineHeight: 22,
  },
});

export default HomeScreen;
