import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../../components/theme-context';
import { API_URL } from '../../config';
import ClosetCameraScreen from '../../screens/closet-camera-screen';

// Expects navigation to have already picked an image and passed its URL
// (e.g. from Gavin's ClosetCameraScreen) via route.params.imageUrl.
export default function AddItemScreen({ route, navigation }) {
  const { imageUrl: routeImageUrl } = route.params || {};
  const [imageUrl, setImageUrl] = useState(routeImageUrl);
  const [itemName, setItemName] = useState('');
  const [category, setCategory] = useState('');
  const [color, setColor] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const handleSave = async () => {
    if (!itemName) {
      Alert.alert('Missing info', 'Please give the item a name.');
      return;
    }
    if (!imageUrl) {
      Alert.alert('Missing photo', 'Please take or choose a photo first.');
      return;
    }

    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('authToken');

      const response = await fetch(`${API_URL}/items/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          itemName,
          category,
          color,
          description,
          imageUrl,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        Alert.alert('Could not save item', data.error || 'Something went wrong');
        return;
      }

      Alert.alert('Saved!', 'Item added to your closet.', [
        { text: 'OK', onPress: () => navigation.navigate('Closet') },
      ]);
    } catch (err) {
      Alert.alert('Network error', 'Could not reach the server. Is it running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={[styles.container, isDark ? styles.containerDark : styles.container]}>
     {/* <Text style={styles.title}>Add to Closet</Text>*/}

      {imageUrl ? ( // image box 
        <Image source={{ uri: imageUrl }} style={styles.preview} />
      ) : (
        <View style={[styles.placeholder, isDark ? styles.placeholderDark : styles.placeholder]}>
         <ClosetCameraScreen onPhotoPicked={setImageUrl} />
        </View>
      )}

      <TextInput // first text box
        style={[styles.input, isDark ? styles.inputDark : styles.input]}
        placeholder="Item name (e.g. Blue Denim Jacket)"
        placeholderTextColor = {isDark ? "#FFF" : "#000"}
        value={itemName}
        onChangeText={setItemName}
      />
      <TextInput // second text box
        style={[styles.input, isDark ? styles.inputDark : styles.input]}
        placeholder="Category (e.g. Jacket, Shirt, Shoes)"
        placeholderTextColor= {isDark ? "#FFF" : "#000"}
        value={category}
        onChangeText={setCategory}
      />
      <TextInput // third text box 
        style={[styles.input, isDark ? styles.inputDark : styles.input]}
        placeholder="Color" 
        placeholderTextColor={isDark ? "#FFF" : "#000"}
        value={color}
        onChangeText={setColor}
      />
      <TextInput // fourth text box 
        style={[styles.input,styles.textArea,isDark ? styles.inputDark : styles.input]}
        placeholder="Description (e.g. material, fit, occasion)"
        placeholderTextColor={isDark ? "#FFF" : "#000"}
        value={description}
        onChangeText={setDescription}
        multiline
      />

        {/* save to closet button */}
      <TouchableOpacity style={[styles.button, isDark ? styles.buttonDark : styles.button]} onPress={handleSave} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Save to Closet</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingVertical: 60, paddingHorizontal:20, },
  containerDark: {
    backgroundColor: '#091217',
  },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  preview: { width: '100%', height: 220, borderRadius: 10, marginBottom: 16 },
  placeholder: {
    width: '100%',
    height: 220,
    borderRadius: 10,
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  placeholderDark: {
    width: '100%',
    height: 220,
    borderRadius: 10,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  placeholderText: { color: '#000' },
  placeholderDarkText: { color: '#fff' },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 14,
    marginBottom: 12,
    fontSize: 16,
    color:"#000"
  },
  inputDark: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 14,
    marginBottom: 12,
    fontSize: 16,
    color:"#fff"
  },
  textArea: { height: 90, textAlignVertical: 'top' },
  button: {
    backgroundColor: '#4A3728',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 40,
  },
  buttonDark: {
    backgroundColor: '#000',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 40,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
