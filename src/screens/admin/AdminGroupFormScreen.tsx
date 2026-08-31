import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { RadioButton, Switch, TextInput } from 'react-native-paper';
import { GroupsApi } from '../../api/endpoints';
import { useI18n } from '../../context/I18nContext';
import { colors } from '../../constants/theme';
import { friendlyError, idOf } from '../../utils/helpers';
import { Group } from '../../types';

export function AdminGroupFormScreen({ route, navigation }: any) {
  const existing: Group | undefined = route.params?.group;
  const { t } = useI18n();
  const [name, setName] = useState(existing?.name || '');
  const [description, setDescription] = useState(existing?.description || '');
  const [type, setType] = useState<'FREE' | 'PAID'>(existing?.type || 'FREE');
  const [fee, setFee] = useState(String(existing?.membershipFee || 300));
  const [isActive, setIsActive] = useState(existing?.isActive !== false);
  const [busy, setBusy] = useState(false);

  const save = async () => {
    setBusy(true);
    try {
      const body = {
        name,
        description,
        type,
        membershipFee: type === 'PAID' ? Number(fee) || 0 : 0,
        isActive,
      };
      if (existing) await GroupsApi.update(idOf(existing), body);
      else await GroupsApi.create(body);
      navigation.goBack();
    } catch (e) {
      Alert.alert(t('somethingWrong'), friendlyError(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <TextInput label={t('groupName')} value={name} onChangeText={setName} mode="outlined" style={styles.input} />
      <TextInput
        label={t('description')}
        value={description}
        onChangeText={setDescription}
        mode="outlined"
        multiline
        style={styles.input}
      />
      <Text style={styles.h}>{t('groupType')}</Text>
      <RadioButton.Group onValueChange={(v) => setType(v as 'FREE' | 'PAID')} value={type}>
        <View style={styles.radio}>
          <RadioButton value="FREE" />
          <Text>{t('freeGroup')}</Text>
        </View>
        <View style={styles.radio}>
          <RadioButton value="PAID" />
          <Text>{t('paidGroup')}</Text>
        </View>
      </RadioButton.Group>
      {type === 'PAID' ? (
        <TextInput
          label={`${t('membershipFee')} (₹)`}
          value={fee}
          onChangeText={setFee}
          keyboardType="numeric"
          mode="outlined"
          style={styles.input}
        />
      ) : null}
      <View style={styles.radio}>
        <Switch value={isActive} onValueChange={setIsActive} />
        <Text>Active</Text>
      </View>
      <Pressable style={styles.btn} onPress={save} disabled={busy}>
        <Text style={styles.btnText}>{t('save')}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, backgroundColor: colors.bg },
  input: { marginBottom: 10, backgroundColor: '#fff' },
  h: { fontWeight: '700', marginBottom: 6 },
  radio: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  btn: { backgroundColor: colors.primary, borderRadius: 12, padding: 14, alignItems: 'center', marginTop: 12 },
  btnText: { color: '#fff', fontWeight: '700' },
});
