import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { TextInput } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';
import { UsersApi } from '../api/endpoints';
import { colors } from '../constants/theme';
import { friendlyError, idOf } from '../utils/helpers';

export function EditProfileScreen({ navigation }: any) {
  const { user, setUser } = useAuth();
  const { t } = useI18n();
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [busy, setBusy] = useState(false);

  if (!user) return null;

  return (
    <View style={styles.page}>
      <TextInput label={t('fullName')} value={fullName} onChangeText={setFullName} mode="outlined" style={styles.input} />
      <TextInput label={t('email')} value={email} onChangeText={setEmail} mode="outlined" style={styles.input} />
      <TextInput label={t('mobile')} value={user.mobile} mode="outlined" disabled style={styles.input} />
      <Pressable
        style={styles.btn}
        disabled={busy}
        onPress={async () => {
          setBusy(true);
          try {
            const updated = await UsersApi.update(idOf(user), { fullName, email });
            setUser(updated);
            navigation.goBack();
          } catch (e) {
            Alert.alert(t('somethingWrong'), friendlyError(e));
          } finally {
            setBusy(false);
          }
        }}
      >
        <Text style={styles.btnText}>{t('save')}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg, padding: 16 },
  input: { marginBottom: 8, backgroundColor: '#fff' },
  btn: { backgroundColor: colors.primary, borderRadius: 12, padding: 14, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#fff', fontWeight: '700' },
});
