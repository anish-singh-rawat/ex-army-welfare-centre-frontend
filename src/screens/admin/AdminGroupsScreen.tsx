import React from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { GroupsApi } from '../../api/endpoints';
import { EmptyState } from '../../components/EmptyState';
import { Loading } from '../../components/Loading';
import { useI18n } from '../../context/I18nContext';
import { colors } from '../../constants/theme';
import { friendlyError, idOf } from '../../utils/helpers';

export function AdminGroupsScreen({ navigation }: any) {
  const { t } = useI18n();
  const qc = useQueryClient();
  const query = useQuery({ queryKey: ['groups'], queryFn: () => GroupsApi.list() });
  if (query.isLoading) return <Loading />;

  return (
    <View style={styles.page}>
      <Pressable style={styles.create} onPress={() => navigation.navigate('AdminGroupForm')}>
        <Text style={styles.createT}>+ {t('createGroup')}</Text>
      </Pressable>
      <FlatList
        data={query.data || []}
        keyExtractor={(item) => idOf(item)}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.meta}>
                {item.type} · ₹{item.membershipFee} · {item.isActive ? 'Active' : 'Inactive'}
              </Text>
            </View>
            <Pressable onPress={() => navigation.navigate('AdminGroupForm', { group: item })}>
              <Text style={styles.link}>Edit</Text>
            </Pressable>
            <Pressable
              onPress={() =>
                Alert.alert(t('confirmDelete'), item.name, [
                  { text: t('cancel'), style: 'cancel' },
                  {
                    text: t('delete'),
                    style: 'destructive',
                    onPress: async () => {
                      try {
                        await GroupsApi.remove(idOf(item));
                        qc.invalidateQueries({ queryKey: ['groups'] });
                      } catch (e) {
                        Alert.alert(t('somethingWrong'), friendlyError(e));
                      }
                    },
                  },
                ])
              }
            >
              <Text style={styles.del}>{t('delete')}</Text>
            </Pressable>
          </View>
        )}
        ListEmptyComponent={<EmptyState title={t('noGroups')} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg },
  create: { margin: 12, backgroundColor: colors.primary, borderRadius: 12, padding: 12, alignItems: 'center' },
  createT: { color: '#fff', fontWeight: '800' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    gap: 10,
  },
  name: { fontWeight: '700' },
  meta: { color: colors.muted, marginTop: 4 },
  link: { color: colors.primary, fontWeight: '700' },
  del: { color: colors.danger, fontWeight: '700' },
});
