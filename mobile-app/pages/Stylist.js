import React, { useCallback, useRef } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Image, Animated, View, Text, ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '../components/theme-context';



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
const Stylist = () => {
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
            Stylist
          </Text>
        </FadeInView>
      </View>
      <Image
      source={require('../assets/gifs/construction.gif')}
      style={styles.gifs}
      contentFit="contain"
    />
    <Text style={[isDark ? styles.textDark : styles.text]}>still in the works lol :0</Text>
      
        {/* Scrollable content goes here */}
      </ScrollView>
    </View>
  );
};

export { Stylist };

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
    fontSize: 45,
    fontWeight: 'bold',
    color: '#fff',
    fontFamily:'BBHBartle_400Regular',

  },
   heading: {
    alignSelf:"center",
    fontSize:30 ,
    fontWeight: 'bold',
    color: '#000',
    fontFamily:'BBHBartle_400Regular',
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
    textAlign:'center',

  },
  text:{
    color: '#000',
    textAlign:'center',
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
  width: '100%',
  paddingVertical: 24,
  justifyContent: 'center',
  marginTop:40,
},
gifs: {
  width: 400, 
  height: 400,
  alignSelf:"center",
  marginTop:30,
},
});
