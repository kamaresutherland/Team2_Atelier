import React, { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { useTheme } from '../components/ThemeContext';

const API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY;


function WeatherScreen() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { theme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const city = 'Syracuse';
        const url = 'https://api.' + 'openweathermap.org/data/2.5/weather?q=' + city + '&units=imperial&appid=' + API_KEY;

        console.log('KEY:', API_KEY);
        
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch weather');
        }

        setWeather(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  if (loading) return <ActivityIndicator size="large" style={styles.center} />;
  if (error) return <Text style={styles.center}>Error: {error}</Text>;

  return (
    <View style={styles.container}>
      <Text style={isDark ? styles.cityDark : styles.city}>{weather.name}</Text>
      <Text style={isDark ? styles.tempDark : styles.temp}>{Math.round(weather.main.temp)}°F</Text>
      <Text style={styles.condition}>{weather.weather[0].description}</Text>
    </View>
  );
}

export { WeatherScreen };

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  city: { fontSize: 28, fontWeight: 'bold' },
  cityDark: { fontSize: 28, fontWeight: 'bold', color:"#fff" },
  temp: { fontSize: 48, fontWeight: '600', marginVertical: 10 },
  tempDark: { fontSize: 48, fontWeight: '600', marginVertical: 10,color:"#fff" },
  condition: { fontSize: 18, textTransform: 'capitalize', color: '#555' },
});
