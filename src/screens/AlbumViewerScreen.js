import React, { useRef, useState } from 'react';
import {
  View, Text, StyleSheet, Animated, FlatList, Dimensions,
  TouchableOpacity, Image, StatusBar, Platform, Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useApp } from '../navigation';
import { Colors, Rounded } from '../theme/designSystem';
import { updatePhoto, updateAlbum } from '../db';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// ─── Carousel geometry ───
const CARD_WIDTH = SCREEN_WIDTH * 0.66;
const CARD_MARGIN = 10;
const SNAP_INTERVAL = CARD_WIDTH + CARD_MARGIN * 2;
const SIDE_PADDING = (SCREEN_WIDTH - CARD_WIDTH) / 2 - CARD_MARGIN;
const CARD_HEIGHT = SCREEN_HEIGHT * 0.58;

export default function AlbumViewerScreen() {
  const { goBack, navigate, currentScreen, albums, refreshAlbums } = useApp();
  const initialAlbum = currentScreen.params?.album;
  
  // Find the fresh album from global state to reflect realtime updates
  const album = albums.find(a => a.id === initialAlbum?.id) || initialAlbum;

  const scrollX = useRef(new Animated.Value(0)).current;
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!album) return null;
  const photos = album.photos || [];

  const handleToggleFavorite = async (photo) => {
    await updatePhoto(album.id, photo.id, { isFavorite: !photo.isFavorite });
    await refreshAlbums();
  };

  const handleImportMorePhotos = async () => {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        Alert.alert('需要權限', '請允許存取相簿以匯入照片');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsMultipleSelection: true,
        quality: 0.85,
        selectionLimit: 10000,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const newPhotos = result.assets.map((asset, i) => ({
        id: `${Date.now()}-${i}`,
        uri: asset.uri,
        width: asset.width,
        height: asset.height,
        title: '',
        description: '',
        tags: [],
        isFavorite: false,
        createdAt: Date.now(),
      }));

      const updatedPhotos = [...(album.photos || []), ...newPhotos];
      const updates = { photos: updatedPhotos };
      
      if ((album.photos || []).length === 0) {
        updates.coverUri = newPhotos[0].uri;
      }

      await updateAlbum(album.id, updates);
      await refreshAlbums();
    }
    } catch (e) {
      console.error('Image picker error:', e);
      Alert.alert('發生錯誤', '無法開啟相簿或選取照片，請重試。');
    }
  };

  // ─── Render each carousel card ───
  const renderCard = ({ item, index }) => {
    const inputRange = [
      (index - 1) * SNAP_INTERVAL,
      index * SNAP_INTERVAL,
      (index + 1) * SNAP_INTERVAL,
    ];

    // Roulette-style transforms
    const scale = scrollX.interpolate({
      inputRange,
      outputRange: [0.85, 1, 0.85],
      extrapolate: 'clamp',
    });

    const rotate = scrollX.interpolate({
      inputRange,
      outputRange: ['-15deg', '0deg', '15deg'],
      extrapolate: 'clamp',
    });

    const opacity = scrollX.interpolate({
      inputRange,
      outputRange: [0.6, 1, 0.6],
      extrapolate: 'clamp',
    });

    const translateY = scrollX.interpolate({
      inputRange,
      outputRange: [60, 0, 60],
      extrapolate: 'clamp',
    });

    return (
      <Animated.View
        style={[
          styles.cardWrapper,
          {
            width: CARD_WIDTH,
            marginHorizontal: CARD_MARGIN,
            transform: [
              { scale },
              { rotate },
              { translateY },
            ],
            opacity,
          },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.95}
          style={styles.card}
          onPress={() => navigate('photoDetail', { album, photo: item, photoIndex: index })}
        >
          {/* Photo */}
          <Image source={{ uri: item.uri }} style={styles.cardImage} resizeMode="cover" />

          {/* Bottom info area */}
          <View style={styles.cardInfo}>
            <View style={styles.cardTextArea}>
              <Text style={styles.cardTitle} numberOfLines={1}>
                {item.title || album.title}
              </Text>
              <Text style={styles.cardDesc} numberOfLines={2}>
                {item.description || '點擊查看詳情'}
              </Text>
            </View>
            <TouchableOpacity style={styles.heartBtn} activeOpacity={0.7} onPress={() => handleToggleFavorite(item)}>
              <Ionicons
                name={item.isFavorite ? 'heart' : 'heart-outline'}
                size={20}
                color={item.isFavorite ? '#ff3b30' : "rgba(255,255,255,0.7)"}
              />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  // ─── Dot indicator (max 5 visible) ───
  const MAX_DOTS = 5;
  let dotStart = Math.max(0, currentIndex - Math.floor(MAX_DOTS / 2));
  let dotEnd = Math.min(photos.length, dotStart + MAX_DOTS);
  if (dotEnd - dotStart < MAX_DOTS) {
    dotStart = Math.max(0, dotEnd - MAX_DOTS);
  }
  const visibleDots = [];
  for (let i = dotStart; i < dotEnd; i++) {
    visibleDots.push(i);
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* ─── Header ─── */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={goBack} activeOpacity={0.7}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>

        <View style={styles.titlePill}>
          <View style={styles.goldenDot} />
          <Text style={styles.titlePillText}>數位記憶卡</Text>
        </View>

        <TouchableOpacity style={styles.addPhotosButton} activeOpacity={0.7} onPress={handleImportMorePhotos}>
          <Ionicons name="add" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* ─── 3D Carousel ─── */}
      <View style={styles.carouselContainer}>
        <Animated.FlatList
          data={photos}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={SNAP_INTERVAL}
          decelerationRate="fast"
          bounces={false}
          scrollEventThrottle={16}
          contentContainerStyle={{
            paddingHorizontal: SIDE_PADDING,
            alignItems: 'center',
          }}
          getItemLayout={(_, index) => ({
            length: SNAP_INTERVAL,
            offset: SNAP_INTERVAL * index,
            index,
          })}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: true }
          )}
          onMomentumScrollEnd={(e) => {
            const idx = Math.round(e.nativeEvent.contentOffset.x / SNAP_INTERVAL);
            setCurrentIndex(Math.max(0, Math.min(idx, photos.length - 1)));
          }}
          renderItem={renderCard}
        />
      </View>

      {/* ─── Page indicator ─── */}
      <View style={styles.indicatorArea}>
        <Text style={styles.pageText}>
          {currentIndex + 1} OF {photos.length}
        </Text>
        <View style={styles.dotsRow}>
          {visibleDots.map((i) => (
            <View
              key={i}
              style={[styles.dot, i === currentIndex && styles.dotActive]}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },

  // ─── Header ───
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 44) + 10 : 54,
    paddingBottom: 12,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titlePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.10)',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 24,
  },
  goldenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#e9c176',
    marginRight: 10,
  },
  titlePillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#fff',
    letterSpacing: 2,
  },
  addPhotosButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },


  // ─── Carousel ───
  carouselContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  cardWrapper: {
    height: CARD_HEIGHT,
  },
  card: {
    flex: 1,
    borderRadius: Rounded.xl,
    overflow: 'hidden',
    backgroundColor: '#2a2a2a',
  },
  cardImage: {
    flex: 1,
  },
  cardInfo: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 18,
    paddingTop: 14,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  cardTextArea: {
    flex: 1,
    marginRight: 12,
  },
  cardTitle: {
    fontFamily: 'PlayfairDisplay-SemiBold',
    fontSize: 18,
    color: '#fff',
    marginBottom: 4,
  },
  cardDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: 'rgba(255,255,255,0.55)',
    lineHeight: 18,
  },
  heartBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ─── Page indicator ───
  indicatorArea: {
    alignItems: 'center',
    paddingBottom: Platform.OS === 'android' ? 68 : 54,
    paddingTop: 16,
  },
  pageText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13,
    color: 'rgba(255,255,255,0.60)',
    letterSpacing: 2.5,
    marginBottom: 14,
  },
  dotsRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 7,
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  dotActive: {
    width: 26,
    borderRadius: 5,
    backgroundColor: '#fff',
  },
});
