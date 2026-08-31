import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../constants/theme';
import { useI18n } from '../context/I18nContext';

export function ContactAdminButton({ label }: { label?: string }) {
  const navigation = useNavigation<any>();
  const { t } = useI18n();
  return (
    <Pressable style={styles.btn} onPress={() => navigation.navigate('AdminContact')}>
      <Text style={styles.text}>{label || t('contactAdminShort')}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  text: { color: '#fff', fontWeight: '700' },
});
