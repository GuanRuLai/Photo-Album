import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/designSystem';
import { useApp } from '../navigation';

export default function BottomTabBar() {
  const { currentTab, switchTab } = useApp();

  const tabs = [
    { key: 'home', label: 'Home', icon: 'home-outline', activeIcon: 'home' },
    { key: 'import', label: 'Import', icon: 'add-circle-outline', activeIcon: 'add-circle' },
    { key: 'profile', label: 'Profile', icon: 'person-outline', activeIcon: 'person' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.divider} />
      <View style={styles.tabRow}>
        {tabs.map((tab) => {
          const isActive = currentTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              style={styles.tabItem}
              onPress={() => switchTab(tab.key)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={isActive ? tab.activeIcon : tab.icon}
                size={24}
                color={isActive ? Colors.primary : Colors.outline}
              />
              <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
  },
  divider: {
    height: 0.5,
    backgroundColor: Colors.outlineVariant,
  },
  tabRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 8,
    paddingBottom: Platform.OS === 'ios' ? 44 : 54,
  },
  tabItem: {
    alignItems: 'center',
    paddingVertical: 4,
    minWidth: 64,
  },
  tabLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: Colors.outline,
    marginTop: 4,
  },
  tabLabelActive: {
    fontFamily: 'Inter-SemiBold',
    color: Colors.primary,
  },
});
