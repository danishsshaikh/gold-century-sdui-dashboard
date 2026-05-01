import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

function PracticeScreen() {
  return (
    <View style={styles.screen}>
      <View style={styles.practiceCard}>
        <Text style={styles.eyebrow}>Second Page</Text>
        <Text style={styles.title}>Comment me in when you need a fresh canvas.</Text>
        <Text style={styles.subtitle}>
          Use this screen to test cards, forms, animation states, empty states,
          or anything else you want to rehearse.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 24,
  },
  practiceCard: {
    gap: 14,
    borderRadius: 8,
    backgroundColor: '#E7F0EA',
    borderWidth: 1,
    borderColor: '#C8D8CD',
    padding: 22,
  },
  eyebrow: {
    color: '#42634A',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0,
    textTransform: 'uppercase',
  },
  title: {
    color: '#162018',
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 39,
  },
  subtitle: {
    color: '#516257',
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0,
    lineHeight: 24,
  },
});

export default PracticeScreen;
