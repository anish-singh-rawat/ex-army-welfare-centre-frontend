import React, { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Searchbar } from 'react-native-paper';
import { useQuery } from '@tanstack/react-query';
import { AdminApi } from '../../api/endpoints';
import { EmptyState } from '../../components/EmptyState';
import { Loading } from '../../components/Loading';
import { useI18n } from '../../context/I18nContext';
import { colors } from '../../constants/theme';
import { formatDate, idOf } from '../../utils/helpers';
import { Group } from '../../types';

export function AdminUsersScreen({ navigation }: any) {
  const { t } = useI18n();
  const [q, setQ] = useState('');
  const query = useQuery({ queryKey: ['adminUsers', q], queryFn: () => AdminApi.users(q || undefined) });
  if (query.isLoading) return <Loading />;

  return (
    <View style={styles.page}>
      <Searchbar placeholder={t('searchUsers')} value={q} onChangeText={setQ} style={styles.search} />
      <FlatList
        data={query.data || []}
        keyExtractor={(item) => idOf(item)}
        renderItem={({ item }) => (
          <Pressable
            style={styles.row}
            onPress={() => navigation.navigate('AdminUserDetail', { userId: idOf(item) })}
          >
            <Text style={styles.name}>{item?.fullName || 'User'}</Text>
            <Text style={styles.meta}>
              {item?.mobile || ''} · {item?.email || '—'}
            </Text>
            <Text style={styles.meta}>{formatDate(item.createdAt)}</Text>
            <Text style={styles.mem}>
              {(item.memberships || [])
                .map((m) => (m.groupId as Group)?.name)
                .filter(Boolean)
                .join(', ') || t('noPaidMembership')}
            </Text>
          </Pressable>
        )}
        ListEmptyComponent={<EmptyState title="No users found." />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg },
  search: { margin: 12 },
  row: {
    backgroundColor: colors.card,
    padding: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  name: { fontWeight: '800', color: colors.text },
  meta: { color: colors.muted, marginTop: 2 },
  mem: { color: colors.primary, marginTop: 6 },
});
