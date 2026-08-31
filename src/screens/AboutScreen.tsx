import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { ContentApi } from '../api/endpoints';
import { Loading } from '../components/Loading';
import { useI18n } from '../context/I18nContext';
import { colors } from '../constants/theme';
import { openPhone, openWhatsAppChannel, openWhatsAppContact } from '../utils/helpers';
import { ContactAdminButton } from '../components/ContactAdminButton';

export function AboutScreen() {
  const { t, lang } = useI18n();
  const query = useQuery({ queryKey: ['content'], queryFn: ContentApi.get });
  if (query.isLoading) return <Loading />;
  const c = query.data;
  if (!c) return null;
  const locale = lang;

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Text style={styles.hero}>🇮🇳 {c.businessName} 🫡</Text>
      <Text style={styles.tag}>{c.tagline[locale] || c.tagline.hi}</Text>

      <View style={styles.card}>
        <Text style={styles.h}>{t('about')}</Text>
        <Text style={styles.p}>{c.about[locale] || c.about.hi}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.h}>INCOME TAX</Text>
        <Text style={styles.p}>{c.incomeTax[locale] || c.incomeTax.hi}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.h}>JOB ALERT MEMBERSHIP</Text>
        <Text style={styles.p}>{c.jobAlert[locale] || c.jobAlert.hi}</Text>
        <Text style={styles.fee}>₹{c.membershipFeeHint}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.h}>{t('services')}</Text>
        {c.services.map((s) => (
          <Text key={s} style={styles.li}>
            • {s}
          </Text>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.h}>{t('contactUs')}</Text>
        <Pressable onPress={() => openPhone(c.contactNumber)}>
          <Text style={styles.link}>📞 {c.contactNumber}</Text>
        </Pressable>
      </View>

      <Pressable style={styles.wa} onPress={openWhatsAppChannel}>
        <Text style={styles.waText}>{t('joinChannel')}</Text>
      </Pressable>
      <Pressable style={styles.waAlt} onPress={() => openWhatsAppContact(c.contactNumber)}>
        <Text style={styles.waAltText}>
          {t('whatsappContact')} · {c.contactNumber}
        </Text>
      </Pressable>
      <View style={{ height: 12 }} />
      <ContactAdminButton />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, paddingBottom: 40 },
  hero: { fontSize: 20, fontWeight: '800', color: colors.primary, textAlign: 'center' },
  tag: { textAlign: 'center', color: colors.muted, marginVertical: 10 },
  card: { backgroundColor: colors.card, borderRadius: 16, padding: 16, marginBottom: 12 },
  h: { fontWeight: '800', color: colors.navy, marginBottom: 8, fontSize: 16 },
  p: { color: colors.text, lineHeight: 22 },
  fee: { marginTop: 10, fontSize: 22, fontWeight: '800', color: colors.primary },
  li: { marginTop: 4, color: colors.text },
  link: { color: colors.primary, fontWeight: '800', fontSize: 16 },
  wa: {
    backgroundColor: '#128C7E',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginBottom: 8,
  },
  waText: { color: '#fff', fontWeight: '800' },
  waAlt: {
    borderColor: '#128C7E',
    borderWidth: 1.5,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  waAltText: { color: '#128C7E', fontWeight: '800' },
});
