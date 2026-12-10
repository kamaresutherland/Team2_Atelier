import React, { useCallback, useRef } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Image,Animated,View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../components/theme-context';
import { ThemeToggle } from '../components/theme-toggle';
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
 * Settings page. The only page where the theme can be changed.
 */
const Settings = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  
  const navigation = useNavigation();
  
    
  const goTo = (screen) => {
      navigation.navigate(screen);

  };

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      {/* Page title bar */}
     

      <ScrollView contentContainerStyle={styles.content}>
       {/* <ThemeToggle /> */}
        <View style={styles.centerBox}>
               <FadeInView
                 style={styles.fade}>
                 <Text style={isDark ? styles.headingDark : styles.heading}>
                   Settings
                 </Text>
               </FadeInView>
             </View>
               <Image
      source={require('../assets/images/SettingsIcon.png')}
      style={styles.icon}
      contentFit="contain"
    />
       <View style= {[isDark ? styles.glowDark : styles.glow]}>
        <TouchableOpacity onPress={() => navigation.navigate('Preferences')}>
          <Text style={[styles.text, isDark ? styles.textDark : styles.text]}>Preferences</Text>
        </TouchableOpacity>
        </View>
        <View style= {[isDark ? styles.glowDark : styles.glow]}>
         <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <Text style={[styles.text, isDark ? styles.textDark : styles.text]}>Profile</Text>
        </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export {Settings};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  containerDark: {
    backgroundColor: '#091217',
  },
  content: {
    padding: 16,
    alignItems: 'center',
  },
  heading: {
    color: '#000',
    textAlign: 'center',
    fontSize: 30,
    fontFamily: 'BBHBartle_400Regular',
  },
  headingDark: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 30,
    fontFamily: 'BBHBartle_400Regular',
  },
  text: {
    color: '#000',
    fontSize: 15,
    textAlign: 'center',
    fontFamily: 'Manrope_700Bold',
  },
  textDark: {
    color: '#fff',
    fontSize: 15,
    textAlign: 'center',
    fontFamily: 'Manrope_700Bold',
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
  marginTop:40,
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