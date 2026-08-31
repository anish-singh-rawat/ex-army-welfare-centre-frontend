import React, { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Searchbar } from 'react-native-paper';
import { useQuery } from '@tanstack/react-query';
import { GroupsApi } from '../api/endpoints';
import { GroupRow } from '../components/GroupRow';
import { EmptyState } from '../components/EmptyState';
import { Loading } from '../components/Loading';
import { useI18n } from '../context/I18nContext';
import { colors } from '../constants/theme';
import { idOf } from '../utils/helpers';

export function GroupsScreen({ navigation }: any) {
  const { t } = useI18n();
  const [q, setQ] = useState('');
  const query = useQuery({ queryKey: ['groups', q], queryFn: () => GroupsApi.list(q || undefined) });

  if (query.isLoading) return <Loading />;
  const groups = query.data || [];

  return (
    <View style={styles.page}>
      <Searchbar placeholder={t('searchGroups')} value={q} onChangeText={setQ} style={styles.search} />
      <FlatList
        data={groups}
        keyExtractor={(item) => idOf(item)}
        renderItem={({ item }) => (
          <GroupRow
            group={item}
            onPress={() => {
              if (item.type === 'PAID' && !item.hasAccess) {
                navigation.navigate('GroupLocked', { group: item });
              } else {
                navigation.navigate('GroupChat', { groupId: idOf(item), title: item.name });
              }
            }}
          />
        )}
        ListEmptyComponent={<EmptyState title={t('noGroups')} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg },
  search: { margin: 12, borderRadius: 12 },
});
