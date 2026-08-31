import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { MembershipsApi } from '../../api/endpoints';
import { EmptyState } from '../../components/EmptyState';
import { Loading } from '../../components/Loading';
import { colors } from '../../constants/theme';
import { idOf } from '../../utils/helpers';
import { Group, User } from '../../types';

export function AdminMembershipsScreen() {
  const query = useQuery({ queryKey: ['memberships'], queryFn: () => MembershipsApi.list() });
  if (query.isLoading) return <Loading />;

  return (
    <FlatList
      style={styles.page}
      data={query.data || []}
      keyExtractor={(item) => idOf(item)}
      renderItem={({ item }) => {
        const user = item.userId as User;
        const group = item.groupId as Group;
        return (
          <View style={styles.row}>
            <Text style={styles.name}>{user?.fullName || 'User'}</Text>
            <Text style={styles.meta}>
              {group?.name || 'Group'} · {item.status}
            </Text>
          </View>
        );
      }}
      ListEmptyComponent={<EmptyState title="No memberships yet." />}
    />
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg },
  row: {
    backgroundColor: colors.card,
    padding: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  name: { fontWeight: '700' },
  meta: { color: colors.muted, marginTop: 4 },
});
