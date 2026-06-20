import React from 'react';
import { View, StyleSheet, ScrollView, Image, TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Rounded, Spacing, Shadows, Typography } from '../theme/designSystem';

export default function MasonryGrid({ data, onAlbumPress, onAlbumLongPress, isSelectionMode, selectedAlbums = [] }) {
  if (!data || data.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyEmoji}>📷</Text>
        <Text style={styles.emptyTitle}>尚無寫真集</Text>
        <Text style={styles.emptyText}>
          點擊下方「Import」開始建立你的第一本數位寫真集
        </Text>
      </View>
    );
  }

  // Split albums into two columns for masonry layout
  const leftColumn = [];
  const rightColumn = [];

  data.forEach((item, index) => {
    if (index % 2 === 0) {
      leftColumn.push(item);
    } else {
      rightColumn.push(item);
    }
  });


  const renderCard = (album) => {
    // Estimate height based on cover image ratio; fallback to pleasant default
    const firstPhoto = album.photos && album.photos[0];
    const ratio = firstPhoto && firstPhoto.width && firstPhoto.height
      ? firstPhoto.height / firstPhoto.width
      : 1.2;
    const height = 155 * ratio;

    return (
      <TouchableOpacity
        key={album.id}
        style={[
          styles.cardContainer,
          isSelectionMode && selectedAlbums.includes(album.id) && styles.cardContainerSelected
        ]}
        activeOpacity={0.9}
        onPress={() => onAlbumPress && onAlbumPress(album)}
        onLongPress={() => onAlbumLongPress && onAlbumLongPress(album)}
        delayLongPress={400}
      >
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: album.coverUri }}
            style={[styles.image, { height }]}
            resizeMode="cover"
          />
          {/* Category chip overlay */}
          {album.category && !isSelectionMode ? (
            <View style={styles.chipOverlay}>
              <Text style={styles.chipText}>{album.category}</Text>
            </View>
          ) : null}
          {/* Selection indicator overlay */}
          {isSelectionMode && (
            <View style={styles.selectionOverlay}>
              {selectedAlbums.includes(album.id) ? (
                <Ionicons name="checkmark-circle" size={28} color={Colors.primary} />
              ) : (
                <Ionicons name="ellipse-outline" size={28} color="rgba(255,255,255,0.9)" />
              )}
            </View>
          )}
        </View>
        <View style={styles.textWrapper}>
          <Text style={styles.cardTitle} numberOfLines={1}>
            {album.title || 'Untitled'}
          </Text>
          <Text style={styles.cardSubtitle} numberOfLines={1}>
            {album.photos ? `${album.photos.length} 張照片` : ''}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <View style={styles.row}>
        <View style={styles.column}>{leftColumn.map(renderCard)}</View>
        <View style={styles.column}>{rightColumn.map(renderCard)}</View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.gutter,
    paddingTop: 80,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    ...Typography.headlineMd,
    color: Colors.onSurface,
    marginBottom: 8,
  },
  emptyText: {
    ...Typography.bodySm,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: 22,
  },
  scrollContent: {
    paddingHorizontal: Spacing.marginMobile,
    paddingBottom: 100,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  column: {
    flex: 1,
    marginHorizontal: 6,
  },
  cardContainer: {
    marginBottom: Spacing.stackMd,
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Rounded.xl,
    ...Shadows.ambient,
  },
  imageWrapper: {
    position: 'relative',
    overflow: 'hidden',
    borderTopLeftRadius: Rounded.xl,
    borderTopRightRadius: Rounded.xl,
  },
  image: {
    width: '100%',
  },
  chipOverlay: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: Rounded.full,
  },
  chipText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: Colors.onSurface,
    letterSpacing: 0.3,
  },
  textWrapper: {
    paddingTop: 12,
    paddingHorizontal: 14,
    paddingBottom: 14,
  },
  cardTitle: {
    ...Typography.cardTitle,
    color: Colors.onSurface,
  },
  cardSubtitle: {
    ...Typography.bodySm,
    color: Colors.onSurfaceVariant,
    marginTop: 2,
    fontSize: 13,
  },
  selectionOverlay: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 10,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 14,
  },
  cardContainerSelected: {
    borderWidth: 2,
    borderColor: Colors.primary,
  },
});
