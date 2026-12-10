import React, { useCallback, useRef } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Image,Animated,View, Text, ScrollView, StyleSheet,TouchableOpacity } from 'react-native';
import { useTheme } from '../components/theme-context';
//import { NavBar } from '../components/Navbar';

import { useNavigation } from '@react-navigation/native'; 

const FadeInView = ({ style, children }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Runs every time the screen comes into focus, not just the first time
  useFocusEffect(
    useCallback(() => {
      fadeAnim.setValue(0); // start invisible again
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      }).start();
    }, [fadeAnim])
  );

  return (
    <Animated.View style={[style, { opacity: fadeAnim }]}>
      {children}
    </Animated.View>
  );
};


/**
 * Home page. Reads the shared theme; the theme can only be changed in Settings.
 */
const Wardrobe = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const navigation = useNavigation();

  
  const goTo = (screen) => {
    navigation.navigate(screen);
  };

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      {/* Page title bar */}
     
      {/*<NavBar theme={theme} />*/}

      <ScrollView contentContainerStyle={styles.content}>
         <View style={styles.centerBox}>
                <FadeInView
                  style={styles.fade}>
                  <Text style={isDark ? styles.headingDark : styles.heading}>
                    Wardrobe
                  </Text>
                </FadeInView>
              </View>
                <Image
      source={require('../assets/images/WardrobeIcon.png')}
      style={styles.icon}
      contentFit="contain"
    />
               <Text style={[styles.textLight, isDark ? styles.biotextDark : styles.biotextLight]}>Welcome to your personal wardrobe! Here you can access all your clothes, mark them as dirty, worn, or washed, and even add new ones!</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Closet')} style={isDark ? styles.glowDark : styles.glow}>
                  <Text style={[styles.textLight, isDark ? styles.textDark : styles.textLight]}>Access you clothes here!</Text>
                
                </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('AddItem')} style={isDark ? styles.glowDark : styles.glow}>
                  <Text style={[styles.textLight, isDark ? styles.textDark : styles.textLight]}>Add clothes here!</Text>
                </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export {Wardrobe};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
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
    textAlign: 'center',
    fontSize: 30,
    fontFamily: 'BBHBartle_400Regular',

  },
  headingDark: {
    alignSelf:"center",
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff',
    fontFamily:'BBHBartle_400Regular',
  },
  textDark: {
    color: '#fff',
    fontSize: 15,
    textAlign: 'center',
    fontFamily: 'Manrope_700Bold',
  },
  textLight: {
    color: '#000',
    fontSize: 15,
    textAlign: 'center',
    fontFamily: 'Manrope_700Bold',
  },
  biotextDark: {
    color: '#fff',
    fontSize: 13,
    textAlign: 'center',
    fontFamily: 'Manrope_700Bold',
    marginBottom:40,
  },
  biotextLight: {
    color: '#000',
    fontSize: 13,
    textAlign: 'center',
    fontFamily: 'Manrope_700Bold',
    marginBottom:40,
  },
  glow: {
  alignSelf: 'center',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#fff',
  padding: 20, // centers text in middle of circle 
  marginBottom:30,
  boxShadow: '0px 2px 2px 2px rgba(11, 15, 19, 0.8)', // offset-x | offset-y | blur-radius | spread-radius | color
},
glowDark: {
  alignSelf: 'center',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#091217',
  padding: 20, // centers text in middle of circle 
  marginBottom:30,
  boxShadow: '0px 2px 2px 2px rgba(255, 255, 255, 0.8)', // offset-x | offset-y | blur-radius | spread-radius | color
},
  fade: {
  width: '100%',
  paddingVertical: 24,
  justifyContent: 'center',
  marginTop:40
},
  centerBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
    icon: {
    borderRadius:5,
    width:100,
    height:100,
    alignSelf:'center',
    marginBottom:20,
  },
});