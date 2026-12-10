
import { View, StyleSheet, Text, Image } from 'react-native';
import { useTheme } from '../../components/theme-context';
import React, { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';



const dark = "#000"
const light = "#fff"

const Profile = () => {
   const { theme } = useTheme();
   const isDark = theme === 'dark';
return (
    <View style={[styles.container, isDark ? styles.containerDark : styles.container]}>
      <View style={[styles.profileView, isDark ? styles.darkGlow : styles.glow]}>
      <Image source={isDark ? require('../../assets/images/darkprofilepic.png') : require('../../assets/images/profilepic.png')} style={styles.profileImage}/> {/* placing image in a view so it's autpmatically centered */}
      <Image source={require('../../assets/images/editIcon.png')} style={styles.editIcon}/>
      </View>
      <Text style={[styles.text, isDark ? styles.textDark : styles.text]}>User</Text>
      <Text style={[styles.text, isDark ? styles.textDark : styles.text]}>user123@gmail.com</Text>
    </View>
  );
};

export {Profile};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical:5,
    backgroundColor: '#fff',
  },
  containerDark: {
    backgroundColor: '#091217',
  },
  text:{
    color:"#000",
    fontSize:20,
    textAlign:"center",

  },
  textDark:{
    color:"#fff",
    fontSize:20,
    textAlign:"center",
    fontFamily:"Manrope_400Bold",
  },
  profileView: {
    height:120,
    width:120, 
    borderRadius: 100,
    borderWidth:1,
    alignSelf:"center",
    marginTop:10,
    marginBottom:50,
  },
  glow: {
  alignSelf: 'center',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#fff',
  padding: 20, // centers text in middle of circle 
  marginBottom:20,
  boxShadow: '0px 5px 2px 2px rgba(11, 15, 19, 0.8)', // offset-x | offset-y | blur-radius | spread-radius | color
},
darkGlow: {
  alignSelf: 'center',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#091217',
  padding: 20, // centers text in middle of circle 
  marginBottom:20,
  boxShadow: '0px 5px 2px 2px rgba(255, 255, 255, 0.8)', // offset-x | offset-y | blur-radius | spread-radius | color
},
  profileImage: {
    height:120,
    width:120, 
    borderRadius: 100,
    alignSelf:"center",
  },
  editIcon:{
    height:30,
    width:30,
    position:'absolute',
    bottom:0,
    right:0,

  },
});