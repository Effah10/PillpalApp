import { Theme } from '@/constants/Theme';
import { useData } from '@/context/DataContext';
import { useFontSize } from '@/context/FontSizeContext';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import SoundPreview from '@/components/SoundPreview';

export default function AddAppointmentScreen() {
  const router = useRouter();
  const { addAppointment, updateAppointment, state } = useData();
  const { getFontSize } = useFontSize();
  const { edit, id } = useLocalSearchParams();
  const isEditMode = edit === 'true' && id;
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    date: new Date(),
    time: new Date(),
    repeatReminder: false,
    soundKey: 'alarm-327234',
    notificationsEnabled: true,
  });

  // Modal states
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);


  // Pre-fill form when in edit mode
  useEffect(() => {
    if (isEditMode && id) {
      const appointment = state.appointments.find(apt => apt.id === id);
      if (appointment) {
        const appointmentDate = new Date(appointment.dateTime);
        setFormData({
          name: appointment.title,
          date: appointmentDate,
          time: appointmentDate,
          repeatReminder: false, // Default value since this field doesn't exist in appointment data
          soundKey: 'alarm-327234', // Default value since this field doesn't exist in appointment data
          notificationsEnabled: appointment.notificationsEnabled !== undefined ? appointment.notificationsEnabled : true,
        });
      }
    }
  }, [isEditMode, id, state.appointments]);

  const handleSave = async () => {
    if (!formData.name.trim()) {
      Alert.alert('Error', 'Please enter an appointment name');
      return;
    }

    // Create appointment data
    const appointmentData = {
      title: formData.name,
      dateTime: new Date(
        formData.date.getFullYear(),
        formData.date.getMonth(),
        formData.date.getDate(),
        formData.time.getHours(),
        formData.time.getMinutes()
      ).toISOString(),
      status: 'upcoming' as const,
      notificationsEnabled: formData.notificationsEnabled,
      soundKey: formData.soundKey,
    };

    if (isEditMode && id) {
      // Update existing appointment
      const existingAppointment = state.appointments.find(apt => apt.id === id);
      const updatedAppointment = {
        ...appointmentData,
        id: id as string,
        // Preserve existing status and notification IDs
        status: existingAppointment?.status || 'upcoming',
        notificationIds: existingAppointment?.notificationIds || [],
      };
      updateAppointment(updatedAppointment);
      
      Alert.alert(
        'Success',
        'Appointment updated • Home updated',
        [
          {
            text: 'OK',
            onPress: () => {
              setTimeout(() => {
                router.back();
              }, 100);
            },
          },
        ]
      );
    } else {
      // Add new appointment
      try {
        await addAppointment(appointmentData);
        
        Alert.alert(
          'Success',
          'Appointment saved • Home updated',
          [
            {
              text: 'OK',
              onPress: () => {
                setTimeout(() => {
                  router.back();
                }, 100);
              },
            },
          ]
        );
      } catch (error) {
        console.error('Error saving appointment:', error);
        Alert.alert(
          'Error',
          'Failed to save appointment. Please try again.',
          [{ text: 'OK' }]
        );
      }
    }
  };

  const handleDateChange = (date: Date) => {
    setFormData(prev => ({ ...prev, date }));
    setShowDatePicker(false);
  };

  const handleTimeChange = (time: Date) => {
    setFormData(prev => ({ ...prev, time }));
    setShowTimePicker(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {isEditMode ? 'Edit Appointment' : 'Add Appointment'}
        </Text>
        {isEditMode ? (
          <TouchableOpacity style={styles.headerUpdateButton} onPress={handleSave}>
            <Text style={styles.headerUpdateButtonText}>Update</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.placeholder} />
        )}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Appointment Name */}
        <View style={styles.section}>
          <Text style={styles.label}>Appointment Name *</Text>
          <TextInput
            style={styles.textInput}
            value={formData.name}
            onChangeText={(text) => setFormData(prev => ({ ...prev, name: text }))}
            placeholder="Enter appointment name"
            placeholderTextColor={Theme.colors.textSecondary}
          />
        </View>

        {/* Date */}
        <View style={styles.section}>
          <Text style={styles.label}>Date *</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setShowDatePicker(true)}
          >
            <View style={styles.dropdownContent}>
              <Ionicons name="calendar" size={20} color={Theme.colors.primary} />
              <Text style={styles.dropdownText}>
                {formData.date.toLocaleDateString()}
              </Text>
            </View>
            <Ionicons name="chevron-down" size={20} color={Theme.colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Time */}
        <View style={styles.section}>
          <Text style={styles.label}>Time *</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setShowTimePicker(true)}
          >
            <View style={styles.dropdownContent}>
              <Ionicons name="time" size={20} color={Theme.colors.primary} />
              <Text style={styles.dropdownText}>
                {formData.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </Text>
            </View>
            <Ionicons name="chevron-down" size={20} color={Theme.colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Reminder Toggle */}
        <View style={styles.section}>
          <View style={styles.toggleContainer}>
            <View style={styles.toggleContent}>
              <Ionicons name="notifications" size={20} color={Theme.colors.primary} />
              <Text style={styles.toggleLabel}>Reminder</Text>
            </View>
            <TouchableOpacity
              style={[
                styles.toggle,
                formData.repeatReminder && styles.toggleActive,
              ]}
              onPress={() => setFormData(prev => ({ ...prev, repeatReminder: !prev.repeatReminder }))}
            >
              <View
                style={[
                  styles.toggleThumb,
                  formData.repeatReminder && styles.toggleThumbActive,
                ]}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Reminder Sound */}
        {formData.repeatReminder && (
          <SoundPreview
            selectedKey={formData.soundKey}
            onSelect={(key) => setFormData(prev => ({ ...prev, soundKey: key }))}
          />
        )}

        {/* Save Button - Only show for new appointments */}
        {!isEditMode && (
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Appointment</Text>
          </TouchableOpacity>
        )}
      </ScrollView>

      {/* Date Picker Modal */}
      <DateTimePickerModal
        isVisible={showDatePicker}
        mode="date"
        onConfirm={handleDateChange}
        onCancel={() => setShowDatePicker(false)}
        minimumDate={new Date()}
      />

      {/* Time Picker Modal */}
      <DateTimePickerModal
        isVisible={showTimePicker}
        mode="time"
        onConfirm={handleTimeChange}
        onCancel={() => setShowTimePicker(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.backgroundWarm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
    backgroundColor: Theme.colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.borderLight,
  },
  backButton: {
    padding: Theme.spacing.sm,
  },
  headerTitle: {
    fontSize: Theme.typography.h3.fontSize,
    fontWeight: Theme.typography.h3.fontWeight,
    color: Theme.colors.text,
  },
  placeholder: {
    width: 40,
  },
  headerUpdateButton: {
    backgroundColor: Theme.colors.primary,
    borderRadius: Theme.borderRadius.md,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
  },
  headerUpdateButtonText: {
    fontSize: Theme.typography.body.fontSize,
    fontWeight: '600',
    color: Theme.colors.white,
  },
  content: {
    flex: 1,
    padding: Theme.spacing.lg,
  },
  section: {
    marginBottom: Theme.spacing.xl,
  },
  label: {
    fontSize: Theme.typography.bodyLarge.fontSize,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.sm,
  },
  textInput: {
    backgroundColor: Theme.colors.white,
    borderRadius: Theme.borderRadius.lg,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.md,
    fontSize: Theme.typography.body.fontSize,
    color: Theme.colors.text,
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
  },
  dropdown: {
    backgroundColor: Theme.colors.white,
    borderRadius: Theme.borderRadius.lg,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
  },
  dropdownContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dropdownText: {
    fontSize: Theme.typography.body.fontSize,
    color: Theme.colors.text,
    marginLeft: Theme.spacing.sm,
  },
  dropdownMenu: {
    backgroundColor: Theme.colors.white,
    borderRadius: Theme.borderRadius.lg,
    marginTop: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.borderLight,
  },
  dropdownItemText: {
    fontSize: Theme.typography.body.fontSize,
    color: Theme.colors.text,
    marginLeft: Theme.spacing.sm,
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Theme.colors.white,
    borderRadius: Theme.borderRadius.lg,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
  },
  toggleContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleLabel: {
    fontSize: Theme.typography.body.fontSize,
    color: Theme.colors.text,
    marginLeft: Theme.spacing.sm,
  },
  toggle: {
    width: 50,
    height: 30,
    borderRadius: 15,
    backgroundColor: Theme.colors.borderLight,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleActive: {
    backgroundColor: Theme.colors.primary,
  },
  toggleThumb: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Theme.colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  toggleThumbActive: {
    transform: [{ translateX: 20 }],
  },
  saveButton: {
    backgroundColor: Theme.colors.primary,
    borderRadius: Theme.borderRadius.xl,
    paddingVertical: Theme.spacing.lg,
    alignItems: 'center',
    marginTop: Theme.spacing.xl,
    marginBottom: Theme.spacing.xl,
  },
  saveButtonText: {
    fontSize: Theme.typography.buttonLarge.fontSize,
    fontWeight: Theme.typography.buttonLarge.fontWeight,
    color: Theme.colors.white,
  },
});
