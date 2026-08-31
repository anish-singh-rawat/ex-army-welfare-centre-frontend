import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { AdminApi } from '../../api/endpoints';
import { Loading } from '../../components/Loading';
import { useI18n } from '../../context/I18nContext';
import { colors } from '../../constants/theme';

export function AdminDashboardScreen({ navigation }: any) {
  const { t } = useI18n();
  const query = useQuery({ queryKey: ['adminDashboard'], queryFn: AdminApi.dashboard });
  if (query.isLoading) return <Loading />;
  const stats = query.data;

  const Card = ({ label, value }: { label: string; value?: number }) => (
    <View style={styles.card}>
      <Text style={styles.n}>{value ?? 0}</Text>
      <Text style={styles.l}>{label}</Text>
    </View>
  );

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.h}>⚙️ {t('admin')}</Text>
      <View style={styles.grid}>
        <Card label={t('totalUsers')} value={stats?.totalUsers} />
        <Card label={t('freeGroups')} value={stats?.freeGroups} />
        <Card label={t('paidGroups')} value={stats?.paidGroups} />
        <Card label={t('activeMemberships')} value={stats?.activeMemberships} />
      </View>
      <Text style={styles.h}>Quick Actions</Text>
      {[
        { label: t('createGroup'), to: 'AdminGroupForm' },
        { label: `👥 ${t('users')}`, to: 'AdminUsers' },
        { label: `💬 ${t('messages')}`, to: 'MessagesTab' },
        { label: `💳 ${t('memberships')}`, to: 'AdminMemberships' },
        { label: `📁 ${t('groups')}`, to: 'AdminGroups' },
        { label: `⚙️ ${t('admins')}`, to: 'AdminAdmins' },
      ].map((item) => (
        <Pressable key={item.to} style={styles.action} onPress={() => navigation.navigate(item.to)}>
          <Text style={styles.actionT}>{item.label}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, backgroundColor: colors.bg },
  h: { fontWeight: '800', fontSize: 18, marginBottom: 12, color: colors.navy },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 20 },
  card: {
    width: '47%',
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
  },
  n: { fontSize: 26, fontWeight: '800', color: colors.primary },
  l: { color: colors.muted, marginTop: 4 },
  action: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  actionT: { fontWeight: '700', color: colors.text },
});
