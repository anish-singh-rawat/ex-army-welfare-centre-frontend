import React from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { ChatApi, ContentApi } from '../api/endpoints';
import { Avatar } from '../components/Avatar';
import { EmptyState } from '../components/EmptyState';
import { Loading } from '../components/Loading';
import { useI18n } from '../context/I18nContext';
import { colors } from '../constants/theme';
import { friendlyError, idOf, openPhone } from '../utils/helpers';

export function AdminContactScreen({ navigation }: any) {
  const { t } = useI18n();
  const query = useQuery({ queryKey: ['publicAdmins'], queryFn: ContentApi.admins });

  if (query.isLoading) return <Loading />;
  const admins = query.data || [];

  return (
    <View style={styles.page}>
      <FlatList
        data={admins}
        keyExtractor={(item) => idOf(item)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Avatar name={item?.fullName || 'Admin'} size={52} />
            <View style={styles.body}>
              <Text style={styles.name}>{item?.fullName || 'Admin'}</Text>
              <Text style={styles.sub}>Ex Army Welfare Centre</Text>
              <Pressable onPress={() => openPhone(item?.mobile)}>
                <Text style={styles.phone}>📞 {item?.mobile}</Text>
              </Pressable>
              <Text style={styles.avail}>● {t('available')}</Text>
              <Pressable
                style={styles.btn}
                onPress={async () => {
                  try {
                    const conv = await ChatApi.create(idOf(item));
                    navigation.replace('Chat', {
                      conversationId: idOf(conv),
                      title: item?.fullName || 'Admin',
                    });
                  } catch (e) {
                    Alert.alert(t('somethingWrong'), friendlyError(e));
                  }
                }}
              >
                <Text style={styles.btnText}>{t('startChat')}</Text>
              </Pressable>
            </View>
          </View>
        )}
        ListEmptyComponent={<EmptyState title="No admins available yet." />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg, padding: 12 },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  body: { flex: 1, marginLeft: 12 },
  name: { fontWeight: '800', fontSize: 16, color: colors.text },
  sub: { color: colors.muted, marginTop: 2 },
  phone: { color: colors.primary, fontWeight: '700', marginTop: 6 },
  avail: { color: colors.online, marginTop: 4, fontWeight: '600' },
  btn: {
    marginTop: 10,
    backgroundColor: colors.primary,
    alignSelf: 'flex-start',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  btnText: { color: '#fff', fontWeight: '700' },
});
