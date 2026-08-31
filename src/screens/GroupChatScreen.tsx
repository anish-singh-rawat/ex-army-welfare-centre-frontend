import React, { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { GroupsApi, MessagesApi } from '../api/endpoints';
import { MessageBubble } from '../components/MessageBubble';
import { EmptyState } from '../components/EmptyState';
import { Loading } from '../components/Loading';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';
import { colors } from '../constants/theme';
import { connectSocket } from '../services/socket';
import { friendlyError, idOf } from '../utils/helpers';
import { GroupMessage } from '../types';

export function GroupChatScreen({ route, navigation }: any) {
  const { groupId, title } = route.params;
  const { user } = useAuth();
  const { t } = useI18n();
  const qc = useQueryClient();
  const [text, setText] = useState('');
  const isAdmin = user?.role === 'ADMIN';

  const groupQuery = useQuery({ queryKey: ['group', groupId], queryFn: () => GroupsApi.get(groupId) });
  const messagesQuery = useQuery({
    queryKey: ['groupMessages', groupId],
    queryFn: () => GroupsApi.messages(groupId),
  });

  useEffect(() => {
    navigation.setOptions({ title: title || 'Group' });
  }, [navigation, title]);

  useEffect(() => {
    let active = true;
    connectSocket().then((socket) => {
      if (!socket || !active) return;
      socket.emit('group:join', groupId);
      const onMsg = (message: GroupMessage) => {
        qc.setQueryData<GroupMessage[]>(['groupMessages', groupId], (old = []) => {
          if (old.some((m) => idOf(m) === idOf(message))) return old;
          return [...old, message];
        });
      };
      socket.on('group:message', onMsg);
    });
    return () => {
      active = false;
      connectSocket().then((socket) => socket?.emit('group:leave', groupId));
    };
  }, [groupId, qc]);

  const send = useMutation({
    mutationFn: () => GroupsApi.sendMessage(groupId, text.trim()),
    onSuccess: () => {
      setText('');
      qc.invalidateQueries({ queryKey: ['groupMessages', groupId] });
      qc.invalidateQueries({ queryKey: ['groups'] });
    },
    onError: (e) => Alert.alert(t('somethingWrong'), friendlyError(e)),
  });

  if (messagesQuery.isError) {
    return <EmptyState title={friendlyError(messagesQuery.error)} />;
  }
  if (messagesQuery.isLoading) return <Loading />;

  const messages = messagesQuery.data || [];

  return (
    <KeyboardAvoidingView
      style={styles.page}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      {groupQuery.data?.description ? (
        <Text style={styles.desc}>{groupQuery.data.description}</Text>
      ) : null}
      <FlatList
        data={messages}
        keyExtractor={(item) => idOf(item)}
        renderItem={({ item }) => (
          <Pressable
            onLongPress={() => {
              if (!isAdmin) return;
              Alert.alert(t('confirmDelete'), '', [
                { text: t('cancel'), style: 'cancel' },
                {
                  text: t('delete'),
                  style: 'destructive',
                  onPress: async () => {
                    await MessagesApi.remove(idOf(item));
                    qc.invalidateQueries({ queryKey: ['groupMessages', groupId] });
                  },
                },
              ]);
            }}
          >
            <MessageBubble message={item} />
          </Pressable>
        )}
        ListEmptyComponent={<EmptyState title={t('noMessages')} />}
        contentContainerStyle={{ paddingVertical: 12 }}
      />
      {isAdmin ? (
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder={t('typeAnnouncement')}
            value={text}
            onChangeText={setText}
            multiline
          />
          <Pressable
            style={styles.send}
            onPress={() => text.trim() && send.mutate()}
            disabled={send.isPending}
          >
            <Text style={styles.sendText}>{t('send')}</Text>
          </Pressable>
        </View>
      ) : null}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#E8EEE9' },
  desc: { padding: 12, color: colors.muted, backgroundColor: colors.card },
  inputRow: {
    flexDirection: 'row',
    padding: 8,
    backgroundColor: colors.card,
    alignItems: 'flex-end',
    gap: 8,
  },
  input: {
    flex: 1,
    minHeight: 44,
    maxHeight: 120,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  send: {
    backgroundColor: colors.primary,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  sendText: { color: '#fff', fontWeight: '700' },
});
