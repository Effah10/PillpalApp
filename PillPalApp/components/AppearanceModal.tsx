import { Theme } from '@/constants/Theme';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import {
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

interface AppearanceModalProps {
  visible: boolean;
  onClose: () => void;
}

const APPEARANCE_OPTIONS = [
  { id: 'light', name: 'Light Mode', description: 'Standard light theme', icon: 'sunny-outline' },
  { id: 'high-contrast', name: 'High-contrast Mode', description: 'Larger fonts + stronger contrast for accessibility', icon: 'contrast-outline' },
];

export default function AppearanceModal({ visible, onClose }: AppearanceModalProps) {
  const [selectedAppearance, setSelectedAppearance] = useState('light');

  useEffect(() => {
    if (visible) {
      loadSettings();
    }
  }, [visible]);

  const loadSettings = async () => {
    try {
      const savedAppearance = await AsyncStorage.getItem('appearance');
      if (savedAppearance) {
        setSelectedAppearance(savedAppearance);
      }
    } catch (error) {
      console.error('Error loading appearance settings:', error);
    }
  };

  const handleSave = async () => {
    try {
      await AsyncStorage.setItem('appearance', selectedAppearance);
      onClose();
    } catch (error) {
      console.error('Error saving appearance settings:', error);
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
          <Text style={styles.headerTitle}>Appearance</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color={Theme.colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={styles.description}>
            Select the preferred theme for the app.
          </Text>

          <View style={styles.optionsCard}>
            {APPEARANCE_OPTIONS.map((option, index) => (
              <View key={option.id}>
                <TouchableOpacity
                  style={[
                    styles.optionItem,
                    selectedAppearance === option.id && styles.optionItemSelected
                  ]}
                  onPress={() => setSelectedAppearance(option.id)}
                >
                  <View style={styles.optionLeft}>
                    <View style={[
                      styles.optionIconContainer,
                      selectedAppearance === option.id && styles.optionIconContainerSelected
                    ]}>
                      <Ionicons 
                        name={option.icon as any} 
                        size={20} 
                        color={selectedAppearance === option.id ? Theme.colors.white : Theme.colors.primary} 
                      />
                    </View>
                    <View style={styles.optionTextContainer}>
                      <Text style={[
                        styles.optionTitle,
                        selectedAppearance === option.id && styles.optionTitleSelected
                      ]}>
                        {option.name}
                      </Text>
                      <Text style={styles.optionDescription}>
                        {option.description}
                      </Text>
                    </View>
                  </View>
                  {selectedAppearance === option.id && (
                    <Ionicons name="checkmark-circle" size={24} color={Theme.colors.primary} />
                  )}
                </TouchableOpacity>
                {index < APPEARANCE_OPTIONS.length - 1 && <View style={styles.divider} />}
              </View>
            ))}
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Appearance</Text>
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
  optionsCard: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    ...Theme.shadows.small,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Theme.spacing.lg,
    minHeight: 44,
  },
  optionItemSelected: {
    backgroundColor: Theme.colors.background,
    borderRadius: Theme.borderRadius.md,
    marginHorizontal: -Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.sm,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  optionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Theme.colors.primary,
  },
  optionIconContainerSelected: {
    backgroundColor: Theme.colors.primary,
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: 2,
  },
  optionTitleSelected: {
    color: Theme.colors.primary,
  },
  optionDescription: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    lineHeight: 18,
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
});
