import React, { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, FlatList } from 'react-native';
import { useTheme } from '../components/ThemeContext';

const API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY;

function WeatherScreen() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { theme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const city = 'Syracuse';
        const currentUrl =
          'https://api.' +
          'openweathermap.org/data/2.5/weather?q=' +
          city +
          '&units=imperial&appid=' +
          API_KEY;
        const forecastUrl =
          'https://api.' +
          'openweathermap.org/data/2.5/forecast?q=' +
          city +
          '&units=imperial&appid=' +
          API_KEY;

        const [currentRes, forecastRes] = await Promise.all([
          fetch(currentUrl),
          fetch(forecastUrl),
        ]);

        const currentData = await currentRes.json();
        const forecastData = await forecastRes.json();

        if (!currentRes.ok) {
          throw new Error(currentData.message || 'Failed to fetch current weather');
        }
        if (!forecastRes.ok) {
          throw new Error(forecastData.message || 'Failed to fetch forecast');
        }

        setWeather(currentData);

        const daily = forecastData.list.filter((item) =>
          item.dt_txt.includes('12:00:00')
        );
        setForecast(daily);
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

  const formatDay = (unixTimestamp) =>
    new Date(unixTimestamp * 1000).toLocaleDateString('en-US', {
      weekday: 'short',
    });

  return (
    <View style={styles.container}>
      <View style={styles.currentHeader}>
        <Text style={isDark ? styles.cityDark : styles.city}>{weather.name}</Text>
        <Text style={isDark ? styles.tempDark : styles.temp}>
          {Math.round(weather.main.temp)}°F
        </Text>
        <Text style={styles.condition}>{weather.weather[0].description}</Text>
      </View>

      <FlatList
        data={forecast}
        keyExtractor={(item) => item.dt.toString()}
        style={styles.list}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={isDark ? styles.rowTextDark : styles.rowText}>
              {formatDay(item.dt)}
            </Text>
            <Text style={styles.rowCondition}>{item.weather[0].description}</Text>
            <Text style={isDark ? styles.rowTextDark : styles.rowText}>
              {Math.round(item.main.temp)}°F
            </Text>
          </View>
        )}
      />
    </View>
  );
}

export { WeatherScreen };

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  container: { flex: 1, padding: 20, paddingTop: 60 },
  currentHeader: { alignItems: 'center', marginBottom: 30 },
  city: { fontSize: 28, fontWeight: 'bold' },
  cityDark: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  temp: { fontSize: 48, fontWeight: '600', marginVertical: 10 },
  tempDark: { fontSize: 48, fontWeight: '600', marginVertical: 10, color: '#fff' },
  condition: { fontSize: 18, textTransform: 'capitalize', color: '#555' },
  list: { width: '100%' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  rowText: { fontSize: 18, fontWeight: '500' },
  rowTextDark: { fontSize: 18, fontWeight: '500', color: '#fff' },
  rowCondition: { fontSize: 16, textTransform: 'capitalize', color: '#777' },
});
