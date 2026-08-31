import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { GroupsApi, MembershipsApi, UsersApi } from '../../api/endpoints';
import { Loading } from '../../components/Loading';
import { useI18n } from '../../context/I18nContext';
import { colors } from '../../constants/theme';
import { formatDate, friendlyError, idOf } from '../../utils/helpers';
import { Group, Membership } from '../../types';

export function AdminUserDetailScreen({ route }: any) {
  const { userId } = route.params;
  const { t } = useI18n();
  const qc = useQueryClient();
  const userQuery = useQuery({ queryKey: ['user', userId], queryFn: () => UsersApi.get(userId) });
  const groupsQuery = useQuery({ queryKey: ['groups'], queryFn: () => GroupsApi.list() });

  if (userQuery.isLoading) return <Loading />;
  const user = userQuery.data?.user;
  const memberships = userQuery.data?.memberships || [];
  if (!user) return null;

  const paidGroups = (groupsQuery.data || []).filter((g) => g.type === 'PAID');

  const membershipFor = (groupId: string) =>
    memberships.find((m) => idOf(m.groupId as Group) === groupId) as Membership | undefined;

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.name}>{user.fullName}</Text>
      <Text style={styles.meta}>{user.mobile}</Text>
      <Text style={styles.meta}>{user.email || '—'}</Text>
      <Text style={styles.meta}>{formatDate(user.createdAt)}</Text>
      <Text style={styles.h}>{t('paidGroups')}</Text>
      {paidGroups.map((group) => {
        const mem = membershipFor(idOf(group));
        const active = mem?.status === 'ACTIVE';
        return (
          <View key={idOf(group)} style={styles.card}>
            <Text style={styles.g}>{group.name}</Text>
            <Text style={styles.meta}>
              ₹{group.membershipFee} · {active ? 'ACTIVE' : mem?.status || 'NONE'}
            </Text>
            {active ? (
              <Pressable
                style={styles.revoke}
                onPress={() =>
                  Alert.alert(t('revokeAccess'), group.name, [
                    { text: t('cancel'), style: 'cancel' },
                    {
                      text: t('revokeAccess'),
                      style: 'destructive',
                      onPress: async () => {
                        try {
                          await MembershipsApi.revoke(idOf(mem!));
                          qc.invalidateQueries({ queryKey: ['user', userId] });
                        } catch (e) {
                          Alert.alert(t('somethingWrong'), friendlyError(e));
                        }
                      },
                    },
                  ])
                }
              >
                <Text style={styles.revokeT}>{t('revokeAccess')}</Text>
              </Pressable>
            ) : (
              <Pressable
                style={styles.grant}
                onPress={() =>
                  Alert.alert(t('grantAccess'), group.name, [
                    { text: t('cancel'), style: 'cancel' },
                    {
                      text: t('grantAccess'),
                      onPress: async () => {
                        try {
                          await MembershipsApi.grant(userId, idOf(group));
                          qc.invalidateQueries({ queryKey: ['user', userId] });
                        } catch (e) {
                          Alert.alert(t('somethingWrong'), friendlyError(e));
                        }
                      },
                    },
                  ])
                }
              >
                <Text style={styles.grantT}>{t('grantAccess')}</Text>
              </Pressable>
            )}
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, backgroundColor: colors.bg },
  name: { fontSize: 22, fontWeight: '800' },
  meta: { color: colors.muted, marginTop: 4 },
  h: { marginTop: 20, fontWeight: '800', marginBottom: 8 },
  card: { backgroundColor: colors.card, borderRadius: 12, padding: 14, marginBottom: 10 },
  g: { fontWeight: '700' },
  grant: { marginTop: 10, backgroundColor: colors.primary, borderRadius: 10, padding: 10, alignItems: 'center' },
  grantT: { color: '#fff', fontWeight: '700' },
  revoke: { marginTop: 10, borderColor: colors.danger, borderWidth: 1, borderRadius: 10, padding: 10, alignItems: 'center' },
  revokeT: { color: colors.danger, fontWeight: '700' },
});
