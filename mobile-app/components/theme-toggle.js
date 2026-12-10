import React from 'react';
import { TouchableOpacity, Image, StyleSheet, ScrollView, Text} from 'react-native';
import { useTheme } from './theme-context';

const SUN_ICON = require('../assets/images/sun_icon.png');
const MOON_ICON = require('../assets/images/moon_icon.png');

/**
 * Button that switches the whole app between light and dark mode.
 * Only rendered on the Settings page.
 */
 function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <ScrollView contentContainerStyle={[styles.container, isDark ? styles.containerDark : styles.container]}>
      
    <TouchableOpacity
      onPress={() => setTheme(isDark ? 'light' : 'dark')}
      style={[isDark ? styles.buttonDark : styles.button]}
      accessibilityLabel={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <Image source={isDark ? SUN_ICON : MOON_ICON} style={styles.icon} resizeMode="contain" />
    </TouchableOpacity>
      </ScrollView>
  );
}

export {ThemeToggle};

const styles = StyleSheet.create({
  button: {
    width: 60,
    height: 40,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#000',
    justifyContent: 'center', // vertical
    //flexDirection: 'row',
    alignItems: 'center', // horizontal 
    marginTop:15,
  },
  buttonDark: {
    width: 60,
    height: 40,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#fff',
    justifyContent: 'center', // vertical
    //flexDirection: 'row',
    alignItems: 'center', // horizontal 
    marginTop:15,
  },
  icon: {
    width: 30,
    height: 30,
    alignItems: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    gap:12,
    //justifyContent: 'flex-end',
  },
  containerDark: {
    flex:1,
    backgroundColor: '#091217',
    gap:2,
  },
  textDark: {
    color: '#fff',
    flexDirection: 'row'
  },
  textLight: {
    color: '#000',
    flexDirection: 'row'
  },
});