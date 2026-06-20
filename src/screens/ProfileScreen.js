import React from 'react';
import { View, Text, StyleSheet, StatusBar, Platform, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Rounded, Shadows } from '../theme/designSystem';
import { useApp } from '../navigation';

export default function ProfileScreen() {
  const { albums, navigate } = useApp();

  const totalPhotos = albums.reduce((sum, a) => sum + (a.photos ? a.photos.length : 0), 0);

  const favoritePhotos = albums.reduce((favs, album) => {
    const albumFavs = (album.photos || []).filter(p => p.isFavorite).map(p => ({
      ...p,
      album
    }));
    return [...favs, ...albumFavs];
  }, []).sort((a,b) => b.createdAt - a.createdAt);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.topBar}>
        <View style={styles.iconButton} />
        <Text style={styles.topBarTitle}>Profile</Text>
        <View style={styles.iconButton} />
      </View>
      <View style={styles.divider} />

      <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false} contentContainerStyle={{paddingBottom: 40}}>
        <View style={styles.content}>
          {/* Avatar */}
          <View style={styles.avatar}>
            <Ionicons name="person" size={40} color={Colors.outline} />
          </View>
          <Text style={styles.name}>數位記憶卡</Text>
          <Text style={styles.bio}>專屬於你的數位記憶寫真</Text>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{albums.length}</Text>
              <Text style={styles.statLabel}>寫真集</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{totalPhotos}</Text>
              <Text style={styles.statLabel}>照片</Text>
            </View>
          </View>
        </View>

        {/* Favorites section */}
        <View style={styles.favSection}>
          <Text style={styles.sectionTitle}>我的最愛</Text>
          {favoritePhotos.length === 0 ? (
            <View style={styles.emptyFavCard}>
              <Ionicons name="heart-outline" size={32} color={Colors.outlineVariant} />
              <Text style={styles.emptyFav}>尚無收藏的照片</Text>
            </View>
          ) : (
            <View style={styles.favGrid}>
              {favoritePhotos.map((photo, i) => (
                <TouchableOpacity 
                  key={`${photo.album.id}-${photo.id}-${i}`} 
                  style={styles.favCard}
                  onPress={() => navigate('photoDetail', { album: photo.album, photo: photo })}
                  activeOpacity={0.8}
                >
                  <Image source={{uri: photo.uri}} style={styles.favImage} resizeMode="cover" />
                  <View style={styles.favInfo}>
                    <Text style={styles.favTitle} numberOfLines={1}>{photo.title || '未命名照片'}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 44) + 12 : 56,
    paddingHorizontal: Spacing.marginMobile,
    paddingBottom: 12,
  },
  iconButton: {
    width: 40,
    height: 40,
  },
  topBarTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 15,
    color: Colors.onSurface,
    letterSpacing: 0.3,
  },
  divider: {
    height: 0.5,
    backgroundColor: Colors.outlineVariant,
    marginHorizontal: Spacing.marginMobile,
  },
  scrollArea: {
    flex: 1,
  },
  content: {
    alignItems: 'center',
    paddingTop: 48,
    paddingBottom: 40,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: Colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  name: {
    ...Typography.headlineMd,
    color: Colors.onSurface,
    marginBottom: 6,
  },
  bio: {
    ...Typography.bodySm,
    color: Colors.onSurfaceVariant,
    marginBottom: 32,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Rounded.xl,
    paddingVertical: 20,
    paddingHorizontal: 40,
    gap: 0,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
  },
  statItem: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  statNumber: {
    fontFamily: 'PlayfairDisplay-Bold',
    fontSize: 28,
    color: Colors.onSurface,
    marginBottom: 4,
  },
  statLabel: {
    ...Typography.bodySm,
    color: Colors.onSurfaceVariant,
  },
  statDivider: {
    width: 1,
    backgroundColor: Colors.outlineVariant,
  },
  
  // Favorites
  favSection: {
    paddingHorizontal: Spacing.marginMobile,
  },
  sectionTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 16,
  },
  emptyFavCard: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Rounded.xl,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    borderStyle: 'dashed',
  },
  emptyFav: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: Colors.outline,
    marginTop: 12,
  },
  favGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  favCard: {
    width: '48%',
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Rounded.lg,
    marginBottom: 16,
    overflow: 'hidden',
    ...Shadows.ambient,
  },
  favImage: {
    width: '100%',
    height: 120,
    backgroundColor: Colors.surfaceContainerHigh,
  },
  favInfo: {
    padding: 12,
  },
  favTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13,
    color: Colors.onSurface,
  },
});
