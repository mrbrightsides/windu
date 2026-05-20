// Notification utilities for WINDU app

/**
 * Request notification permission
 */
export const requestNotificationPermission = async (): Promise<NotificationPermission> => {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    console.warn('This browser does not support notifications');
    return 'denied';
  }
  
  if (Notification.permission === 'granted') {
    return 'granted';
  }
  
  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission;
  }
  
  return Notification.permission;
};

/**
 * Show water reminder notification
 */
export const showWaterReminder = (message: string = '💧 Time to drink water!', body: string = 'Stay hydrated and healthy!'): void => {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return;
  }
  
  if (Notification.permission === 'granted') {
    new Notification(message, {
      body,
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      tag: 'water-reminder',
      requireInteraction: false,
    });
  }
};

/**
 * Check if notifications are supported
 */
export const areNotificationsSupported = (): boolean => {
  return typeof window !== 'undefined' && 'Notification' in window;
};

/**
 * Check if notification permission is granted
 */
export const isNotificationGranted = (): boolean => {
  return areNotificationsSupported() && Notification.permission === 'granted';
};
