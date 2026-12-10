import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { StyleSheet } from 'react-native';
import { Home } from '../pages/home';
import { Wardrobe } from '../pages/wardrobe';
import { Stylist } from '../pages/stylist';
import { Settings } from '../pages/settings';
import { useTheme } from './theme-context';

import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

// Description: This file contains the navigation bar that is used once logged in.
// Here you can change the styling of the navigation bar, what pages appear on it, where they direct to, etc.

const ACTIVE_TINT_COLOR = '#2563EB';
const INACTIVE_TINT_COLOR = '#9CA3AF';

const Tab = createBottomTabNavigator();

/**
 * Bottom tab bar shown after login. Colors follow the shared theme.
 */
function MyTabs() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: isDark ? styles.themeDark : styles.themeLight,
        tabBarActiveTintColor: ACTIVE_TINT_COLOR,
        tabBarInactiveTintColor: INACTIVE_TINT_COLOR,
        tabBarItemStyle: {
          justifyContent: 'center',
          alignItems: 'center',
          height: 50, // matches the tab bar height so items center vertically
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontFamily: 'Manrope_400Regular',
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{ tabBarIcon: ({ color }) => <FontAwesome name="home" size={24} color={color} /> }}
      />
      <Tab.Screen
        name="Wardrobe"
        component={Wardrobe}
        options={{ tabBarIcon: ({ color }) => <MaterialCommunityIcons name="wardrobe" size={24} color={color} /> }}
      />
      <Tab.Screen
        name="Stylist"
        component={Stylist}
        options={{ tabBarIcon: ({ color }) => <FontAwesome name="paint-brush" size={24} color={color} /> }}
      />
      <Tab.Screen
        name="Settings"
        component={Settings}
        options={{ tabBarIcon: ({ color }) => <MaterialIcons name="app-settings-alt" size={24} color={color} /> }}
      />
    </Tab.Navigator>
  );
}

export { MyTabs };

const styles = StyleSheet.create({
  themeDark: { // navigation bar in dark mode
    backgroundColor: '#091217',
    width: 300,
    height: 50,
    borderRadius: 25, // half of the height gives a clean pill shape
    borderColor: '#000',
    borderWidth: 1,
    paddingHorizontal: 10,
    alignSelf: 'center', // centers the 300px tab bar horizontally on screen
    justifyContent: 'center',
  },
  themeLight: { // navigation bar in light mode
    backgroundColor: '#fff',
    width: 300,
    height: 50,
    borderRadius: 25,
    borderColor: '#fff',
    borderWidth: 1,
    paddingHorizontal: 10,
    alignSelf: 'center',
    justifyContent: 'center',
  },
});