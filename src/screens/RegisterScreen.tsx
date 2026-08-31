import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { HelperText, TextInput } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';
import { colors } from '../constants/theme';
import { friendlyError } from '../utils/helpers';

export function RegisterScreen({ navigation }: any) {
  const { register } = useAuth();
  const { t } = useI18n();
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const onSubmit = async () => {
    setError('');
    setBusy(true);
    try {
      await register({ fullName, mobile, email, password, confirmPassword });
    } catch (e) {
      setError(friendlyError(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.page} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>{t('register')}</Text>
        <TextInput label={t('fullName')} value={fullName} onChangeText={setFullName} mode="outlined" style={styles.input} />
        <TextInput label={t('mobile')} value={mobile} onChangeText={setMobile} keyboardType="phone-pad" mode="outlined" style={styles.input} />
        <TextInput label={t('email')} value={email} onChangeText={setEmail} autoCapitalize="none" mode="outlined" style={styles.input} />
        <TextInput label={t('password')} value={password} onChangeText={setPassword} secureTextEntry mode="outlined" style={styles.input} />
        <TextInput label={t('confirmPassword')} value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry mode="outlined" style={styles.input} />
        {error ? <HelperText type="error">{error}</HelperText> : null}
        <Pressable style={styles.btn} onPress={onSubmit} disabled={busy}>
          <Text style={styles.btnText}>{busy ? '...' : t('register')}</Text>
        </Pressable>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.link}>{t('login')}</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: 20, paddingTop: 48 },
  title: { fontSize: 24, fontWeight: '800', color: colors.primary, marginBottom: 16 },
  input: { marginBottom: 8, backgroundColor: '#fff' },
  btn: { backgroundColor: colors.primary, borderRadius: 12, padding: 14, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#fff', fontWeight: '700' },
  link: { textAlign: 'center', marginTop: 16, color: colors.primary, fontWeight: '700' },
});
