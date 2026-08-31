import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Group } from '../types';
import { colors } from '../constants/theme';
import { useI18n } from '../context/I18nContext';
import { ContactAdminButton } from '../components/ContactAdminButton';

export function GroupLockedScreen({ route }: { route: { params: { group: Group } } }) {
  const { group } = route.params;
  const { t } = useI18n();

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.lock}>🔒</Text>
      <Text style={styles.title}>{t('lockedTitle')}</Text>
      <Text style={styles.name}>🇮🇳 {group.name}</Text>
      <Text style={styles.fee}>
        {t('membershipFee')}: ₹{group.membershipFee || 300}
      </Text>
      <View style={styles.card}>
        <Text style={styles.p}>{group.description}</Text>
        <Text style={styles.li}>• Job Alerts</Text>
        <Text style={styles.li}>• Owner/Contractor Details</Text>
        <Text style={styles.li}>• Recruitment Updates</Text>
        <Text style={styles.li}>• Important Employment Information</Text>
      </View>
      <Text style={styles.hint}>{t('noPaidMembership')}</Text>
      <ContactAdminButton label={t('contactAdmin')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 24, backgroundColor: colors.bg, flexGrow: 1 },
  lock: { fontSize: 48, textAlign: 'center' },
  title: { textAlign: 'center', fontSize: 20, fontWeight: '800', color: colors.text, marginTop: 8 },
  name: { textAlign: 'center', marginTop: 8, fontWeight: '700', color: colors.primary },
  fee: { textAlign: 'center', marginTop: 8, fontSize: 18, fontWeight: '800' },
  card: { backgroundColor: colors.card, borderRadius: 16, padding: 16, marginVertical: 16 },
  p: { color: colors.muted, marginBottom: 8 },
  li: { marginTop: 4, color: colors.text },
  hint: { textAlign: 'center', color: colors.muted, marginBottom: 16 },
});
