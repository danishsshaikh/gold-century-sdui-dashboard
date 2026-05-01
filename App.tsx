import React, { useCallback, useState } from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import BuyGoldScreen from './src/screens/BuyGoldScreen';
import GoldDashboardScreen from './src/screens/GoldDashboardScreen';

type AppRoute = 'home' | 'buy-gold';

function App() {
  const [route, setRoute] = useState<AppRoute>('home');

  const handleNavigate = useCallback((nextRoute: string) => {
    if (nextRoute === '/buy-gold') {
      setRoute('buy-gold');
    }
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#10100F" />
      <SafeAreaView style={styles.safeArea}>
        {route === 'buy-gold' ? (
          <BuyGoldScreen onBack={() => setRoute('home')} />
        ) : (
          <GoldDashboardScreen onNavigate={handleNavigate} />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#10100F',
  },
});

export default App;
