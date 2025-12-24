import { Theme } from '@/constants/Theme';
import { useData } from '@/context/DataContext';
import { useNotifications } from '@/context/NotificationContext';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    Alert,
    Modal,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

interface NotificationSettingsModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function NotificationSettingsModal({ visible, onClose }: NotificationSettingsModalProps) {
  const { state, updateGlobalNotificationSettings } = useData();
  const { requestPermissions } = useNotifications();

  const handleMedicationRemindersToggle = async (value: boolean) => {
    try {
      await updateGlobalNotificationSettings(
        value,
        state.globalNotificationSettings.appointmentReminders
      );
    } catch (error) {
      console.error('Error updating medication reminders setting:', error);
    }
  };

  const handleAppointmentRemindersToggle = async (value: boolean) => {
    try {
      await updateGlobalNotificationSettings(
        state.globalNotificationSettings.medicationReminders,
        value
      );
    } catch (error) {
      console.error('Error updating appointment reminders setting:', error);
    }
  };

  const handleSave = async () => {
    onClose();
  };

  const handleRequestPermissions = async () => {
    try {
      const granted = await requestPermissions();
      if (granted) {
        Alert.alert(
          'Permissions Granted',
          'Notification permissions have been granted. You can now receive medication and appointment reminders.',
          [{ text: 'OK' }]
        );
      } else {
        Alert.alert(
          'Permissions Denied',
          'Notification permissions were denied. You can enable them later in your device settings.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Error requesting permissions:', error);
      Alert.alert(
        'Error',
        'Failed to request notification permissions. Please try again.',
        [{ text: 'OK' }]
      );
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Notification Settings</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color={Theme.colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={styles.description}>
            Enable or disable various app notifications.
          </Text>

          {/* Permission Status Notice */}
          {!state.notificationPermissions.granted && (
            <View style={styles.permissionNotice}>
              <View style={styles.permissionNoticeHeader}>
                <Ionicons name="warning" size={20} color={Theme.colors.warning} />
                <Text style={styles.permissionNoticeTitle}>Notifications Disabled</Text>
              </View>
              <Text style={styles.permissionNoticeText}>
                {state.notificationPermissions.status === 'denied' 
                  ? 'Notification permissions have been denied. To receive medication and appointment reminders, please enable notifications in your device settings.'
                  : 'Notification permissions are required to receive medication and appointment reminders.'
                }
              </Text>
              {state.notificationPermissions.canAskAgain && (
                <TouchableOpacity 
                  style={styles.permissionButton} 
                  onPress={handleRequestPermissions}
                >
                  <Text style={styles.permissionButtonText}>Enable Notifications</Text>
                </TouchableOpacity>
              )}
            </View>
          )}

          <View style={styles.settingsCard}>
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={styles.settingIconContainer}>
                  <Ionicons name="medical-outline" size={24} color={Theme.colors.primary} />
                </View>
                <View style={styles.settingTextContainer}>
                  <Text style={styles.settingTitle}>Medication Reminders</Text>
                  <Text style={styles.settingSubtitle}>Get notified about medication times</Text>
                </View>
              </View>
              <View style={styles.toggleContainer}>
                <Text style={[styles.toggleLabel, state.globalNotificationSettings.medicationReminders && styles.toggleLabelActive]}>
                  {state.globalNotificationSettings.medicationReminders ? 'ON' : 'OFF'}
                </Text>
                <Switch
                  value={state.globalNotificationSettings.medicationReminders}
                  onValueChange={handleMedicationRemindersToggle}
                  trackColor={{ false: Theme.colors.borderLight, true: Theme.colors.primary }}
                  thumbColor={Theme.colors.white}
                />
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={styles.settingIconContainer}>
                  <Ionicons name="calendar-outline" size={24} color={Theme.colors.primary} />
                </View>
                <View style={styles.settingTextContainer}>
                  <Text style={styles.settingTitle}>Appointment Reminders</Text>
                  <Text style={styles.settingSubtitle}>Get notified about upcoming appointments</Text>
                </View>
              </View>
              <View style={styles.toggleContainer}>
                <Text style={[styles.toggleLabel, state.globalNotificationSettings.appointmentReminders && styles.toggleLabelActive]}>
                  {state.globalNotificationSettings.appointmentReminders ? 'ON' : 'OFF'}
                </Text>
                <Switch
                  value={state.globalNotificationSettings.appointmentReminders}
                  onValueChange={handleAppointmentRemindersToggle}
                  trackColor={{ false: Theme.colors.borderLight, true: Theme.colors.primary }}
                  thumbColor={Theme.colors.white}
                />
              </View>
            </View>
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Settings</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
    backgroundColor: Theme.colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.borderLight,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Theme.colors.text,
  },
  closeButton: {
    padding: Theme.spacing.sm,
  },
  content: {
    flex: 1,
    paddingHorizontal: Theme.spacing.lg,
    paddingTop: Theme.spacing.lg,
  },
  description: {
    fontSize: 16,
    color: Theme.colors.textSecondary,
    marginBottom: Theme.spacing.lg,
    lineHeight: 22,
  },
  settingsCard: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    ...Theme.shadows.small,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Theme.spacing.lg,
    minHeight: 44,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: 4,
  },
  settingSubtitle: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    lineHeight: 18,
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.textSecondary,
    marginRight: Theme.spacing.sm,
  },
  toggleLabelActive: {
    color: Theme.colors.primary,
  },
  divider: {
    height: 1,
    backgroundColor: Theme.colors.borderLight,
    marginLeft: 60,
  },
  saveButton: {
    backgroundColor: Theme.colors.primary,
    borderRadius: Theme.borderRadius.lg,
    paddingVertical: Theme.spacing.lg,
    marginTop: Theme.spacing.xl,
    ...Theme.shadows.medium,
  },
  saveButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: Theme.colors.white,
    textAlign: 'center',
  },
  // Permission notice styles
  permissionNotice: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.lg,
    borderLeftWidth: 4,
    borderLeftColor: Theme.colors.warning,
    ...Theme.shadows.small,
  },
  permissionNoticeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.sm,
  },
  permissionNoticeTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text,
    marginLeft: Theme.spacing.sm,
  },
  permissionNoticeText: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    lineHeight: 20,
    marginBottom: Theme.spacing.md,
  },
  permissionButton: {
    backgroundColor: Theme.colors.primary,
    borderRadius: Theme.borderRadius.md,
    paddingVertical: Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.md,
    alignSelf: 'flex-start',
  },
  permissionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Theme.colors.white,
  },
});
