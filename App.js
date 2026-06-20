import React, { useCallback } from 'react';
import { StyleSheet, View, Modal } from 'react-native';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import {
  PlayfairDisplay_600SemiBold,
  PlayfairDisplay_700Bold,
} from '@expo-google-fonts/playfair-display';
import { Inter_400Regular, Inter_600SemiBold } from '@expo-google-fonts/inter';
import { Colors } from './src/theme/designSystem';
import { AppProvider, useApp } from './src/navigation';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import ImportScreen from './src/screens/ImportScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import AlbumViewerScreen from './src/screens/AlbumViewerScreen';
import PhotoDetailScreen from './src/screens/PhotoDetailScreen';
import BottomTabBar from './src/components/BottomTabBar';

// Keep splash screen visible while fonts load
SplashScreen.preventAutoHideAsync();

function AppContent() {
  const { currentScreen, currentTab } = useApp();
  const isModal = currentScreen.name !== 'tabs';
  const showAlbumViewer = currentScreen.name === 'albumViewer' || currentScreen.name === 'photoDetail';
  const showPhotoDetail = currentScreen.name === 'photoDetail';

  return (
    <View style={styles.container}>
      {/* ─── Tab screens ─── */}
      <View style={styles.tabContent}>
        {currentTab === 'home' && <HomeScreen />}
        {currentTab === 'import' && <ImportScreen />}
        {currentTab === 'profile' && <ProfileScreen />}
      </View>

      {/* ─── Bottom tab bar ─── */}
      {!isModal && <BottomTabBar />}

      {/* ─── Album viewer modal (stays open while PhotoDetail is shown) ─── */}
      <Modal visible={showAlbumViewer} animationType="slide" statusBarTranslucent>
        <AlbumViewerScreen />

        {/* ─── Photo detail modal (stacks on top of album viewer) ─── */}
        <Modal visible={showPhotoDetail} animationType="slide" statusBarTranslucent>
          <PhotoDetailScreen />
        </Modal>
      </Modal>
    </View>
  );
}

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    'PlayfairDisplay-SemiBold': PlayfairDisplay_600SemiBold,
    'PlayfairDisplay-Bold': PlayfairDisplay_700Bold,
    'Inter-Regular': Inter_400Regular,
    'Inter-SemiBold': Inter_600SemiBold,
  });

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded || fontError) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <View style={styles.root} onLayout={onLayoutRootView}>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  tabContent: {
    flex: 1,
  },
});
