import React, { useEffect, useState } from 'react';
import {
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
import { ChatApi } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';
import { EmptyState } from '../components/EmptyState';
import { Loading } from '../components/Loading';
import { colors } from '../constants/theme';
import { connectSocket } from '../services/socket';
import { formatTime, idOf } from '../utils/helpers';
import { DirectMessage } from '../types';

export function ChatScreen({ route, navigation }: any) {
  const { conversationId, title } = route.params;
  const { user } = useAuth();
  const { t } = useI18n();
  const qc = useQueryClient();
  const [text, setText] = useState('');

  useEffect(() => {
    navigation.setOptions({ title: title || 'Chat' });
  }, [navigation, title]);

  const query = useQuery({
    queryKey: ['direct', conversationId],
    queryFn: () => ChatApi.messages(conversationId),
  });

  useEffect(() => {
    let active = true;
    let registeredSocket: any = null;

    const handler = (payload: { conversationId: string; message: DirectMessage }) => {
      if (payload.conversationId !== conversationId) return;
      qc.setQueryData<DirectMessage[]>(['direct', conversationId], (old = []) => {
        const msgId = idOf(payload.message);
        if (!msgId || old.some((m) => idOf(m) === msgId)) return old;
        return [...old, payload.message];
      });
    };

    connectSocket().then((socket) => {
      if (!socket || !active) return;
      registeredSocket = socket;
      socket.on('direct:message', handler);
    });

    return () => {
      active = false;
      if (registeredSocket) {
        registeredSocket.off('direct:message', handler);
      }
    };
  }, [conversationId, qc]);

  const send = useMutation({
    mutationFn: () => ChatApi.send(conversationId, text.trim()),
    onSuccess: (message) => {
      setText('');
      qc.setQueryData<DirectMessage[]>(['direct', conversationId], (old = []) => {
        const msgId = idOf(message);
        if (!msgId || old.some((m) => idOf(m) === msgId)) return old;
        return [...old, message];
      });
      qc.invalidateQueries({ queryKey: ['conversations'] });
    },
  });

  if (query.isLoading) return <Loading />;
  const messages = query.data || [];
  const myId = user?._id || user?.id;

  return (
    <KeyboardAvoidingView
      style={styles.page}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <FlatList
        data={messages}
        keyExtractor={(item) => idOf(item)}
        renderItem={({ item }) => {
          const mine = item.senderId === myId || String(item.senderId) === String(myId);
          return (
            <View style={[styles.bubble, mine ? styles.mine : styles.theirs]}>
              <Text style={styles.msg}>{item.message}</Text>
              <Text style={styles.time}>{formatTime(item.createdAt)}</Text>
            </View>
          );
        }}
        ListEmptyComponent={<EmptyState title={t('noMessages')} />}
        contentContainerStyle={{ padding: 12 }}
      />
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder={t('typeMessage')}
          value={text}
          onChangeText={setText}
          multiline
        />
        <Pressable style={styles.send} onPress={() => text.trim() && send.mutate()}>
          <Text style={styles.sendText}>{t('send')}</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#E8EEE9' },
  bubble: { maxWidth: '80%', borderRadius: 14, padding: 10, marginBottom: 8 },
  mine: { alignSelf: 'flex-end', backgroundColor: colors.bubbleOut },
  theirs: { alignSelf: 'flex-start', backgroundColor: '#fff' },
  msg: { color: colors.text },
  time: { fontSize: 10, color: colors.muted, marginTop: 4, alignSelf: 'flex-end' },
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
