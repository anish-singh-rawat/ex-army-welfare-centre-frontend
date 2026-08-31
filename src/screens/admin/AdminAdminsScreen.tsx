import React, { useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { TextInput } from 'react-native-paper';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { AdminApi } from '../../api/endpoints';
import { EmptyState } from '../../components/EmptyState';
import { Loading } from '../../components/Loading';
import { useI18n } from '../../context/I18nContext';
import { colors } from '../../constants/theme';
import { friendlyError, idOf } from '../../utils/helpers';

export function AdminAdminsScreen() {
  const { t } = useI18n();
  const qc = useQueryClient();
  const [userId, setUserId] = useState('');
  const query = useQuery({ queryKey: ['admins'], queryFn: AdminApi.admins });
  if (query.isLoading) return <Loading />;

  return (
    <View style={styles.page}>
      <Text style={styles.help}>Promote an existing user by their user id (from Users list).</Text>
      <TextInput label="User ID" value={userId} onChangeText={setUserId} mode="outlined" style={styles.input} />
      <Pressable
        style={styles.btn}
        onPress={async () => {
          try {
            await AdminApi.promote(userId.trim());
            setUserId('');
            qc.invalidateQueries({ queryKey: ['admins'] });
          } catch (e) {
            Alert.alert(t('somethingWrong'), friendlyError(e));
          }
        }}
      >
        <Text style={styles.btnT}>Promote to Admin</Text>
      </Pressable>
      <FlatList
        data={query.data || []}
        keyExtractor={(item) => idOf(item)}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.fullName}</Text>
              <Text style={styles.meta}>{item.mobile}</Text>
            </View>
            <Pressable
              onPress={() =>
                Alert.alert(t('confirmDelete'), item.fullName, [
                  { text: t('cancel'), style: 'cancel' },
                  {
                    text: 'Remove admin',
                    style: 'destructive',
                    onPress: async () => {
                      try {
                        await AdminApi.demote(idOf(item));
                        qc.invalidateQueries({ queryKey: ['admins'] });
                      } catch (e) {
                        Alert.alert(t('somethingWrong'), friendlyError(e));
                      }
                    },
                  },
                ])
              }
            >
              <Text style={styles.del}>Remove</Text>
            </Pressable>
          </View>
        )}
        ListEmptyComponent={<EmptyState title="No admins." />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg, padding: 12 },
  help: { color: colors.muted, marginBottom: 8 },
  input: { backgroundColor: '#fff', marginBottom: 8 },
  btn: { backgroundColor: colors.primary, borderRadius: 12, padding: 12, alignItems: 'center', marginBottom: 12 },
  btnT: { color: '#fff', fontWeight: '700' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
  },
  name: { fontWeight: '700' },
  meta: { color: colors.muted },
  del: { color: colors.danger, fontWeight: '700' },
});
