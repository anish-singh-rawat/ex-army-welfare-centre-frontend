import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { TextInput, HelperText } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';
import { colors } from '../constants/theme';
import { friendlyError } from '../utils/helpers';

export function LoginScreen({ navigation }: any) {
  const { login } = useAuth();
  const { t } = useI18n();
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const onSubmit = async () => {
    setError('');
    setBusy(true);
    try {
      await login(mobile, password);
    } catch (e) {
      setError(friendlyError(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.page} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Text style={styles.flag}>🇮🇳</Text>
      <Text style={styles.title}>{t('appName')}</Text>
      <Text style={styles.sub}>EAWC · सैनिक कल्याण</Text>
      <View style={styles.card}>
        <TextInput
          label={t('mobile')}
          value={mobile}
          onChangeText={setMobile}
          keyboardType="phone-pad"
          mode="outlined"
          style={styles.input}
        />
        <TextInput
          label={t('password')}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          mode="outlined"
          style={styles.input}
        />
        {error ? <HelperText type="error">{error}</HelperText> : null}
        <Pressable style={styles.btn} onPress={onSubmit} disabled={busy}>
          <Text style={styles.btnText}>{busy ? '...' : t('login')}</Text>
        </Pressable>
        <Pressable onPress={() => navigation.navigate('Register')}>
          <Text style={styles.link}>{t('register')}</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg, justifyContent: 'center', padding: 20 },
  flag: { fontSize: 36, textAlign: 'center' },
  title: { fontSize: 22, fontWeight: '800', textAlign: 'center', color: colors.primary, marginTop: 8 },
  sub: { textAlign: 'center', color: colors.muted, marginBottom: 20 },
  card: { backgroundColor: colors.card, borderRadius: 16, padding: 16 },
  input: { marginBottom: 8, backgroundColor: '#fff' },
  btn: { backgroundColor: colors.primary, borderRadius: 12, padding: 14, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#fff', fontWeight: '700' },
  link: { textAlign: 'center', marginTop: 16, color: colors.primary, fontWeight: '700' },
});
