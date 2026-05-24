// PhysiqueOS — Safe Haptics Wrapper (no-op on web)
import { Platform } from 'react-native';

export async function hapticImpact(style: 'Light' | 'Medium' | 'Heavy' = 'Medium') {
  if (Platform.OS === 'web') return;
  try {
    const Haptics = require('expo-haptics');
    const map = { Light: Haptics.ImpactFeedbackStyle.Light, Medium: Haptics.ImpactFeedbackStyle.Medium, Heavy: Haptics.ImpactFeedbackStyle.Heavy };
    await Haptics.impactAsync(map[style]);
  } catch {}
}

export async function hapticNotification(type: 'Success' | 'Warning' | 'Error' = 'Success') {
  if (Platform.OS === 'web') return;
  try {
    const Haptics = require('expo-haptics');
    const map = { Success: Haptics.NotificationFeedbackType.Success, Warning: Haptics.NotificationFeedbackType.Warning, Error: Haptics.NotificationFeedbackType.Error };
    await Haptics.notificationAsync(map[type]);
  } catch {}
}
