/*
 * Closet app: sign-up screen (React Native)
 *
 * Uses only core React Native components, so there is nothing extra to install.
 *
 * Usage:
 *   Register it as a screen in the navigator (it receives `navigation` automatically):
 *   <Stack.Screen name="SignUp" component={SignUpScreen} />
 *
 *   Optionally pass an onSignUp function to call your API. Throw an Error with a
 *   readable message to show it on the form, e.g. throw new Error('An account with that email already exists.');
 *
 * After the account is created, the welcome card appears. Its button sends the user
 * to the "Login" screen, with the new email passed along so it can be prefilled.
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

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const passwordRules = (v) => [
  { key: 'len', label: 'At least 8 characters', met: v.length >= 8 },
  { key: 'letter', label: 'At least one letter', met: /[A-Za-z]/.test(v) },
  { key: 'num', label: 'At least one number', met: /\d/.test(v) },
];

/**
 * Sends the new account to the backend.
 * Throws an Error with a readable message if signup fails.
 * @param {{ email: string, password: string }} account - The details to register.
 * @returns {Promise<Object>} The backend's response data.
 */
const signUpWithBackend = async ({ email, password }) => {
 // console.log('Signing up at', `${API_URL}/auth/signup`);
  const response = await fetch(`${API_URL}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || data.message || 'We couldn’t create your account.');
  }
  return data;
};

function Field({ label, theme, error, hint, children }) {
  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: theme.ink }]}>{label}</Text>
      {children}
      {hint && !error ? <Text style={[styles.small, { color: theme.muted }]}>{hint}</Text> : null}
      {error ? (
        <Text style={[styles.small, { color: theme.err }]} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

function PasswordInput({ theme, value, onChangeText, inputRef, onSubmitEditing, returnKeyType, label, hasError, onBlur }) {
  const [shown, setShown] = useState(false);
  return (
    <View style={styles.inputRow}>
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={onChangeText}
        onBlur={onBlur}
        onSubmitEditing={onSubmitEditing}
        returnKeyType={returnKeyType}
        secureTextEntry={!shown}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="new-password"
        textContentType="newPassword"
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
 * Sign-up screen. Validates the form, creates the account through onSignUp,
 * then shows a welcome card whose button navigates to the Login screen.
 * @param {Object} props
 * @param {Object} props.navigation - React Navigation object, passed in automatically.
 * @param {Function} [props.onSignUp] - Async function that creates the account.
 */
export default function SignUpScreen({ navigation, onSignUp = signUpWithBackend }) {
  const theme = THEMES[useColorScheme() === 'dark' ? 'dark' : 'light'];

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);
  const [doneUser, setDoneUser] = useState(null);

  const passRef = useRef(null);
  const confirmRef = useRef(null);
  const emailRef = useRef(null);

  const checkEmail = (v = email) => {
    const t = v.trim();
    if (!t) return 'Enter your email.';
    if (!EMAIL_RE.test(t)) return 'Enter a valid email address.';
    return '';
  };
  const checkPassword = (v = password) => {
    if (!v) return 'Enter a password.';
    if (!passwordRules(v).every((r) => r.met)) return 'Your password doesn’t meet all the requirements yet.';
    return '';
  };
  const checkConfirm = (v = confirm, p = password) => {
    if (!v) return 'Re-enter your password.';
    if (v !== p) return 'Passwords don’t match.';
    return '';
  };
  const setError = (key, msg) => setErrors((e) => ({ ...e, [key]: msg }));

  const handleSubmit = async () => {
    if (loading) return;
    setFormError('');
    const next = { email: checkEmail(), password: checkPassword(), confirm: checkConfirm() };
    setErrors(next);
    if (next.email) return emailRef.current?.focus();
    if (next.password) return passRef.current?.focus();
    if (next.confirm) return confirmRef.current?.focus();

    setLoading(true);
    try {
      await onSignUp({ email: email.trim(), password });
      setDoneUser(email.trim());
    } catch (err) {
      setFormError(err?.message || 'We couldn’t create your account. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const rules = passwordRules(password);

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
        {/* Brand banner: the dashed border is a nod to a garment seam */}

        <View style={[styles.card, { backgroundColor: theme.panel, borderColor: theme.line }]}>
          {doneUser ? (
            <View>
              <Text style={[styles.title, { color: theme.ink }]} accessibilityRole="header">
                Welcome, {doneUser}
              </Text>
              <Text style={[styles.sub, { color: theme.muted }]}>
                Your account is ready. Log in to start building your digital closet.
              </Text>
              <Pressable
                onPress={() => navigation.replace('Login', { email: doneUser })}
                accessibilityRole="button"
                style={[styles.button, { backgroundColor: theme.accent }]}
              >
                <Text style={[styles.buttonText, { color: theme.accentInk }]}>Go to log in</Text>
              </Pressable>
            </View>
          ) : (
            <View>
              <Text style={[styles.title, { color: theme.ink }]} accessibilityRole="header">
                Create your account
              </Text>
              <Text style={[styles.sub, { color: theme.muted }]}>
                Enter your email and choose a password to start your digital closet.
              </Text>

              {formError ? (
                <View style={[styles.formError, { borderColor: theme.err }]} accessibilityLiveRegion="assertive">
                  <Text style={{ color: theme.err, fontSize: 15 }}>{formError}</Text>
                </View>
              ) : null}

              <Field
                label="Email"
                theme={theme}
                error={errors.email}
                hint="Use the email you will log in with."
              >
                <TextInput
                  ref={emailRef}
                  value={email}
                  onChangeText={setEmail}
                  onBlur={() => email && setError('email', checkEmail())}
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
                  onChangeText={(v) => {
                    setPassword(v);
                    if (confirm) setError('confirm', checkConfirm(confirm, v));
                  }}
                  inputRef={passRef}
                  returnKeyType="next"
                  onSubmitEditing={() => confirmRef.current?.focus()}
                  hasError={!!errors.password}
                />
                <View style={styles.rules}>
                  {rules.map((r) => (
                    <Text
                      key={r.key}
                      style={[styles.small, { color: r.met ? theme.ok : theme.muted }]}
                      accessibilityLabel={`${r.label}: ${r.met ? 'met' : 'not met'}`}
                    >
                      {r.met ? '✓ ' : '○ '}
                      {r.label}
                    </Text>
                  ))}
                </View>
              </Field>

              <Field label="Confirm password" theme={theme} error={errors.confirm}>
                <PasswordInput
                  theme={theme}
                  label="Confirm password"
                  value={confirm}
                  onChangeText={setConfirm}
                  onBlur={() => confirm && setError('confirm', checkConfirm())}
                  inputRef={confirmRef}
                  returnKeyType="done"
                  onSubmitEditing={handleSubmit}
                  hasError={!!errors.confirm}
                />
              </Field>

              <Pressable
                onPress={handleSubmit}
                disabled={loading}
                accessibilityRole="button"
                accessibilityState={{ disabled: loading, busy: loading }}
                style={[styles.button, { backgroundColor: theme.accent, opacity: loading ? 0.7 : 1 }]}
              >
                {loading ? (
                  <ActivityIndicator color={theme.accentInk} />
                ) : (
                  <Text style={[styles.buttonText, { color: theme.accentInk }]}>Create account</Text>
                )}
              </Pressable>
            </View>
          )}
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
  rules: { marginTop: 4 },
  button: {
    minHeight: 50,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    marginTop: 4,
  },
  buttonText: { fontSize: 16, fontWeight: '700' },
  formError: { borderWidth: 1.5, borderRadius: 10, padding: 12, marginBottom: 14 },
});
