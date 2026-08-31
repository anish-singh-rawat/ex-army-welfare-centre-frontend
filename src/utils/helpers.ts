import { Alert, Linking, Platform } from 'react-native';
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

export function idOf(doc: any): string {
  if (!doc) return '';
  if (typeof doc === 'string') return doc;
  if (typeof doc === 'object') {
    const id = doc._id || doc.id;
    if (id) return String(id);
    if (typeof doc.toString === 'function' && doc.toString() !== '[object Object]') {
      return String(doc.toString());
    }
  }
  return String(doc);
}

export function friendlyError(err: unknown) {
  if (err instanceof Error) return err.message;
  return 'Something went wrong. Please try again.';
}

export function confirmAction(
  title: string,
  message: string,
  onConfirm: () => void | Promise<void>,
  confirmText = 'OK',
  cancelText = 'Cancel'
) {
  if (Platform.OS === 'web') {
    const text = message ? `${title}\n\n${message}` : title;
    if (typeof window !== 'undefined' && window.confirm(text)) {
      onConfirm();
    }
  } else {
    Alert.alert(title, message, [
      { text: cancelText, style: 'cancel' },
      { text: confirmText, onPress: onConfirm },
    ]);
  }
}

export function showAlert(title: string, message?: string) {
  if (Platform.OS === 'web') {
    const text = message ? `${title}\n\n${message}` : title;
    if (typeof window !== 'undefined') {
      window.alert(text);
    }
  } else {
    Alert.alert(title, message);
  }
}
