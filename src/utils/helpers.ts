import { Linking } from 'react-native';
import { BUSINESS_PHONE, WHATSAPP_LINK, WHATSAPP_CHANNEL } from '../constants/theme';

export async function openWhatsAppContact(phone = BUSINESS_PHONE) {
  const url = `https://wa.me/${phone}`;
  const can = await Linking.canOpenURL(url);
  await Linking.openURL(can ? url : WHATSAPP_LINK);
}

export async function openWhatsAppChannel() {
  await Linking.openURL(WHATSAPP_CHANNEL);
}

export async function openPhone(phone = BUSINESS_PHONE) {
  await Linking.openURL(`tel:${phone}`);
}

export function formatTime(iso?: string) {
  if (!iso) return '';
  const date = new Date(iso);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function formatDate(iso?: string) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString();
}

export function idOf(doc: { _id?: string; id?: string }) {
  return doc._id || doc.id || '';
}

export function friendlyError(err: unknown) {
  if (err instanceof Error) return err.message;
  return 'Something went wrong. Please try again.';
}
