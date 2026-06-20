import React, { useState } from 'react';
import {
  View, Text, StyleSheet, StatusBar, Platform, TouchableOpacity,
  Image, ScrollView, TextInput, Alert, KeyboardAvoidingView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Colors, Typography, Spacing, Rounded, Shadows } from '../theme/designSystem';
import { useApp } from '../navigation';
import { saveAlbum } from '../db';

export default function ImportScreen() {
  const { albums, refreshAlbums, switchTab } = useApp();
  const [selectedPhotos, setSelectedPhotos] = useState([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [showForm, setShowForm] = useState(false);

  const pickPhotos = async () => {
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
        setSelectedPhotos(result.assets);
        setShowForm(true);
      }
    } catch (e) {
      console.error('Image picker error:', e);
      Alert.alert('發生錯誤', '無法開啟相簿或選取照片，請重試。');
    }
  };

  const createAlbum = async () => {
    if (!title.trim()) {
      Alert.alert('請輸入標題', '寫真集需要一個標題');
      return;
    }

    const album = {
      id: Date.now().toString(36) + Math.random().toString(36).substring(2, 8),
      title: title.trim(),
      category: category.trim() || '',
      coverUri: selectedPhotos[0].uri,
      photos: selectedPhotos.map((asset, i) => ({
        id: `${Date.now()}-${i}`,
        uri: asset.uri,
        width: asset.width,
        height: asset.height,
        title: '',
        description: '',
        tags: [],
        isFavorite: false,
        createdAt: Date.now(),
      })),
      createdAt: Date.now(),
    };

    await saveAlbum(album);
    await refreshAlbums();

    // Reset form
    setSelectedPhotos([]);
    setTitle('');
    setCategory('');
    setShowForm(false);
    switchTab('home');
  };

  const resetForm = () => {
    setSelectedPhotos([]);
    setTitle('');
    setCategory('');
    setShowForm(false);
  };

  // ─── Album creation form (after selecting photos) ───
  if (showForm) {
    return (
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <StatusBar barStyle="dark-content" />
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.iconButton} onPress={resetForm}>
            <Ionicons name="arrow-back" size={24} color={Colors.onSurface} />
          </TouchableOpacity>
          <Text style={styles.topBarTitle}>建立寫真集</Text>
          <View style={styles.iconButton} />
        </View>
        <View style={styles.divider} />

        <ScrollView style={styles.formScroll} showsVerticalScrollIndicator={false}>
          {/* Preview thumbnails */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.previewRow}>
            {selectedPhotos.slice(0, 10).map((photo, i) => (
              <Image key={i} source={{ uri: photo.uri }} style={styles.previewThumb} />
            ))}
            {selectedPhotos.length > 10 && (
              <View style={[styles.previewThumb, styles.moreThumb]}>
                <Text style={styles.moreThumbText}>+{selectedPhotos.length - 10}</Text>
              </View>
            )}
          </ScrollView>
          <Text style={styles.photoCount}>
            已選擇 {selectedPhotos.length} 張照片
          </Text>

          {/* Title input */}
          <Text style={styles.fieldLabel}>標題</Text>
          <TextInput
            style={styles.input}
            placeholder="為你的寫真集命名..."
            placeholderTextColor={Colors.outline}
            value={title}
            onChangeText={setTitle}
            autoFocus
          />

          {/* Category input */}
          <Text style={styles.fieldLabel}>分類</Text>
          <TextInput
            style={styles.input}
            placeholder="例如：Portrait、Landscape、Travel"
            placeholderTextColor={Colors.outline}
            value={category}
            onChangeText={setCategory}
          />

          {/* Action buttons */}
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.cancelButton} onPress={resetForm}>
              <Text style={styles.cancelText}>取消</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.createButton} onPress={createAlbum} activeOpacity={0.8}>
              <Text style={styles.createText}>建立寫真集</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }

  // ─── Landing page (before selecting photos) ───
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.topBar}>
        <View style={styles.iconButton} />
        <Text style={styles.topBarTitle}>匯入照片</Text>
        <View style={styles.iconButton} />
      </View>
      <View style={styles.divider} />

      {albums.length === 0 ? (
        <View style={styles.landingContent}>
          <View style={styles.importCircle}>
            <Ionicons name="images-outline" size={48} color={Colors.onSurfaceVariant} />
          </View>
          <Text style={styles.landingTitle}>匯入你的寫真</Text>
          <Text style={styles.landingSubtitle}>
            從相簿選擇多張照片，{'\n'}建立一本專屬的數位寫真集
          </Text>
          <TouchableOpacity style={styles.importButton} onPress={pickPhotos} activeOpacity={0.8}>
            <Ionicons name="add" size={22} color={Colors.onPrimary} />
            <Text style={styles.importButtonText}>選擇照片</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.historyContainer}>
          <TouchableOpacity style={styles.historyImportButton} onPress={pickPhotos} activeOpacity={0.8}>
            <Ionicons name="add" size={22} color={Colors.onPrimary} />
            <Text style={styles.importButtonText}>繼續匯入照片</Text>
          </TouchableOpacity>
          <Text style={styles.historyTitle}>上傳紀錄</Text>
          <ScrollView style={styles.historyList} showsVerticalScrollIndicator={false} contentContainerStyle={{paddingBottom: 40}}>
            {[...albums].sort((a,b) => b.createdAt - a.createdAt).map(album => (
              <View key={album.id} style={styles.historyCard}>
                <Image source={{uri: album.coverUri}} style={styles.historyThumb} />
                <View style={styles.historyInfo}>
                  <Text style={styles.historyCardTitle}>{album.title}</Text>
                  <Text style={styles.historyCardMeta}>
                    {new Date(album.createdAt).toLocaleDateString()} · {album.photos?.length || 0} 張照片
                  </Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      )}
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
    alignItems: 'center',
    justifyContent: 'center',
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

  // ─── Landing styles ───
  landingContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    paddingBottom: 80,
  },
  importCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  landingTitle: {
    ...Typography.headlineMd,
    color: Colors.onSurface,
    marginBottom: 8,
  },
  landingSubtitle: {
    ...Typography.bodySm,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
  },
  importButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: Rounded.lg,
    gap: 8,
  },
  importButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 15,
    color: Colors.onPrimary,
  },
  historyContainer: {
    flex: 1,
    paddingHorizontal: Spacing.marginMobile,
    paddingTop: 20,
  },
  historyImportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    borderRadius: Rounded.lg,
    gap: 8,
    marginBottom: 32,
  },
  historyTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 16,
  },
  historyList: {
    flex: 1,
  },
  historyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Rounded.lg,
    marginBottom: 12,
    ...Shadows.ambient,
  },
  historyThumb: {
    width: 50,
    height: 50,
    borderRadius: Rounded.md,
    marginRight: 16,
  },
  historyInfo: {
    flex: 1,
  },
  historyCardTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: Colors.onSurface,
    marginBottom: 4,
  },
  historyCardMeta: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: Colors.outline,
  },

  // ─── Form styles ───
  formScroll: {
    flex: 1,
    paddingHorizontal: Spacing.marginMobile + 4,
  },
  previewRow: {
    marginTop: 20,
    marginBottom: 8,
  },
  previewThumb: {
    width: 80,
    height: 80,
    borderRadius: Rounded.md,
    marginRight: 8,
  },
  moreThumb: {
    backgroundColor: Colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreThumbText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: Colors.onSurfaceVariant,
  },
  photoCount: {
    ...Typography.bodySm,
    color: Colors.onSurfaceVariant,
    marginBottom: 28,
  },
  fieldLabel: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: Colors.onSurfaceVariant,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  input: {
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Rounded.lg,
    paddingHorizontal: 16,
    paddingVertical: 14,
    ...Typography.bodyLg,
    color: Colors.onSurface,
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    marginBottom: 40,
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: Rounded.lg,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    alignItems: 'center',
  },
  cancelText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 15,
    color: Colors.onSurface,
  },
  createButton: {
    flex: 1.5,
    paddingVertical: 14,
    borderRadius: Rounded.lg,
    backgroundColor: Colors.primary,
    alignItems: 'center',
  },
  createText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 15,
    color: Colors.onPrimary,
  },
});
