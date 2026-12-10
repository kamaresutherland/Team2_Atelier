/*
 * Closet app: login screen (React Native)
 *
 * Styled to match the sign-up screen: same colors, brand banner, card and inputs.
 * Uses only core React Native components, so there is nothing extra to install.
 */
import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
  useColorScheme,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../config';

const THEMES = {
  light: {
    bg: '#EDEFF3', panel: '#FFFFFF', ink: '#1B2030', muted: '#5B6275', line: '#C9CFDB',
    accent: '#2B4C7E', accentInk: '#FFFFFF', err: '#B3261E', ok: '#1E7A4C',
    brandBg: '#2B4C7E', brandInk: '#F2F5FB', seam: 'rgba(242,245,251,0.55)',
  },
  dark: {
    bg: '#12151C', panel: '#1A1F2A', ink: '#EEF0F5', muted: '#9AA3B5', line: '#344058',
    accent: '#8FB0E8', accentInk: '#0F1624', err: '#FF8A80', ok: '#6FD3A0',
    brandBg: '#22385C', brandInk: '#F2F5FB', seam: 'rgba(242,245,251,0.5)',
  },
};

function Field({ label, theme, error, children }) {
  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: theme.ink }]}>{label}</Text>
      {children}
      {error ? (
        <Text style={[styles.small, { color: theme.err }]} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

function PasswordInput({ theme, value, onChangeText, inputRef, onSubmitEditing, returnKeyType, label, hasError }) {
  const [shown, setShown] = useState(false);
  return (
    <View style={styles.inputRow}>
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmitEditing}
        returnKeyType={returnKeyType}
        secureTextEntry={!shown}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="current-password"
        textContentType="password"
        accessibilityLabel={label}
        style={[
          styles.input,
          styles.inputWithButton,
          { color: theme.ink, borderColor: hasError ? theme.err : theme.line },
        ]}
      />
      <Pressable
        onPress={() => setShown((s) => !s)}
        accessibilityRole="button"
        accessibilityLabel={shown ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
        hitSlop={8}
        style={styles.toggle}
      >
        <Text style={[styles.toggleText, { color: theme.accent }]}>{shown ? 'Hide' : 'Show'}</Text>
      </Pressable>
    </View>
  );
}

/**
 * Login screen. Sends the email and password to the backend, saves the
 * returned token, then opens the logged-in part of the app.
 * @param {Object} props
 * @param {Object} props.navigation - React Navigation object, passed in automatically.
 * @param {Object} props.route - Holds an optional email passed from the sign-up screen.
 */
export default function LoginScreen({ navigation, route }) {
  const theme = THEMES[useColorScheme() === 'dark' ? 'dark' : 'light'];

  const [email, setEmail] = useState(route?.params?.email ?? '');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  const emailRef = useRef(null);
  const passRef = useRef(null);

  /*console.log('LoginScreen opened, API_URL is', API_URL); // tells if you screen opens
  React.useEffect(() => {
  fetch(`${API_URL}/`)
    .then((r) => r.text())
    .then((t) => console.log('GET from app:', t))
    .catch((e) => console.log('GET from app failed:', e.message));
}, []);*/

/*
   const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Missing info', 'Please enter both email and password.');
      return;
    }

    navigation.replace('Blank');
  };
*/
  const handleLogin = async () => {
    if (loading) return;
    setFormError('');
    const next = {
      email: email.trim() ? '' : 'Enter your email.',
      password: password ? '' : 'Enter your password.',
    };
    setErrors(next);
    if (next.email) return emailRef.current?.focus();
    if (next.password) return passRef.current?.focus();

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await response.json();

      if (!response.ok) {
        setFormError(data.error || 'Something went wrong. Please try again.');
        return;
      }

      // Store the token for authenticated requests later (closet, outfits, etc.)
      await AsyncStorage.setItem('authToken', data.token);
      await AsyncStorage.setItem('user', JSON.stringify(data.user));

      navigation.replace('Blank');
    } catch (err) {
      setFormError('Could not reach the server. Is it running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: theme.bg }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle={theme.bg === THEMES.dark.bg ? 'light-content' : 'dark-content'} />
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        contentInsetAdjustmentBehavior="automatic"
      >

        <View style={[styles.card, { backgroundColor: theme.panel, borderColor: theme.line }]}>
          <Text style={[styles.title, { color: theme.ink }]} accessibilityRole="header">
            Welcome back
          </Text>
          <Text style={[styles.sub, { color: theme.muted }]}>
            Log in to see your digital closet.
          </Text>

          {formError ? (
            <View style={[styles.formError, { borderColor: theme.err }]} accessibilityLiveRegion="assertive">
              <Text style={{ color: theme.err, fontSize: 15 }}>{formError}</Text>
            </View>
          ) : null}

          <Field label="Email" theme={theme} error={errors.email}>
            <TextInput
              ref={emailRef}
              value={email}
              onChangeText={setEmail}
              onSubmitEditing={() => passRef.current?.focus()}
              returnKeyType="next"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              textContentType="emailAddress"
              keyboardType="email-address"
              accessibilityLabel="Email"
              style={[styles.input, { color: theme.ink, borderColor: errors.email ? theme.err : theme.line }]}
            />
          </Field>

          <Field label="Password" theme={theme} error={errors.password}>
            <PasswordInput
              theme={theme}
              label="Password"
              value={password}
              onChangeText={setPassword}
              inputRef={passRef}
              returnKeyType="done"
              onSubmitEditing={handleLogin}
              hasError={!!errors.password}
            />
          </Field>

          <Pressable
            onPress={handleLogin}
            disabled={loading}
            accessibilityRole="button"
            accessibilityState={{ disabled: loading, busy: loading }}
            style={[styles.button, { backgroundColor: theme.accent, opacity: loading ? 0.7 : 1 }]}
          >
            {loading ? (
              <ActivityIndicator color={theme.accentInk} />
            ) : (
              <Text style={[styles.buttonText, { color: theme.accentInk }]}>Log in</Text>
            )}
          </Pressable>

          <Pressable onPress={() => navigation.navigate('SignUp')} accessibilityRole="link" hitSlop={8}>
            <Text style={[styles.link, { color: theme.accent }]}>Don’t have an account? Sign up</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: {
    padding: 16,
    paddingTop: 16 + (Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0),
    gap: 16,
  },
  brand: { borderRadius: 20, padding: 10 },
  seam: { borderWidth: 2, borderStyle: 'dashed', borderRadius: 12, padding: 20, gap: 8 },
  brandTitle: { fontSize: 22, fontWeight: '700', lineHeight: 27 },
  brandBody: { fontSize: 15, lineHeight: 21, opacity: 0.92 },
  card: { borderWidth: 1, borderRadius: 20, padding: 22 },
  title: { fontSize: 28, fontWeight: '700', lineHeight: 33, marginBottom: 4 },
  sub: { fontSize: 15, lineHeight: 21, marginBottom: 22 },
  field: { marginBottom: 16 },
  label: { fontSize: 15, fontWeight: '600', marginBottom: 6 },
  inputRow: { justifyContent: 'center' },
  input: {
    borderWidth: 1.5,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 48,
    fontSize: 16,
  },
  inputWithButton: { paddingRight: 72 },
  toggle: { position: 'absolute', right: 8, paddingHorizontal: 8, paddingVertical: 8 },
  toggleText: { fontSize: 14, fontWeight: '600' },
  small: { fontSize: 14, lineHeight: 20, marginTop: 6 },
  button: {
    minHeight: 50,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    marginTop: 4,
  },
  buttonText: { fontSize: 16, fontWeight: '700' },
  link: { fontSize: 15, fontWeight: '600', textAlign: 'center', marginTop: 20 },
  formError: { borderWidth: 1.5, borderRadius: 10, padding: 12, marginBottom: 14 },
});