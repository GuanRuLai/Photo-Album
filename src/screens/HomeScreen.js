import React, { useState } from 'react';
import { View, Text, StyleSheet, StatusBar, Platform, TouchableOpacity, TextInput, Alert, Modal, KeyboardAvoidingView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '../theme/designSystem';
import { useApp } from '../navigation';
import { deleteAlbum, updateAlbum } from '../db';
import MasonryGrid from '../components/MasonryGrid';

export default function HomeScreen() {
  const { albums, refreshAlbums, navigate } = useApp();
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [selectedAlbums, setSelectedAlbums] = useState([]);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [isRenameModalVisible, setIsRenameModalVisible] = useState(false);
  const [albumToRename, setAlbumToRename] = useState(null);
  const [newAlbumTitle, setNewAlbumTitle] = useState('');

  const filteredAlbums = albums.filter(a => 
    (a.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    (a.category || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAlbumPress = (album) => {
    if (isSelectionMode) {
      toggleSelection(album.id);
    } else {
      navigate('albumViewer', { album });
    }
  };

  const handleAlbumLongPress = (album) => {
    if (isSelectionMode) return;

    Alert.alert('管理寫真集', album.title, [
      { text: '取消', style: 'cancel' },
      { 
        text: '重新命名', 
        onPress: () => promptRename(album) 
      },
      { 
        text: '多重選取', 
        onPress: () => {
          setIsSelectionMode(true);
          setSelectedAlbums([album.id]);
        }
      }
    ]);
  };

  const promptRename = (album) => {
    setAlbumToRename(album);
    setNewAlbumTitle(album.title);
    setIsRenameModalVisible(true);
  };

  const handleRenameSubmit = async () => {
    if (albumToRename && newAlbumTitle.trim()) {
      await updateAlbum(albumToRename.id, { title: newAlbumTitle.trim() });
      await refreshAlbums();
    }
    setIsRenameModalVisible(false);
    setAlbumToRename(null);
  };

  const toggleSelection = (albumId) => {
    if (selectedAlbums.includes(albumId)) {
      const newSelection = selectedAlbums.filter(id => id !== albumId);
      setSelectedAlbums(newSelection);
      if (newSelection.length === 0) {
        setIsSelectionMode(false);
      }
    } else {
      setSelectedAlbums([...selectedAlbums, albumId]);
    }
  };

  const handleDeleteSelected = async () => {
    for (const id of selectedAlbums) {
      await deleteAlbum(id);
    }
    await refreshAlbums();
    setIsSelectionMode(false);
    setSelectedAlbums([]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Top bar */}
      <View style={styles.topBar}>
        {isSelectionMode ? (
          <>
            <TouchableOpacity style={styles.textButton} onPress={() => { setIsSelectionMode(false); setSelectedAlbums([]); }}>
              <Text style={styles.topBarActionText}>取消</Text>
            </TouchableOpacity>
            <Text style={styles.topBarTitle}>已選擇 {selectedAlbums.length} 項</Text>
            <TouchableOpacity style={styles.textButton} onPress={handleDeleteSelected}>
              <Text style={[styles.topBarActionText, { color: '#ff3b30' }]}>刪除</Text>
            </TouchableOpacity>
          </>
        ) : isSearchActive ? (
          <>
            <TouchableOpacity style={styles.iconButton} onPress={() => { setIsSearchActive(false); setSearchQuery(''); }}>
              <Ionicons name="arrow-back" size={24} color={Colors.onSurface} />
            </TouchableOpacity>
            <TextInput 
              style={styles.searchInput}
              placeholder="搜尋寫真集..."
              placeholderTextColor={Colors.outline}
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus
            />
            <View style={styles.iconButton} />
          </>
        ) : (
          <>
            <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
              <Ionicons name="menu" size={24} color={Colors.onSurface} />
            </TouchableOpacity>
            <Text style={styles.topBarTitle}>Digital Photo Card</Text>
            <TouchableOpacity style={styles.iconButton} activeOpacity={0.7} onPress={() => setIsSearchActive(true)}>
              <Ionicons name="search" size={22} color={Colors.onSurface} />
            </TouchableOpacity>
          </>
        )}
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Section header */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>數位記憶卡</Text>
        <Text style={styles.sectionSubtitle}>專屬於你的數位記憶寫真</Text>
      </View>

      {/* Album grid */}
      <MasonryGrid
        data={filteredAlbums}
        onAlbumPress={handleAlbumPress}
        onAlbumLongPress={handleAlbumLongPress}
        isSelectionMode={isSelectionMode}
        selectedAlbums={selectedAlbums}
      />

      {/* Rename Modal */}
      <Modal
        visible={isRenameModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsRenameModalVisible(false)}
      >
        <KeyboardAvoidingView 
          style={styles.modalOverlay}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>重新命名寫真集</Text>
            <TextInput
              style={styles.modalInput}
              value={newAlbumTitle}
              onChangeText={setNewAlbumTitle}
              autoFocus
              placeholder="輸入新的名稱..."
              placeholderTextColor={Colors.outline}
            />
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.modalBtnCancel} onPress={() => setIsRenameModalVisible(false)}>
                <Text style={styles.modalBtnTextCancel}>取消</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalBtnSubmit} onPress={handleRenameSubmit} activeOpacity={0.8}>
                <Text style={styles.modalBtnTextSubmit}>儲存</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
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
  textButton: {
    height: 40,
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  topBarTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 15,
    color: Colors.onSurface,
    letterSpacing: 0.3,
  },
  topBarActionText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 15,
    color: Colors.onSurface,
  },
  searchInput: {
    flex: 1,
    height: 40,
    marginHorizontal: 12,
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontFamily: 'Inter-Regular',
    fontSize: 15,
    color: Colors.onSurface,
  },
  divider: {
    height: 0.5,
    backgroundColor: Colors.outlineVariant,
    marginHorizontal: Spacing.marginMobile,
  },
  sectionHeader: {
    paddingHorizontal: Spacing.marginMobile + 6,
    paddingTop: Spacing.stackLg,
    paddingBottom: Spacing.stackMd,
  },
  sectionTitle: {
    ...Typography.displayLgMobile,
    color: Colors.onBackground,
    marginBottom: 6,
  },
  sectionSubtitle: {
    ...Typography.bodySm,
    color: Colors.onSurfaceVariant,
    lineHeight: 22,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: 16,
    padding: 24,
  },
  modalTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 18,
    color: Colors.onSurface,
    marginBottom: 16,
  },
  modalInput: {
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: 8,
    padding: 12,
    fontFamily: 'Inter-Regular',
    fontSize: 15,
    color: Colors.onSurface,
    marginBottom: 24,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 16,
  },
  modalBtnCancel: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  modalBtnTextCancel: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 15,
    color: Colors.onSurfaceVariant,
  },
  modalBtnSubmit: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: Colors.primary,
    borderRadius: 8,
  },
  modalBtnTextSubmit: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 15,
    color: Colors.onPrimary,
  },
});
