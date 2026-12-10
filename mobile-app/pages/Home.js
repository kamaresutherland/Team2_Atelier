import React, { useCallback, useRef } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Image,Animated, View, Text, ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '../components/theme-context';
import {WeatherScreen} from '../components/weather';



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

// 2. Define Home cleanly
const Home = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      {/* Page title bar */}
      {/* Centered FadeInView */}
      <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.centerBox}>
        <FadeInView
          style={styles.fade}>
          <Text style={isDark ? styles.headingDark : styles.heading}>
            WELCOME
          </Text>
        </FadeInView>
      </View>
    <Image
      source={require('../assets/images/logo.png')}
      style={styles.image}
      contentFit="contain"
    />
      <Text style={isDark ? styles.textDark : styles.text}>Good Morning, User!</Text>
       
      
      <WeatherScreen/>
        
      </ScrollView>
    </View>
  );
};

export { Home };

// 3. Completed StyleSheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  containerDark: {
    backgroundColor: '#091217',
  },
  headingDark: {
    alignSelf:"center",
    fontSize: 38,
    fontWeight: 'bold',
    color: '#fff',
    fontFamily:'BBHBartle_400Regular',
    marginTop:60,
  },
   heading: {
    alignSelf:"center",
    fontSize:38 ,
    fontWeight: 'bold',
    color: '#000',
    fontFamily:'BBHBartle_400Regular',
    marginTop:60,
  },
   textDark: {
    color: '#fff',
    textAlign:'center',
    paddingBottom:40,
    fontWeight:"bold",
  },
  text:{
    color: '#000',
    textAlign:'center', 
    paddingBottom:0,
    fontWeight:"bold",
  },
  centerBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: 16,
  },
  fade: {
  width: '120%',
  paddingVertical: 24,
  justifyContent: 'center',
   // don't delete since it puts welcome towards the middle 
},
image:{
  width:300,
  height:300,
  alignSelf:"center",
  borderWidth:5,
  marginBottom:20,
}
});
