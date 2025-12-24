import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Notification handler configuration for foreground notifications
Notifications.setNotificationHandler({
  handleNotification: async (notification) => {
    // Handle missed notifications automatically
    if (notification.request.content.data?.notificationType === 'missed') {
      console.log('📱 Missed notification received:', notification.request.content.data);
      // Call the callback if it's set (will be set by DataContext)
      if (notificationsService.missedNotificationCallback) {
        notificationsService.missedNotificationCallback(notification.request.content.data);
      }
    }
    
    return {
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: true,
    };
  },
});

// Android notification channel configuration
const ANDROID_CHANNEL_ID = 'pillpal-reminders';
const ANDROID_CHANNEL_NAME = 'PillPal Reminders';
const ANDROID_CHANNEL_DESCRIPTION = 'Medication and appointment reminders for PillPal app';

// Types for notification scheduling
export interface NotificationScheduleOptions {
  title: string;
  body: string;
  datetime: Date;
  repeat?: 'daily' | 'weekly' | 'none';
  data?: Record<string, any>;
  soundKey?: string; // Optional: user's preferred sound (stored but not used for OS notifications)
}

export interface NotificationPermissionStatus {
  granted: boolean;
  canAskAgain: boolean;
  status: string;
}

/**
 * NotificationsService - Handles all notification-related functionality for PillPal
 * 
 * Features:
 * - Request notification permissions
 * - Schedule medication and appointment reminders
 * - Cancel individual or all notifications
 * - Get pending notifications
 * - Handle foreground notifications
 * - Cross-platform compatibility (iOS, Android, Web)
 * 
 * Sound Behavior:
 * - Uses default system sound for all notifications (safe for Expo Go and standalone builds)
 * - Android channel configured with high importance and default sound
 * - No custom sound files to avoid runtime errors in Expo Go
 */
class NotificationsService {
  private isInitialized = false;
  private lastPermissionStatus: string | null = null;
  public missedNotificationCallback: ((data: any) => void) | null = null;

  /**
   * Initialize the notification service
   * Sets up Android notification channel and checks device compatibility
   */
  async initialize(): Promise<void> {
    if (this.isInitialized) return;

    try {
      // Check if device supports notifications
      if (!Device.isDevice) {
        console.warn('⚠️ NotificationsService: Not supported on this device');
        return;
      }

      // Create Android notification channel
      if (Platform.OS === 'android') {
        await this.createAndroidChannel();
      }

      this.isInitialized = true;
      console.log('✅ NotificationsService: Initialized');
    } catch (error) {
      console.error('NotificationsService: Failed to initialize', error);
    }
  }

  /**
   * Create Android notification channel for high-importance reminders
   * Uses default system sound to avoid runtime errors with custom sounds
   */
  private async createAndroidChannel(): Promise<void> {
    try {
      await Notifications.setNotificationChannelAsync(ANDROID_CHANNEL_ID, {
        name: ANDROID_CHANNEL_NAME,
        description: ANDROID_CHANNEL_DESCRIPTION,
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF6B6B',
        sound: 'default', // Use default system sound - safe for Expo Go and standalone builds
        enableVibrate: true,
        enableLights: true,
        showBadge: true,
        lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
        bypassDnd: false, // Respect Do Not Disturb settings
      });
      console.log('✅ NotificationsService: Android channel created');
    } catch (error) {
      console.error('NotificationsService: Failed to create Android channel', error);
      throw error; // Re-throw to ensure initialization fails if channel creation fails
    }
  }

  /**
   * Request notification permissions from the user
   * @returns Promise<NotificationPermissionStatus> - Permission status and details
   */
  async requestPermissions(): Promise<NotificationPermissionStatus> {
    try {
      // Check if device supports notifications
      if (!Device.isDevice) {
        return {
          granted: false,
          canAskAgain: false,
          status: 'unsupported',
        };
      }

      // Initialize service if not already done
      await this.initialize();

      // Request permissions
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      // For Android, also request exact alarm permissions if needed
      if (Platform.OS === 'android' && finalStatus === 'granted') {
        await Notifications.requestPermissionsAsync({
          ios: {
            allowAlert: true,
            allowBadge: true,
            allowSound: true,
            allowAnnouncements: true,
          },
        });
      }

      const granted = finalStatus === 'granted';
      const canAskAgain = finalStatus !== 'denied';

      // Only log when permission status actually changes
      if (this.lastPermissionStatus !== finalStatus) {
        if (granted) {
          console.log('✅ Notifications: granted');
        } else {
          console.log('❌ Notifications: denied');
        }
        this.lastPermissionStatus = finalStatus;
      }

      return {
        granted,
        canAskAgain,
        status: finalStatus,
      };
    } catch (error) {
      console.error('NotificationsService: Failed to request permissions', error);
      return {
        granted: false,
        canAskAgain: false,
        status: 'error',
      };
    }
  }

  /**
   * Schedule a notification for a specific date and time
   * @param options - Notification scheduling options
   * @returns Promise<string> - Notification ID for cancellation
   */
  async scheduleNotification(options: NotificationScheduleOptions): Promise<string> {
    try {
      // Check if device supports notifications
      if (!Device.isDevice) {
        throw new Error('Notifications not supported on this device');
      }

      // Initialize service if not already done
      await this.initialize();

      // Check permissions
      const { status } = await Notifications.getPermissionsAsync();
      if (status !== 'granted') {
        throw new Error('Notification permissions not granted');
      }

      // NOTE: custom notification sounds require a standalone build and special native configuration; 
      // we only store soundKey for preview in-app and future use
      if (options.soundKey) {
        console.log(`🔊 NotificationsService: User selected sound '${options.soundKey}' (stored for future use)`);
        // TODO: In future standalone builds, we could use the soundKey to set custom notification sounds
        // For now, we only store it and use default system sound for OS notifications
      }

      // Prepare trigger based on repeat option
      let trigger: Notifications.NotificationTriggerInput;

      if (options.repeat === 'daily') {
        // Daily repeat - schedule for specific time each day
        const hour = options.datetime.getHours();
        const minute = options.datetime.getMinutes();
        trigger = {
          hour,
          minute,
          repeats: true,
        };
      } else if (options.repeat === 'weekly') {
        // Weekly repeat - schedule for specific day and time each week
        const weekday = options.datetime.getDay();
        const hour = options.datetime.getHours();
        const minute = options.datetime.getMinutes();
        trigger = {
          weekday,
          hour,
          minute,
          repeats: true,
        };
      } else {
        // One-time notification
        trigger = {
          date: options.datetime,
        };
      }

      // Schedule the notification with default system sound (safe for Expo Go and standalone builds)
      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: options.title,
          body: options.body,
          sound: 'default', // Always use default system sound - prevents runtime errors
          data: {
            ...options.data,
            soundKey: options.soundKey, // Store user's sound preference in notification data
          },
          ...(Platform.OS === 'android' && {
            channelId: ANDROID_CHANNEL_ID, // Use our high-importance channel
          }),
        },
        trigger,
      });

      console.log(`✅ NotificationsService: Scheduled notification ${notificationId}`);
      return notificationId;
    } catch (error) {
      console.error('NotificationsService: Failed to schedule notification', error);
      throw error;
    }
  }

  /**
   * Cancel a specific notification by ID
   * @param notificationId - ID of the notification to cancel
   */
  async cancelNotification(notificationId: string): Promise<void> {
    try {
      if (!Device.isDevice) {
        console.warn('⚠️ NotificationsService: Cannot cancel - unsupported device');
        return;
      }

      await Notifications.cancelScheduledNotificationAsync(notificationId);
      console.log(`✅ NotificationsService: Cancelled notification ${notificationId}`);
    } catch (error) {
      console.error('NotificationsService: Failed to cancel notification', error);
    }
  }

  /**
   * Cancel all scheduled notifications
   */
  async cancelAllNotifications(): Promise<void> {
    try {
      if (!Device.isDevice) {
        console.warn('⚠️ NotificationsService: Cannot cancel all - unsupported device');
        return;
      }

      await Notifications.cancelAllScheduledNotificationsAsync();
      console.log('✅ NotificationsService: Cancelled all notifications');
    } catch (error) {
      console.error('NotificationsService: Failed to cancel all notifications', error);
    }
  }

  /**
   * Get all pending (scheduled) notifications
   * @returns Promise<Notifications.NotificationRequest[]> - Array of pending notifications
   */
  async getPendingNotifications(): Promise<Notifications.NotificationRequest[]> {
    try {
      if (!Device.isDevice) {
        console.warn('⚠️ NotificationsService: Cannot get pending - unsupported device');
        return [];
      }

      const notifications = await Notifications.getAllScheduledNotificationsAsync();
      console.log(`✅ NotificationsService: Found ${notifications.length} pending notifications`);
      return notifications;
    } catch (error) {
      console.error('NotificationsService: Failed to get pending notifications', error);
      return [];
    }
  }

  /**
   * Get the current permission status without requesting
   * @returns Promise<NotificationPermissionStatus> - Current permission status
   */
  async getPermissionStatus(): Promise<NotificationPermissionStatus> {
    try {
      if (!Device.isDevice) {
        return {
          granted: false,
          canAskAgain: false,
          status: 'unsupported',
        };
      }

      const { status } = await Notifications.getPermissionsAsync();
      const granted = status === 'granted';
      const canAskAgain = status !== 'denied';

      // Initialize lastPermissionStatus if not set
      if (this.lastPermissionStatus === null) {
        this.lastPermissionStatus = status;
      }

      return {
        granted,
        canAskAgain,
        status,
      };
    } catch (error) {
      console.error('NotificationsService: Failed to get permission status', error);
      return {
        granted: false,
        canAskAgain: false,
        status: 'error',
      };
    }
  }

  /**
   * Check if notifications are supported on this device
   * @returns boolean - True if notifications are supported
   */
  isSupported(): boolean {
    return Device.isDevice;
  }

  /**
   * Set callback for handling missed notifications
   * @param callback - Function to call when a missed notification is received
   */
  setMissedNotificationCallback(callback: (data: any) => void): void {
    this.missedNotificationCallback = callback;
  }
}

// Export singleton instance
export const notificationsService = new NotificationsService();

// Export convenience functions for easier usage
export const requestPermissions = () => notificationsService.requestPermissions();
export const scheduleNotification = (options: NotificationScheduleOptions) => 
  notificationsService.scheduleNotification(options);
export const cancelNotification = (notificationId: string) => 
  notificationsService.cancelNotification(notificationId);
export const cancelAllNotifications = () => notificationsService.cancelAllNotifications();
export const getPendingNotifications = () => notificationsService.getPendingNotifications();
export const getPermissionStatus = () => notificationsService.getPermissionStatus();
export const isSupported = () => notificationsService.isSupported();
export const setMissedNotificationCallback = (callback: (data: any) => void) => 
  notificationsService.setMissedNotificationCallback(callback);

export default notificationsService;
