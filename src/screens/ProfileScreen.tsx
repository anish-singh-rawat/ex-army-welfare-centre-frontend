import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { UsersApi } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';
import { colors } from '../constants/theme';
import { Avatar } from '../components/Avatar';
import { Loading } from '../components/Loading';
import { formatDate, idOf, confirmAction } from '../utils/helpers';
import { Group } from '../types';

export function ProfileScreen({ navigation }: any) {
  const { user, logout } = useAuth();
  const { t, lang, setLang } = useI18n();
  const id = user ? idOf(user) : '';
  const query = useQuery({
    queryKey: ['meProfile', id],
    queryFn: () => UsersApi.get(id),
    enabled: !!id,
  });

  if (!user) return null;
  if (query.isLoading) return <Loading />;
  const memberships = query.data?.memberships || [];

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Avatar name={user.fullName} size={72} />
        <Text style={styles.name}>{user.fullName}</Text>
        <Text style={styles.meta}>{user.mobile}</Text>
        {user.email ? <Text style={styles.meta}>{user.email}</Text> : null}
        <Text style={styles.meta}>
          {t('register')}: {formatDate(user.createdAt)}
        </Text>
      </View>
      <Text style={styles.h}>{t('memberships')}</Text>
      {memberships.length === 0 ? (
        <Text style={styles.empty}>{t('noPaidMembership')}</Text>
      ) : (
        memberships.map((m) => {
          const group = m.groupId as Group;
          return (
            <View key={idOf(m)} style={styles.card}>
              <Text style={styles.cardTitle}>{group?.name || 'Group'}</Text>
              <Text style={styles.ok}>✓ {m.status}</Text>
            </View>
          );
        })
      )}
      <Pressable style={styles.btn} onPress={() => navigation.navigate('EditProfile')}>
        <Text style={styles.btnText}>{t('editProfile')}</Text>
      </Pressable>
      <View style={styles.lang}>
        <Text style={styles.h}>{t('language')}</Text>
        <View style={styles.row}>
          <Pressable
            style={[styles.chip, lang === 'hi' && styles.chipOn]}
            onPress={() => setLang('hi')}
          >
            <Text style={[styles.chipT, lang === 'hi' && styles.chipTOn]}>{t('hindi')}</Text>
          </Pressable>
          <Pressable
            style={[styles.chip, lang === 'en' && styles.chipOn]}
            onPress={() => setLang('en')}
          >
            <Text style={[styles.chipT, lang === 'en' && styles.chipTOn]}>{t('english')}</Text>
          </Pressable>
        </View>
      </View>
      <Pressable
        style={styles.out}
        onPress={() =>
          confirmAction(
            t('logout'),
            '',
            () => logout(),
            t('logout'),
            t('cancel')
          )
        }
      >
        <Text style={styles.outText}>{t('logout')}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, paddingBottom: 40 },
  header: { alignItems: 'center', marginBottom: 16 },
  name: { fontSize: 22, fontWeight: '800', marginTop: 10, color: colors.text },
  meta: { color: colors.muted, marginTop: 4 },
  h: { fontWeight: '800', marginBottom: 8, color: colors.navy },
  empty: { color: colors.muted, marginBottom: 12 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  cardTitle: { fontWeight: '700' },
  ok: { color: colors.primary, marginTop: 4 },
  btn: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  btnText: { color: '#fff', fontWeight: '700' },
  lang: { marginTop: 20 },
  row: { flexDirection: 'row', gap: 8 },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipT: { color: colors.text, fontWeight: '700' },
  chipTOn: { color: '#fff' },
  out: { marginTop: 24, alignItems: 'center' },
  outText: { color: colors.danger, fontWeight: '700' },
});
