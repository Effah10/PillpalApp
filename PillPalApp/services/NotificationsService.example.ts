/**
 * NotificationsService Usage Examples
 * 
 * This file demonstrates how to use the NotificationsService in your PillPal app.
 * Copy and adapt these examples for your specific use cases.
 */

import {
    cancelAllNotifications,
    cancelNotification,
    getPendingNotifications,
    NotificationScheduleOptions,
    notificationsService,
    requestPermissions,
    scheduleNotification
} from './NotificationsService';

// Example 1: Initialize and request permissions
export async function initializeNotifications() {
  try {
    // Check if notifications are supported
    if (!notificationsService.isSupported()) {
      console.log('Notifications not supported on this device');
      return false;
    }

    // Request permissions
    const permissionStatus = await requestPermissions();
    
    if (permissionStatus.granted) {
      console.log('Notification permissions granted!');
      return true;
    } else {
      console.log('Notification permissions denied');
      return false;
    }
  } catch (error) {
    console.error('Failed to initialize notifications:', error);
    return false;
  }
}

// Example 2: Schedule a medication reminder
export async function scheduleMedicationReminder(
  medicationName: string, 
  dosage: string, 
  scheduledTime: Date
) {
  try {
    const options: NotificationScheduleOptions = {
      title: '💊 Medication Reminder',
      body: `Time to take ${dosage} of ${medicationName}`,
      datetime: scheduledTime,
      repeat: 'daily', // Repeat daily at the same time
      data: {
        type: 'medication',
        medicationName,
        dosage,
      },
    };

    const notificationId = await scheduleNotification(options);
    console.log(`Scheduled medication reminder: ${notificationId}`);
    return notificationId;
  } catch (error) {
    console.error('Failed to schedule medication reminder:', error);
    throw error;
  }
}

// Example 3: Schedule an appointment reminder
export async function scheduleAppointmentReminder(
  appointmentTitle: string,
  appointmentTime: Date,
  reminderMinutesBefore: number = 30
) {
  try {
    // Calculate reminder time (30 minutes before appointment)
    const reminderTime = new Date(appointmentTime.getTime() - (reminderMinutesBefore * 60 * 1000));
    
    const options: NotificationScheduleOptions = {
      title: '📅 Appointment Reminder',
      body: `${appointmentTitle} in ${reminderMinutesBefore} minutes`,
      datetime: reminderTime,
      repeat: 'none', // One-time reminder
      data: {
        type: 'appointment',
        appointmentTitle,
        appointmentTime: appointmentTime.toISOString(),
      },
    };

    const notificationId = await scheduleNotification(options);
    console.log(`Scheduled appointment reminder: ${notificationId}`);
    return notificationId;
  } catch (error) {
    console.error('Failed to schedule appointment reminder:', error);
    throw error;
  }
}

// Example 4: Cancel a specific notification
export async function cancelMedicationReminder(notificationId: string) {
  try {
    await cancelNotification(notificationId);
    console.log(`Cancelled notification: ${notificationId}`);
  } catch (error) {
    console.error('Failed to cancel notification:', error);
  }
}

// Example 5: Get all pending notifications
export async function listPendingNotifications() {
  try {
    const pendingNotifications = await getPendingNotifications();
    
    console.log(`Found ${pendingNotifications.length} pending notifications:`);
    pendingNotifications.forEach((notification, index) => {
      console.log(`${index + 1}. ${notification.content.title} - ${notification.content.body}`);
    });
    
    return pendingNotifications;
  } catch (error) {
    console.error('Failed to get pending notifications:', error);
    return [];
  }
}

// Example 6: Clear all notifications (useful for app reset)
export async function clearAllNotifications() {
  try {
    await cancelAllNotifications();
    console.log('All notifications cleared');
  } catch (error) {
    console.error('Failed to clear all notifications:', error);
  }
}

// Example 7: Schedule multiple medication reminders for different times
export async function scheduleMultipleMedicationReminders(
  medicationName: string,
  dosage: string,
  times: string[] // Array of time strings like ["08:00", "14:00", "20:00"]
) {
  try {
    const notificationIds: string[] = [];
    
    for (const timeString of times) {
      const [hours, minutes] = timeString.split(':').map(Number);
      const scheduledTime = new Date();
      scheduledTime.setHours(hours, minutes, 0, 0);
      
      const options: NotificationScheduleOptions = {
        title: '💊 Medication Reminder',
        body: `Time to take ${dosage} of ${medicationName}`,
        datetime: scheduledTime,
        repeat: 'daily',
        data: {
          type: 'medication',
          medicationName,
          dosage,
          time: timeString,
        },
      };
      
      const notificationId = await scheduleNotification(options);
      notificationIds.push(notificationId);
    }
    
    console.log(`Scheduled ${notificationIds.length} medication reminders`);
    return notificationIds;
  } catch (error) {
    console.error('Failed to schedule multiple medication reminders:', error);
    throw error;
  }
}

// Example 8: Integration with your existing medication/appointment data
export async function syncNotificationsWithData(
  medications: any[],
  appointments: any[]
) {
  try {
    // Clear existing notifications
    await clearAllNotifications();
    
    // Schedule medication reminders
    for (const medication of medications) {
      if (medication.times && Array.isArray(medication.times)) {
        for (const timeString of medication.times) {
          const [hours, minutes] = timeString.split(':').map(Number);
          const scheduledTime = new Date();
          scheduledTime.setHours(hours, minutes, 0, 0);
          
          await scheduleMedicationReminder(
            medication.name,
            medication.dosage || '1 dose',
            scheduledTime
          );
        }
      }
    }
    
    // Schedule appointment reminders
    for (const appointment of appointments) {
      if (appointment.status === 'upcoming') {
        const appointmentTime = new Date(appointment.dateTime);
        await scheduleAppointmentReminder(
          appointment.title,
          appointmentTime,
          30 // 30 minutes before
        );
      }
    }
    
    console.log('Notifications synced with app data');
  } catch (error) {
    console.error('Failed to sync notifications:', error);
  }
}
