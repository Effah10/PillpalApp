import { HomeMedicationIcon } from '@/components/HomeMedicationIcons';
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

export default function AddMedicationScreen() {
  const router = useRouter();
  const { addMedication, updateMedication, state } = useData();
  const { getFontSize } = useFontSize();
  const { edit, id } = useLocalSearchParams();
  const isEditMode = edit === 'true' && id;
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    type: 'Pill' as 'Pill' | 'Capsule' | 'Syrup' | 'Injection',
    date: new Date(),
    times: [] as string[],
    refillTracking: false,
    totalQuantity: 0,
    unit: 'tablets',
    mealOption: 'Never mind' as 'Before meal' | 'After meal' | 'With meal' | 'Never mind',
    notificationsEnabled: true,
    soundKey: 'alarm-327234',
  });

  // Modal states
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showUnitDropdown, setShowUnitDropdown] = useState(false);

  const typeOptions = [
    { label: 'Pill', icon: 'Pill', value: 'Pill', color: '#4A4A4A' },
    { label: 'Capsule', icon: 'Capsule', value: 'Capsule', color: '#4A4A4A' },
    { label: 'Syrup', icon: 'Syrup', value: 'Syrup', color: '#4A4A4A' },
    { label: 'Injection', icon: 'Injection', value: 'Injection', color: '#4A4A4A' },
  ];

  const unitOptions = [
    { label: 'tablets', value: 'tablets' },
    { label: 'capsules', value: 'capsules' },
    { label: 'ml', value: 'ml' },
    { label: 'mg', value: 'mg' },
    { label: 'doses', value: 'doses' },
  ];

  const mealOptions = [
    { label: 'Before meal', icon: 'restaurant', value: 'Before meal', color: '#FFB74D' },
    { label: 'After meal', icon: 'restaurant', value: 'After meal', color: '#81C784' },
    { label: 'With meal', icon: 'restaurant', value: 'With meal', color: '#64B5F6' },
    { label: 'Never mind', icon: 'close-circle', value: 'Never mind', color: '#BDBDBD' },
  ];


  // Pre-fill form when in edit mode
  useEffect(() => {
    if (isEditMode && id) {
      const medication = state.medications.find(med => med.id === id);
      if (medication) {
        setFormData({
          name: medication.name,
          dosage: medication.dosage,
          type: medication.type,
          date: new Date(medication.date),
          times: medication.times || [],
          refillTracking: medication.refillTracking || false,
          totalQuantity: medication.totalQuantity || 0,
          unit: medication.unit || 'tablets',
          mealOption: medication.mealOption || 'Never mind',
          notificationsEnabled: medication.notificationsEnabled !== undefined ? medication.notificationsEnabled : true,
          soundKey: medication.soundKey || 'alarm-327234',
        });
      }
    }
  }, [isEditMode, id, state.medications]);

  const handleSave = async () => {
    if (!formData.name.trim()) {
      Alert.alert('Error', 'Please enter a medication name');
      return;
    }
    if (!formData.dosage.trim()) {
      Alert.alert('Error', 'Please enter dosage information');
      return;
    }
    if (formData.times.length === 0) {
      Alert.alert('Error', 'Please add at least one time for the medication');
      return;
    }
    if (formData.refillTracking && formData.totalQuantity <= 0) {
      Alert.alert('Error', 'Please enter a valid quantity for refill tracking');
      return;
    }

    // Create medication data
    const medicationData = {
      name: formData.name,
      dosage: formData.dosage,
      frequency: 'Once per day', // Default frequency
      type: formData.type,
      date: formData.date.toISOString().split('T')[0],
      times: formData.times,
      soundKey: 'default',
      takenByTime: formData.times.reduce((acc, time) => {
        acc[time] = false;
        return acc;
      }, {} as Record<string, boolean>),
      missedTimes: formData.times.reduce((acc, time) => {
        acc[time] = false;
        return acc;
      }, {} as Record<string, boolean>),
      refillTracking: formData.refillTracking,
      totalQuantity: formData.refillTracking ? formData.totalQuantity : undefined,
      remainingQuantity: formData.refillTracking ? formData.totalQuantity : undefined,
      unit: formData.refillTracking ? formData.unit : undefined,
      mealOption: formData.mealOption,
      notificationsEnabled: formData.notificationsEnabled,
      soundKey: formData.soundKey,
    };

    if (isEditMode && id) {
      // Update existing medication
      const updatedMedication = {
        ...medicationData,
        id: id as string,
        // Preserve existing takenByTime and missedTimes data
        takenByTime: state.medications.find(med => med.id === id)?.takenByTime || medicationData.takenByTime,
        missedTimes: state.medications.find(med => med.id === id)?.missedTimes || medicationData.missedTimes,
      };
      updateMedication(updatedMedication);
      
      Alert.alert(
        'Success',
        'Medication updated • Home updated',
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
      // Add new medication
      try {
        await addMedication(medicationData);
        
        Alert.alert(
          'Success',
          'Medication saved • Home updated',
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
        console.error('Error saving medication:', error);
        Alert.alert(
          'Error',
          'Failed to save medication. Please try again.',
          [{ text: 'OK' }]
        );
      }
    }
  };

  const addTime = (time: Date) => {
    const timeString = time.toTimeString().slice(0, 5);
    if (!formData.times.includes(timeString)) {
      setFormData(prev => ({
        ...prev,
        times: [...prev.times, timeString].sort(),
      }));
    }
    setShowTimePicker(false);
  };

  const removeTime = (timeToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      times: prev.times.filter(time => time !== timeToRemove),
    }));
  };

  const getTypeIcon = (type: string) => {
    const option = typeOptions.find(opt => opt.value === type);
    return option?.icon || 'medical';
  };

  const getTypeColor = (type: string) => {
    const option = typeOptions.find(opt => opt.value === type);
    return option?.color || Theme.colors.primary;
  };

  const getMealIcon = (option: string) => {
    const mealOption = mealOptions.find(opt => opt.value === option);
    return mealOption?.icon || 'restaurant';
  };

  const getMealColor = (option: string) => {
    const mealOption = mealOptions.find(opt => opt.value === option);
    return mealOption?.color || Theme.colors.primary;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Theme.colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { fontSize: getFontSize(Theme.typography.h3.fontSize) }]}>
          {isEditMode ? 'Edit Medication' : 'Add Medication'}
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
        {/* Medication Type Selection */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { fontSize: getFontSize(Theme.typography.h4.fontSize) }]}>Choose type</Text>
          <View style={styles.typeContainer}>
            {typeOptions.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.typeOption,
                  formData.type === option.value && styles.typeOptionSelected,
                ]}
                onPress={() => setFormData(prev => ({ ...prev, type: option.value as any }))}
              >
                <View style={styles.typeIcon}>
                  <HomeMedicationIcon type={option.value as 'Pill' | 'Capsule' | 'Syrup' | 'Injection'} size={24} />
                </View>
                <Text style={[
                  styles.typeLabel,
                  formData.type === option.value && styles.typeLabelSelected
                ]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Medication Name */}
        <View style={styles.section}>
          <Text style={styles.label}>Name of medication *</Text>
          <TextInput
            style={styles.textInput}
            value={formData.name}
            onChangeText={(text) => setFormData(prev => ({ ...prev, name: text }))}
            placeholder="Name of medication"
            placeholderTextColor={Theme.colors.textSecondary}
          />
        </View>

        {/* Dosage */}
        <View style={styles.section}>
          <Text style={styles.label}>Dosage *</Text>
          <TextInput
            style={styles.textInput}
            value={formData.dosage}
            onChangeText={(text) => setFormData(prev => ({ ...prev, dosage: text }))}
            placeholder="e.g., 2 tablets, once per day"
            placeholderTextColor={Theme.colors.textSecondary}
          />
        </View>


        {/* Start Date */}
        <View style={styles.section}>
          <Text style={styles.label}>Start Date</Text>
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

        {/* Times */}
        <View style={styles.section}>
          <Text style={styles.label}>Reminder Times *</Text>
          <TouchableOpacity
            style={styles.addTimeButton}
            onPress={() => setShowTimePicker(true)}
          >
            <Ionicons name="add" size={20} color={Theme.colors.primary} />
            <Text style={styles.addTimeText}>Add Time</Text>
          </TouchableOpacity>
          
          {formData.times.map((time, index) => (
            <View key={index} style={styles.timeItem}>
              <View style={styles.timeContent}>
                <Ionicons name="time" size={20} color={Theme.colors.primary} />
                <Text style={styles.timeText}>{time}</Text>
              </View>
              <TouchableOpacity
                onPress={() => removeTime(time)}
                style={styles.removeTimeButton}
              >
                <Ionicons name="close" size={16} color={Theme.colors.error} />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Refill Tracking Toggle */}
        <View style={styles.section}>
          <View style={styles.toggleContainer}>
            <View style={styles.toggleContent}>
              <Ionicons name="refresh" size={20} color={Theme.colors.primary} />
              <Text style={styles.toggleLabel}>Refill Tracking</Text>
            </View>
            <TouchableOpacity
              style={[
                styles.toggle,
                formData.refillTracking && styles.toggleActive,
              ]}
              onPress={() => setFormData(prev => ({ ...prev, refillTracking: !prev.refillTracking }))}
            >
              <View
                style={[
                  styles.toggleThumb,
                  formData.refillTracking && styles.toggleThumbActive,
                ]}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Refill Quantity */}
        {formData.refillTracking && (
          <View style={styles.section}>
            <Text style={styles.label}>Total Quantity</Text>
            <View style={styles.quantityContainer}>
              <TextInput
                style={styles.quantityInput}
                value={formData.totalQuantity.toString()}
                onChangeText={(text) => setFormData(prev => ({ 
                  ...prev, 
                  totalQuantity: parseInt(text) || 0,
                  remainingQuantity: parseInt(text) || 0
                }))}
                placeholder="0"
                placeholderTextColor={Theme.colors.textSecondary}
                keyboardType="numeric"
              />
              <TouchableOpacity
                style={styles.unitDropdown}
                onPress={() => setShowUnitDropdown(!showUnitDropdown)}
              >
                <Text style={styles.unitText}>{formData.unit}</Text>
                <Ionicons name="chevron-down" size={16} color={Theme.colors.textSecondary} />
              </TouchableOpacity>
            </View>
            
            {showUnitDropdown && (
              <View style={styles.dropdownMenu}>
                {unitOptions.map((option) => (
                  <TouchableOpacity
                    key={option.value}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setFormData(prev => ({ ...prev, unit: option.value }));
                      setShowUnitDropdown(false);
                    }}
                  >
                    <Text style={styles.dropdownItemText}>{option.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        )}

        {/* Meal Options */}
        <View style={styles.section}>
          <Text style={styles.label}>Meal Option</Text>
          <View style={styles.mealContainer}>
            {mealOptions.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.mealOption,
                  formData.mealOption === option.value && styles.mealOptionSelected,
                ]}
                onPress={() => setFormData(prev => ({ ...prev, mealOption: option.value as any }))}
              >
                <View style={[
                  styles.mealIcon,
                  { backgroundColor: option.color },
                  formData.mealOption === option.value && styles.mealIconSelected
                ]}>
                  <Ionicons name={option.icon as any} size={20} color="white" />
                </View>
                <Text style={[
                  styles.mealLabel,
                  formData.mealOption === option.value && styles.mealLabelSelected
                ]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Notification Toggle */}
        <View style={styles.section}>
          <View style={styles.toggleContainer}>
            <View style={styles.toggleContent}>
              <Ionicons name="notifications" size={20} color={Theme.colors.primary} />
              <Text style={styles.toggleLabel}>Notifications</Text>
            </View>
            <TouchableOpacity
              style={[
                styles.toggle,
                formData.notificationsEnabled && styles.toggleActive,
              ]}
              onPress={() => setFormData(prev => ({ ...prev, notificationsEnabled: !prev.notificationsEnabled }))}
            >
              <View
                style={[
                  styles.toggleThumb,
                  formData.notificationsEnabled && styles.toggleThumbActive,
                ]}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Reminder Sound */}
        {formData.notificationsEnabled && (
          <SoundPreview
            selectedKey={formData.soundKey}
            onSelect={(key) => setFormData(prev => ({ ...prev, soundKey: key }))}
          />
        )}

        {/* Save Button - Only show for new medications */}
        {!isEditMode && (
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Medication</Text>
          </TouchableOpacity>
        )}
      </ScrollView>

      {/* Date Picker Modal */}
      <DateTimePickerModal
        isVisible={showDatePicker}
        mode="date"
        onConfirm={(date) => {
          setFormData(prev => ({ ...prev, date }));
          setShowDatePicker(false);
        }}
        onCancel={() => setShowDatePicker(false)}
        minimumDate={new Date()}
      />

      {/* Time Picker Modal */}
      <DateTimePickerModal
        isVisible={showTimePicker}
        mode="time"
        onConfirm={addTime}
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
  sectionTitle: {
    fontSize: Theme.typography.h4.fontSize,
    fontWeight: Theme.typography.h4.fontWeight,
    color: Theme.colors.text,
    marginBottom: Theme.spacing.md,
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
  typeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.sm,
  },
  typeOption: {
    alignItems: 'center',
    flex: 1,
    padding: Theme.spacing.sm,
  },
  typeOptionSelected: {
    backgroundColor: Theme.colors.white,
    borderRadius: Theme.borderRadius.md,
  },
  typeIcon: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.spacing.xs,
  },
  typeLabel: {
    fontSize: Theme.typography.caption.fontSize,
    color: Theme.colors.textSecondary,
    textAlign: 'center',
  },
  typeLabelSelected: {
    color: Theme.colors.text,
    fontWeight: '600',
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
  addTimeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.backgroundWarm,
    borderRadius: Theme.borderRadius.lg,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Theme.colors.primary,
    borderStyle: 'dashed',
  },
  addTimeText: {
    fontSize: Theme.typography.body.fontSize,
    color: Theme.colors.primary,
    marginLeft: Theme.spacing.sm,
    fontWeight: '500',
  },
  timeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Theme.colors.white,
    borderRadius: Theme.borderRadius.lg,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.md,
    marginTop: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
  },
  timeContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    fontSize: Theme.typography.body.fontSize,
    color: Theme.colors.text,
    marginLeft: Theme.spacing.sm,
  },
  removeTimeButton: {
    padding: Theme.spacing.xs,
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
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityInput: {
    flex: 1,
    backgroundColor: Theme.colors.white,
    borderRadius: Theme.borderRadius.lg,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.md,
    fontSize: Theme.typography.body.fontSize,
    color: Theme.colors.text,
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
    marginRight: Theme.spacing.sm,
  },
  unitDropdown: {
    backgroundColor: Theme.colors.white,
    borderRadius: Theme.borderRadius.lg,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
    minWidth: 100,
  },
  unitText: {
    fontSize: Theme.typography.body.fontSize,
    color: Theme.colors.text,
    marginRight: Theme.spacing.xs,
  },
  mealContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.sm,
  },
  mealOption: {
    alignItems: 'center',
    flex: 1,
    padding: Theme.spacing.sm,
  },
  mealOptionSelected: {
    backgroundColor: Theme.colors.white,
    borderRadius: Theme.borderRadius.md,
  },
  mealIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.spacing.xs,
  },
  mealIconSelected: {
    borderWidth: 2,
    borderColor: Theme.colors.primary,
  },
  mealLabel: {
    fontSize: Theme.typography.caption.fontSize,
    color: Theme.colors.textSecondary,
    textAlign: 'center',
  },
  mealLabelSelected: {
    color: Theme.colors.primary,
    fontWeight: '600',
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