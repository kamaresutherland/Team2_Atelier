import React from 'react';
import { View, Text, ScrollView, StyleSheet,} from 'react-native';
import { useTheme } from '../../components/theme-context';
import { ThemeToggle } from '../../components/theme-toggle';

/**
 * Settings page. The only page where the theme can be changed.
 */
const Preferences = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      {/* Page title bar */}

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
       <Text style={[styles.heading, isDark && styles.headingDark]}>Toggle </Text>
       <ThemeToggle/> 
       </View>
      </ScrollView>
    </View>
  );
};

export {Preferences};

const styles = StyleSheet.create({
  container: { // overaching container 
    flex: 1,
    backgroundColor: '#fff',
    width:'100%',
    alignItems:'center',
    justifyContent:'center',
  },
  containerDark: {
    backgroundColor: '#091217',
  },
  titleBar: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 40,
  },
  titleBarLight: { backgroundColor: 'rgba(255,255,255,0.85)' },
  titleBarDark: { backgroundColor: '#091217' },
  content: {
    padding: 16,
  },
  heading: {
    color: '#000',
   // textAlign: 'center',
    fontSize: 45,
    fontFamily: 'Manrope_700Bold',
  },
  headingDark: {
    color: '#fff',
    fontSize: 45,
    fontFamily: 'Manrope_700Bold',
  },
  text: {
    color: '#000',
    fontSize: 30,
    textAlign: 'center',
    fontFamily: 'Manrope_700Bold',
  },
  textDark: {
    color: '#fff',
  },
   headerRow: {
    flexDirection: 'row',
    gap:0,
    marginTop:40,
  },
});