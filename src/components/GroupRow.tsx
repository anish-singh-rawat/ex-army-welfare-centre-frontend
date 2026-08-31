import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Group } from '../types';
import { Avatar } from './Avatar';
import { colors } from '../constants/theme';
import { formatTime } from '../utils/helpers';
import { useI18n } from '../context/I18nContext';

export function GroupRow({ group, onPress }: { group: Group; onPress: () => void }) {
  const { t } = useI18n();
  const paidLocked = group.type === 'PAID' && !group.hasAccess;
  return (
    <Pressable onPress={onPress} style={styles.row}>
      <Avatar name={group.name} />
      <View style={styles.body}>
        <View style={styles.top}>
          <Text style={styles.name} numberOfLines={1}>
            {group.name}
          </Text>
          <Text style={styles.time}>{formatTime(group.lastMessageAt)}</Text>
        </View>
        <Text style={styles.desc} numberOfLines={1}>
          {group.lastMessage || group.description}
        </Text>
        <View style={styles.badges}>
          <Text style={[styles.badge, group.type === 'PAID' ? styles.paid : styles.free]}>
            {group.type === 'PAID' ? t('paid') : t('free')}
          </Text>
          {group.type === 'PAID' ? (
            <Text style={paidLocked ? styles.lock : styles.active}>
              {paidLocked ? `🔒 ${t('membershipRequired')}` : `✓ ${t('activeMembership')}`}
            </Text>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    padding: 14,
    backgroundColor: colors.card,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  body: { flex: 1, marginLeft: 12 },
  top: { flexDirection: 'row', justifyContent: 'space-between' },
  name: { fontWeight: '700', color: colors.text, flex: 1, marginRight: 8 },
  time: { color: colors.muted, fontSize: 12 },
  desc: { color: colors.muted, marginTop: 2 },
  badges: { flexDirection: 'row', alignItems: 'center', marginTop: 6, gap: 8 },
  badge: {
    fontSize: 11,
    fontWeight: '700',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    overflow: 'hidden',
  },
  free: { backgroundColor: '#E8F5E9', color: colors.primary },
  paid: { backgroundColor: '#FFF3E0', color: colors.saffron },
  lock: { color: colors.lock, fontSize: 12, fontWeight: '600' },
  active: { color: colors.primary, fontSize: 12, fontWeight: '600' },
});
