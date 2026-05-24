// PhysiqueOS — Tab Layout with Floating Glass Navigation Bar
import React from 'react';
import { Tabs } from 'expo-router';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

type TabIconName = 'home' | 'barbell' | 'stats-chart' | 'body' | 'settings';

const TAB_CONFIG: {
  name: string;
  title: string;
  icon: TabIconName;
}[] = [
  { name: 'index', title: 'Home', icon: 'home' },
  { name: 'workout', title: 'Workout', icon: 'barbell' },
  { name: 'analytics', title: 'Analytics', icon: 'stats-chart' },
  { name: 'progress', title: 'Progress', icon: 'body' },
  { name: 'settings', title: 'Settings', icon: 'settings' },
];

function TabIcon({ name, focused }: { name: TabIconName; focused: boolean }) {
  const iconMap: Record<TabIconName, keyof typeof Ionicons.glyphMap> = {
    home: focused ? 'home' : 'home-outline',
    barbell: focused ? 'barbell' : 'barbell-outline',
    'stats-chart': focused ? 'stats-chart' : 'stats-chart-outline',
    body: focused ? 'body' : 'body-outline',
    settings: focused ? 'settings' : 'settings-outline',
  };

  return (
    <View style={[styles.tabIconContainer, focused && styles.tabIconActive]}>
      <Ionicons
        name={iconMap[name]}
        size={22}
        color={focused ? COLORS.accent.blue : COLORS.text.muted}
      />
      {focused && <View style={[styles.activeIndicator, { backgroundColor: COLORS.accent.blue }]} />}
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: COLORS.accent.blue,
        tabBarInactiveTintColor: COLORS.text.muted,
        tabBarLabelStyle: styles.tabLabel,
        tabBarItemStyle: styles.tabItem,
      }}
    >
      {TAB_CONFIG.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ focused }) => (
              <TabIcon name={tab.icon} focused={focused} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 24 : 16,
    left: 16,
    right: 16,
    height: 68,
    backgroundColor: 'rgba(7,11,20,0.92)',
    borderRadius: BORDER_RADIUS['3xl'],
    borderWidth: 1,
    borderColor: COLORS.glass.border,
    borderTopWidth: 1,
    borderTopColor: COLORS.glass.border,
    paddingBottom: 0,
    paddingTop: 8,
    ...SHADOWS.glass,
    elevation: 20,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.3,
    marginTop: 2,
  },
  tabItem: {
    paddingTop: 4,
  },
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 44,
    height: 32,
  },
  tabIconActive: {
    // subtle glow behind active icon
  },
  activeIndicator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginTop: 4,
  },
});
