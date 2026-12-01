import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

/**
 * About section of the landing page. Only displays content;
 * LandingScreen handles scrolling to it.
 */
function About() {
  return (
    <View style={styles.container}>
      <Text style={[styles.section, styles.glow]}>About</Text>
      <Text style={styles.text}>
        Welcome to Atelier, your go to place for making getting dressed easier!
        We built Atelier with a simple mission, to make your wardrobe accessible to everyone, no matter where they are. Whether you put time and care into every outfit or simply wear what's available, we believe everyone should be able to feel confident in what they wear, without the clutter and stress that often comes with it.
        The name Atelier is French for workshop, and we chose it on purpose.
      </Text>
      <Text style={styles.text}>
        To us, fashion is essentially a workshop where people design how they want to be expressed. Every outfit is a chance to build, adjust and try something new, and we wanted a name that treats your wardrobe as a creative space that belongs to you.
        Atelier began with a group of high school students who wanted getting dressed to feel easier and more fun. What started as a school project, built with more curiosity than experience, has grown into a real application. Along the way we learned how to work as a team, how to turn an idea into something people can actually use, and how to keep improving it one step at a time.
      </Text>
      <Text style={styles.text}>
        As Atelier keeps growing, every update brings us closer to an experience that feels natural and personal. Where we started has shaped who we are, and our mission stays the same, no matter what.
      </Text>
      <Text style={styles.signature}>- The Atelier Team</Text>
    </View>
  );
}

export { About };

// styles: keep your existing StyleSheet exactly as it is


const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: '100%',
    paddingVertical: 50,
    paddingHorizontal: 16,
    gap: 24,
    paddingBottom:200,
  },
  text: {
    color:"#000",
    textAlign:"center",
    fontFamily:"Splash_400Regular",
  },
   section: {
    fontSize:50,
    textAlign:"center",
    //paddingBottom:10,
    fontFamily: 'BBHBogle_400Regular',
    color: '#000',
    paddingBottom:10,
  },

  glow: {
  alignSelf: 'center',
  justifyContent: 'center',
  alignItems: 'center',
  width: 200,
  height: 100,
  borderRadius: 50, // what gives it the circle feeling 
  backgroundColor: '#fff',
  padding: 20, // centers text in middle of circle 
  marginBottom:20,
  


  boxShadow: '0px 5px 2px 2px rgba(11, 15, 19, 0.8)', // offset-x | offset-y | blur-radius | spread-radius | color
},
signature: {
  color:"#000",
  textAlign:"center",
  fontFamily:"Splash_400Regular",
  fontSize:30,
  marginTop:20,
}

  });