import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';
import { GroupsApi } from '../api/endpoints';
import { colors } from '../constants/theme';
import { ContactAdminButton } from '../components/ContactAdminButton';
import { Loading } from '../components/Loading';

export function HomeScreen({ navigation }: any) {
  const { user } = useAuth();
  const { t } = useI18n();
  const groupsQuery = useQuery({ queryKey: ['groups'], queryFn: () => GroupsApi.list() });

  if (groupsQuery.isLoading) return <Loading />;

  const groups = groupsQuery.data || [];
  const free = groups.filter((g) => g.type === 'FREE').length;
  const paid = groups.filter((g) => g.type === 'PAID').length;

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Text style={styles.kicker}>🇮🇳 {t('appName')}</Text>
      <Text style={styles.hello}>
        {t('welcome')}, {user?.fullName}
      </Text>
      <Text style={styles.tag}>सैनिक ही शान है तभी देश का सम्मान है।</Text>

      <View style={styles.row}>
        <Pressable style={styles.stat} onPress={() => navigation.navigate('GroupsTab')}>
          <Text style={styles.statN}>{free}</Text>
          <Text style={styles.statL}>{t('freeGroups')}</Text>
        </Pressable>
        <Pressable style={styles.stat} onPress={() => navigation.navigate('GroupsTab')}>
          <Text style={styles.statN}>{paid}</Text>
          <Text style={styles.statL}>{t('paidGroups')}</Text>
        </Pressable>
      </View>

      <ContactAdminButton />
      {user?.role === 'ADMIN' ? (
        <Pressable style={styles.admin} onPress={() => navigation.navigate('Admin')}>
          <Text style={styles.adminText}>⚙️ {t('admin')}</Text>
        </Pressable>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16 },
  kicker: { color: colors.primary, fontWeight: '800', fontSize: 16 },
  hello: { fontSize: 22, fontWeight: '800', color: colors.text, marginTop: 8 },
  tag: { color: colors.muted, marginTop: 6, marginBottom: 18 },
  row: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  stat: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
  },
  statN: { fontSize: 28, fontWeight: '800', color: colors.primary },
  statL: { color: colors.muted, marginTop: 4 },
  admin: {
    marginTop: 12,
    backgroundColor: colors.navy,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  adminText: { color: '#fff', fontWeight: '700' },
});
