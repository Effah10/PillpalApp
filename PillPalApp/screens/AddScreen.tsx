import { Theme } from '@/constants/Theme';
import { useData } from '@/context/DataContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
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

export default function AddScreen() {
  const router = useRouter();
  const { addMedication, addAppointment } = useData();
  
  // Request notification permissions on mount
  // Notification permissions removed for now
  // useEffect(() => {
  //   NotificationService.requestPermissions();
  // }, []);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    type: 'Pill',
    date: new Date(),
    times: [] as string[],
    repeatReminder: false,
  });

  // Modal states
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [showSoundDropdown, setShowSoundDropdown] = useState(false);

  // Audio state - no longer needed with expo-audio

  const typeOptions = [
    { label: 'Pill', icon: 'medical', value: 'Pill' },
    { label: 'Capsule', icon: 'ellipse', value: 'Capsule' },
    { label: 'Syrup', icon: 'wine', value: 'Syrup' },
    { label: 'Injection', icon: 'medical', value: 'Injection' },
    { label: 'Appointment', icon: 'calendar', value: 'Appointment' },
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleDateConfirm = (date: Date) => {
    handleInputChange('date', date);
    setShowDatePicker(false);
  };

  const handleTimeConfirm = (time: Date) => {
    const timeString = time.toTimeString().slice(0, 5); // HH:MM format
    if (!formData.times.includes(timeString)) {
      handleInputChange('times', [...formData.times, timeString]);
    }
    setShowTimePicker(false);
  };

  const removeTime = (timeToRemove: string) => {
    handleInputChange('times', formData.times.filter(time => time !== timeToRemove));
  };


  const handleSave = () => {
    if (!formData.name.trim()) {
      Alert.alert('Error', 'Please enter a name for the medication/appointment');
      return;
    }

    if (formData.type !== 'Appointment' && formData.times.length === 0) {
      Alert.alert('Error', 'Please add at least one time for the medication');
      return;
    }

    if (formData.type === 'Appointment') {
      // Create appointment
      const appointmentData = {
        title: formData.name,
        dateTime: new Date(formData.date).toISOString(),
        status: 'upcoming' as const,
      };
      addAppointment(appointmentData);
      
      // Notification scheduling removed for now
      // setTimeout(() => {
      //   NotificationService.scheduleAppointmentReminder(
      //     'temp-appointment-id',
      //     formData.name,
      //     new Date(formData.date)
      //   );
      // }, 100);
    } else {
      // Create medication
      const medicationData = {
        name: formData.name,
        dosage: formData.dosage,
        frequency: 'Once per day', // Default frequency
        type: formData.type as 'Pill' | 'Capsule' | 'Syrup' | 'Injection',
        date: formData.date.toISOString().split('T')[0], // YYYY-MM-DD format
        times: formData.times,
        soundKey: 'default', // Temporary default value
        takenByTime: formData.times.reduce((acc, time) => {
          acc[time] = false;
          return acc;
        }, {} as Record<string, boolean>),
        missedTimes: formData.times.reduce((acc, time) => {
          acc[time] = false;
          return acc;
        }, {} as Record<string, boolean>),
        refillTracking: false,
        totalQuantity: undefined,
        remainingQuantity: undefined,
        unit: 'tablets',
        mealOption: 'Never mind' as 'Before meal' | 'After meal' | 'With meal' | 'Never mind',
        notificationsEnabled: true,
        reminderSound: 'Default',
      };
      addMedication(medicationData);
      
      // Notification scheduling removed for now
      // setTimeout(() => {
      //   formData.times.forEach(time => {
      //     NotificationService.scheduleMedicationReminder(
      //       'temp-medication-id',
      //       formData.name,
      //       time,
      //       formData.date
      //     );
      //   });
      // }, 100);
    }

    Alert.alert(
      'Success',
      `${formData.type === 'Appointment' ? 'Appointment' : 'Medication'} saved • Home updated`,
      [
        {
          text: 'OK',
          onPress: () => {
            // Use setTimeout to ensure navigation happens after alert is dismissed
            setTimeout(() => {
              router.back();
            }, 100);
          },
        },
      ]
    );
  };

  const renderMedicationIcon = (type: string) => {
    switch (type) {
      case 'Pill':
        return (
          <View style={styles.medicationIcon}>
            <View style={styles.roundPill}>
              <View style={styles.pillGloss} />
            </View>
          </View>
        );
      case 'Capsule':
        return (
          <View style={styles.medicationIcon}>
            <View style={styles.bicoloredCapsule}>
              <View style={styles.capsuleTopHalf} />
              <View style={styles.capsuleBottomHalf} />
            </View>
          </View>
        );
      case 'Syrup':
        return (
          <View style={styles.medicationIcon}>
            <View style={styles.syrupBottle}>
              <View style={styles.bottleNeck} />
              <View style={styles.bottleBody} />
            </View>
          </View>
        );
      case 'Injection':
        return (
          <View style={styles.medicationIcon}>
            <Ionicons name="medical" size={32} color={Theme.colors.primary} />
          </View>
        );
      case 'Appointment':
        return (
          <View style={styles.medicationIcon}>
            <Ionicons name="calendar" size={32} color={Theme.colors.primary} />
          </View>
        );
      default:
        return null;
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color={Theme.colors.text} />
            </TouchableOpacity>
            <Text style={styles.title}>Add Medication / Appointment</Text>
            <View style={styles.placeholder} />
          </View>

          {/* Form Container */}
          <View style={styles.formContainer}>
            {/* Name Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Name *</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Enter medication or appointment name"
                value={formData.name}
                onChangeText={(text) => handleInputChange('name', text)}
                placeholderTextColor={Theme.colors.textSecondary}
              />
            </View>

            {/* Dosage Input (only for medications) */}
            {formData.type !== 'Appointment' && (
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Dosage</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="e.g., 250mg, 1 tablet"
                  value={formData.dosage}
                  onChangeText={(text) => handleInputChange('dosage', text)}
                  placeholderTextColor={Theme.colors.textSecondary}
                />
              </View>
            )}


            {/* Type Dropdown with Icon */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Type</Text>
              <View style={styles.typeContainer}>
                <TouchableOpacity
                  style={styles.typeDropdownButton}
                  onPress={() => setShowTypeDropdown(!showTypeDropdown)}
                >
                  <View style={styles.typeDropdownContent}>
                    {renderMedicationIcon(formData.type)}
                    <Text style={styles.typeDropdownText}>{formData.type}</Text>
                    <Ionicons name="chevron-down" size={20} color={Theme.colors.textSecondary} />
                  </View>
                </TouchableOpacity>
                {showTypeDropdown && (
                  <View style={styles.typeDropdown}>
                    {typeOptions.map((option) => (
                      <TouchableOpacity
                        key={option.value}
                        style={styles.typeDropdownItem}
                        onPress={() => {
                          handleInputChange('type', option.value);
                          setShowTypeDropdown(false);
                        }}
                      >
                        <View style={styles.typeDropdownItemContent}>
                          {renderMedicationIcon(option.value)}
                          <Text style={styles.typeDropdownItemText}>{option.label}</Text>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            </View>

            {/* Date Picker */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Date</Text>
              <TouchableOpacity 
                style={styles.dateTimeButton}
                onPress={() => setShowDatePicker(true)}
              >
                <Ionicons name="calendar" size={20} color={Theme.colors.primary} />
                <Text style={styles.dateTimeText}>{formatDate(formData.date)}</Text>
              </TouchableOpacity>
            </View>

            {/* Time Picker (only for medications) */}
            {formData.type !== 'Appointment' && (
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Times *</Text>
                <View style={styles.timesContainer}>
                  {formData.times.map((time, index) => (
                    <View key={index} style={styles.timePill}>
                      <Text style={styles.timePillText}>{formatTime(time)}</Text>
                      <TouchableOpacity onPress={() => removeTime(time)}>
                        <Ionicons name="close-circle" size={20} color={Theme.colors.textSecondary} />
                      </TouchableOpacity>
                    </View>
                  ))}
                  <TouchableOpacity 
                    style={styles.addTimeButton}
                    onPress={() => setShowTimePicker(true)}
                  >
                    <Ionicons name="add" size={20} color={Theme.colors.primary} />
                    <Text style={styles.addTimeText}>Add time</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}


            {/* Repeat Reminder Toggle */}
            <View style={styles.inputContainer}>
              <View style={styles.toggleContainer}>
                <Text style={styles.label}>Repeat Reminder</Text>
                <TouchableOpacity
                  style={[
                    styles.toggle,
                    formData.repeatReminder && styles.toggleActive
                  ]}
                  onPress={() => handleInputChange('repeatReminder', !formData.repeatReminder)}
                >
                  <View style={[
                    styles.toggleThumb,
                    formData.repeatReminder && styles.toggleThumbActive
                  ]} />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Save Button */}
          <View style={styles.saveButtonContainer}>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>Save</Text>
            </TouchableOpacity>
      </View>
        </ScrollView>

        {/* Date Picker Modal */}
        <DateTimePickerModal
          isVisible={showDatePicker}
          mode="date"
          onConfirm={handleDateConfirm}
          onCancel={() => setShowDatePicker(false)}
          minimumDate={new Date()}
        />

        {/* Time Picker Modal */}
        <DateTimePickerModal
          isVisible={showTimePicker}
          mode="time"
          onConfirm={handleTimeConfirm}
          onCancel={() => setShowTimePicker(false)}
        />
    </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.backgroundWarm,
    width: '100%',
  },
  safeArea: {
    flex: 1,
    width: '100%',
  },
  scrollView: {
    flex: 1,
    width: '100%',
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
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: Theme.colors.text,
    textAlign: 'center',
  },
  placeholder: {
    width: 40,
  },
  formContainer: {
    padding: Theme.spacing.lg,
  },
  inputContainer: {
    marginBottom: Theme.spacing.lg,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.sm,
  },
  textInput: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.xxl,
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
    fontSize: 16,
    color: Theme.colors.text,
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
  },
  dropdownButton: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.xxl,
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
  },
  dropdownText: {
    fontSize: 16,
    color: Theme.colors.text,
  },
  dropdown: {
    backgroundColor: Theme.colors.background,
    borderRadius: Theme.borderRadius.lg,
    marginTop: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dropdownItem: {
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.borderLight,
  },
  dropdownItemText: {
    fontSize: 16,
    color: Theme.colors.text,
  },
  typeContainer: {
    position: 'relative',
  },
  typeDropdownButton: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.xxl,
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
  },
  typeDropdownContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
  },
  typeDropdownText: {
    fontSize: 16,
    color: Theme.colors.text,
    marginLeft: Theme.spacing.md,
    flex: 1,
  },
  typeDropdown: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: Theme.colors.background,
    borderRadius: Theme.borderRadius.lg,
    marginTop: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 1000,
  },
  typeDropdownItem: {
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.borderLight,
  },
  typeDropdownItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeDropdownItemText: {
    fontSize: 16,
    color: Theme.colors.text,
    marginLeft: Theme.spacing.md,
  },
  medicationIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  roundPill: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFB74D',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },
  pillGloss: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    position: 'absolute',
    top: 4,
    left: 6,
  },
  bicoloredCapsule: {
    width: 45,
    height: 22,
    flexDirection: 'row',
    borderRadius: 11,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },
  capsuleTopHalf: {
    width: 22.5,
    height: 22,
    backgroundColor: '#4FC3F7',
    borderRadius: 11,
  },
  capsuleBottomHalf: {
    width: 22.5,
    height: 22,
    backgroundColor: '#FFFFFF',
    borderRadius: 11,
    marginLeft: -1,
  },
  syrupBottle: {
    width: 24,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottleNeck: {
    width: 8,
    height: 8,
    backgroundColor: Theme.colors.primary,
    borderRadius: 4,
  },
  bottleBody: {
    width: 20,
    height: 24,
    backgroundColor: Theme.colors.primary,
    borderRadius: 10,
    marginTop: -2,
  },
  dateTimeButton: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.xxl,
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
  },
  dateTimeText: {
    fontSize: 16,
    color: Theme.colors.text,
    marginLeft: Theme.spacing.sm,
  },
  timesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Theme.spacing.sm,
  },
  timePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.primary,
    borderRadius: 20,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    marginRight: Theme.spacing.sm,
    marginBottom: Theme.spacing.sm,
  },
  timePillText: {
    fontSize: 14,
    color: Theme.colors.white,
    marginRight: Theme.spacing.xs,
  },
  addTimeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: 20,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
    borderStyle: 'dashed',
  },
  addTimeText: {
    fontSize: 14,
    color: Theme.colors.primary,
    marginLeft: Theme.spacing.xs,
    fontWeight: '500',
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  saveButtonContainer: {
    padding: Theme.spacing.lg,
    paddingBottom: Theme.spacing.xl,
  },
  saveButton: {
    backgroundColor: Theme.colors.primary,
    borderRadius: Theme.borderRadius.xxl,
    paddingVertical: Theme.spacing.lg,
    alignItems: 'center',
    shadowColor: Theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  saveButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: Theme.colors.white,
  },
});