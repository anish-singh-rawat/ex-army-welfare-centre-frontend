import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { ChatApi } from '../api/endpoints';
import { EmptyState } from '../components/EmptyState';
import { Loading } from '../components/Loading';
import { Avatar } from '../components/Avatar';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';
import { colors } from '../constants/theme';
import { formatTime, idOf } from '../utils/helpers';
import { ContactAdminButton } from '../components/ContactAdminButton';

export function ConversationsScreen({ navigation }: any) {
  const { user } = useAuth();
  const { t } = useI18n();
  const query = useQuery({ queryKey: ['conversations'], queryFn: ChatApi.conversations });

  if (query.isLoading) return <Loading />;
  const items = query.data || [];

  return (
    <View style={styles.page}>
      {user?.role !== 'ADMIN' ? (
        <View style={styles.top}>
          <ContactAdminButton />
        </View>
      ) : null}
      <FlatList
        data={items}
        keyExtractor={(item) => idOf(item)}
        renderItem={({ item }) => {
          const other = user?.role === 'ADMIN' ? item.userId : item.adminId;
          const otherName =
            (typeof other === 'object' && other?.fullName) ||
            (user?.role === 'ADMIN' ? 'User' : 'Ex Army Welfare Centre');

          return (
            <Pressable
              style={styles.row}
              onPress={() =>
                navigation.navigate('Chat', {
                  conversationId: idOf(item),
                  title: otherName,
                })
              }
            >
              <Avatar name={otherName} />
              <View style={styles.body}>
                <View style={styles.topRow}>
                  <Text style={styles.name}>{otherName}</Text>
                  <Text style={styles.time}>{formatTime(item.lastMessageAt)}</Text>
                </View>
                <Text numberOfLines={1} style={styles.preview}>
                  {item.lastMessage || t('noMessages')}
                </Text>
              </View>
            </Pressable>
          );
        }}
        ListEmptyComponent={<EmptyState title={t('noConversations')} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg },
  top: { padding: 12 },
  row: {
    flexDirection: 'row',
    padding: 14,
    backgroundColor: colors.card,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  body: { flex: 1, marginLeft: 12 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between' },
  name: { fontWeight: '700', color: colors.text },
  time: { color: colors.muted, fontSize: 12 },
  preview: { color: colors.muted, marginTop: 4 },
});
