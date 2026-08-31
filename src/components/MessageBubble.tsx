import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GroupMessage, User } from '../types';
import { colors } from '../constants/theme';
import { formatDate, formatTime } from '../utils/helpers';

export function MessageBubble({ message }: { message: GroupMessage }) {
  const sender = message.senderId as User;
  return (
    <View style={styles.wrap}>
      <Text style={styles.sender}>{sender?.fullName || 'Ex Army Welfare Centre'}</Text>
      <Text style={styles.date}>{formatDate(message.createdAt)}</Text>
      <View style={styles.bubble}>
        <Text style={styles.text}>{message.text}</Text>
        <Text style={styles.time}>{formatTime(message.createdAt)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 14, paddingHorizontal: 12 },
  sender: { fontWeight: '800', color: colors.primary, marginBottom: 2 },
  date: { color: colors.muted, fontSize: 12, marginBottom: 6 },
  bubble: {
    backgroundColor: colors.bubbleOut,
    borderRadius: 14,
    padding: 12,
    maxWidth: '92%',
  },
  text: { color: colors.text, fontSize: 15, lineHeight: 22 },
  time: { alignSelf: 'flex-end', color: colors.muted, fontSize: 11, marginTop: 6 },
});
