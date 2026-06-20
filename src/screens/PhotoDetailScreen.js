import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Image, TouchableOpacity,
  TextInput, StatusBar, Platform, Alert, KeyboardAvoidingView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Rounded, Shadows } from '../theme/designSystem';
import { useApp } from '../navigation';
import { updatePhoto, deletePhoto } from '../db';

export default function PhotoDetailScreen() {
  const { goBack, currentScreen, refreshAlbums } = useApp();
  const { album, photo, photoIndex } = currentScreen.params || {};

  const [title, setTitle] = useState(photo?.title || '');
  const [description, setDescription] = useState(photo?.description || '');
  const [isFavorite, setIsFavorite] = useState(photo?.isFavorite || false);

  if (!album || !photo) return null;

  const handleSave = async () => {
    await updatePhoto(album.id, photo.id, {
      title,
      description,
      isFavorite,
    });
    await refreshAlbums();
    goBack();
  };

  const handleDelete = () => {
    Alert.alert('刪除照片', '確定要從寫真集中刪除這張照片嗎？', [
      { text: '取消', style: 'cancel' },
      {
        text: '刪除',
        style: 'destructive',
        onPress: async () => {
          await deletePhoto(album.id, photo.id);
          await refreshAlbums();
          goBack();
        },
      },
    ]);
  };

  const handleMenuPress = () => {
    Alert.alert('管理照片', '請選擇您要進行的操作', [
      { text: '取消', style: 'cancel' },
      {
        text: '刪除照片',
        style: 'destructive',
        onPress: handleDelete,
      },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerBtn} onPress={goBack}>
          <Ionicons name="arrow-back" size={22} color={Colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detail</Text>
        <TouchableOpacity style={styles.headerBtn} onPress={handleMenuPress}>
          <Ionicons name="ellipsis-vertical" size={20} color={Colors.onSurface} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Photo preview */}
        <View style={styles.photoContainer}>
          <Image source={{ uri: photo.uri }} style={styles.photo} resizeMode="cover" />
          <TouchableOpacity
            style={styles.favButton}
            onPress={() => setIsFavorite(!isFavorite)}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={22}
              color={isFavorite ? '#e74c3c' : Colors.onSurfaceVariant}
            />
          </TouchableOpacity>
          {/* Date pill */}
          <View style={styles.datePill}>
            <Ionicons name="calendar-outline" size={13} color="#fff" />
            <Text style={styles.datePillText}>
              {new Date(photo.createdAt).toLocaleDateString('zh-TW')}
            </Text>
          </View>
        </View>

        {/* Title section */}
        <Text style={styles.sectionLabel}>TITLE</Text>
        <TextInput
          style={styles.titleInput}
          placeholder="為照片命名..."
          placeholderTextColor={Colors.outline}
          value={title}
          onChangeText={setTitle}
        />

        {/* Description section */}
        <Text style={styles.sectionLabel}>DESCRIPTION</Text>
        <TextInput
          style={styles.descInput}
          placeholder="記錄你的回憶..."
          placeholderTextColor={Colors.outline}
          value={description}
          onChangeText={setDescription}
          multiline
          textAlignVertical="top"
        />


      </ScrollView>

      {/* Bottom action bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.cancelBtn} onPress={goBack}>
          <Text style={styles.cancelBtnText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave} activeOpacity={0.8}>
          <Text style={styles.saveBtnText}>Save Changes</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 44) + 8 : 54,
    paddingHorizontal: Spacing.marginMobile,
    paddingBottom: 10,
  },
  headerBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 15,
    color: Colors.onSurface,
  },

  scroll: {
    flex: 1,
    paddingHorizontal: Spacing.marginMobile,
  },

  // ─── Photo ───
  photoContainer: {
    borderRadius: Rounded.xl,
    overflow: 'hidden',
    marginBottom: 20,
    position: 'relative',
    ...Shadows.ambient,
  },
  photo: {
    width: '100%',
    height: 260,
  },
  favButton: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  datePill: {
    position: 'absolute',
    bottom: 14,
    left: 14,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Rounded.full,
    gap: 6,
  },
  datePillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#fff',
  },

  // ─── Form fields ───
  sectionLabel: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: Colors.onSurfaceVariant,
    letterSpacing: 1,
    marginBottom: 8,
    marginTop: 4,
  },
  titleInput: {
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Rounded.lg,
    paddingHorizontal: 16,
    paddingVertical: 14,
    ...Typography.cardTitle,
    color: Colors.onSurface,
    marginBottom: 18,
  },
  descInput: {
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Rounded.lg,
    paddingHorizontal: 16,
    paddingVertical: 14,
    ...Typography.bodyLg,
    color: Colors.onSurface,
    minHeight: 100,
    marginBottom: 18,
  },



  // ─── Bottom bar ───
  bottomBar: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.marginMobile,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'android' ? 64 : 32,
    gap: 12,
    borderTopWidth: 0.5,
    borderTopColor: Colors.outlineVariant,
    backgroundColor: Colors.background,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: Rounded.lg,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    alignItems: 'center',
  },
  cancelBtnText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 15,
    color: Colors.onSurface,
  },
  saveBtn: {
    flex: 1.6,
    paddingVertical: 15,
    borderRadius: Rounded.lg,
    backgroundColor: Colors.primary,
    alignItems: 'center',
  },
  saveBtnText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 15,
    color: Colors.onPrimary,
  },
});
