import React from 'react';
import { Image,View, Text, StyleSheet } from 'react-native';

function Features({ setSectionPositions }) {
  /* const items = [
    'Adding items with photos',
    'Filtering the closet by category',
    'Tracking wear status with wash reminders',
    'Editing and deleting items',
  ];*/

  return (
    <View
      style={styles.container}
      onLayout={(event) => {
        const y = event.nativeEvent.layout.y;
        setSectionPositions((prev) => ({ ...prev, features: y }));
      }}
    >
      <View style={styles.glow}>
        <Text style={styles.section}>Features</Text>
      </View>

      {/* <View style={styles.listWrapper}>
        {items.map((item, index) => (
          <View key={index} style={styles.listItem}>
            <Text style={styles.bullet}>{'\u2022'}</Text>
            <Text style={styles.itemText}>{item}</Text>
          </View> 
        ))
      </View> */}

      <View style={[styles.card, styles.cardGlow]}>
         <Image
      source={require('../assets/images/AddIcon.jpg')}
      style={styles.icon}
      contentFit="contain"
    />
        <Text style={styles.text}>Snap & Add Items</Text>
      </View>

        <View style={[styles.card2, styles.cardGlow]}>
           <Image
      source={require('../assets/images/FilterIcon.jpg')}
      style={styles.icon}
      contentFit="contain"
    />
        <Text style={styles.text}>Closet Search & Filter </Text>
      </View>



 <View style={[styles.card1, styles.cardGlow]}>
           <Image
      source={require('../assets/images/TrackingIcon.jpg')}
      style={styles.icon}
      contentFit="contain"
    />
        <Text style={styles.text}> Wear & Wash Tracking</Text>
      </View>
 

  <View style={[styles.card2, styles.cardGlow]}>
           <Image
      source={require('../assets/images/EditingIcon.jpg')}
      style={styles.icon}
      contentFit="contain"
    />
        <Text style={styles.text}>Item Management</Text>
      </View>


    </View>


  );
}

export { Features };

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: '100%',
    paddingVertical: 50,
    paddingHorizontal: 16,
    gap: 24,
    paddingBottom: 500,
  },
  listWrapper: {
    width: '100%',
    maxWidth: 400, // Keeps the bullet list neatly aligned in the center
  },
 /*  itemText: {
    flex: 1,
    fontSize: 20,
    lineHeight: 28, // Matched closer to bullet lineHeight for clean alignment
    color: '#333',
    textAlign:'center',
  },
  bullet: {
    fontSize: 28,
    lineHeight: 28,
    marginLeft: 20,
    color: '#333',
    alignSelf:'center',
  }, 
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  }, */
  section: {
    fontSize: 45,
    textAlign: 'center',
    fontFamily: 'BBHBogle_400Regular',
    color: '#000',
  },
  glow: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    width: 220, // Slightly wider so "Features" at fontSize 45 doesn't clip
    height: 100,
    borderRadius: 50,
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 20,
    boxShadow: '0px 5px 2px 2px rgba(11, 15, 19, 0.8)',
  },
  cardGlow: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 0,
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 20,
    boxShadow: '0px 0px 0px 0px rgba(11, 15, 19, 0.8)', // offset-x | offset-y | blur-radius | spread-radius | color
  },
  signature: {
    color: '#000',
    textAlign: 'center',
    fontFamily: 'Splash_400Regular',
    fontSize: 30,
    marginTop: 20,
  },
  cardDeck: {
    //flexDirection: 'row',
    //gap: 12,     
  },
  card: {
    flex:1,
    width:200,
    height:150,
  },
   card2: {
    flex:1,
    width:200,
    height:150,
    //marginTop:17,
   
  },
  text: {
    fontSize:15,
    color:"#000",
    textAlign:"center",
    fontWeight:'bold',
  },
  icon: {
    borderRadius:5,
    width:100,
    height:100,
  }
});
