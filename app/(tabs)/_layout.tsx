/**
 * Main Tabs Layout - Y2K styled tab navigation
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';
import { colors, fonts, spacing } from '@/theme';

function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>['name'];
  color: string;
}) {
  return <FontAwesome size={20} style={{ marginBottom: -3 }} {...props} />;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.accent.orange,
        tabBarInactiveTintColor: colors.chrome.silver,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'WALK',
          tabBarIcon: ({ color }) => <TabBarIcon name="paw" color={color} />,
        }}
      />
      <Tabs.Screen
        name="beasts"
        options={{
          title: 'BEASTS',
          tabBarIcon: ({ color }) => <TabBarIcon name="star" color={color} />,
        }}
      />
      <Tabs.Screen
        name="battle"
        options={{
          title: 'BATTLE',
          tabBarIcon: ({ color }) => <TabBarIcon name="bolt" color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'TRAINER',
          tabBarIcon: ({ color }) => <TabBarIcon name="user" color={color} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.sky.dark,
    borderTopWidth: 3,
    borderTopColor: colors.chrome.silver,
    paddingTop: spacing.xs,
    paddingBottom: spacing.sm,
    height: 70,
  },
  tabBarLabel: {
    fontFamily: fonts.families.pixel,
    fontSize: 8,
    marginTop: 4,
  },
});
