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
import { SOUNDS } from '@/utils/sounds';

interface ReminderPreferencesModalProps {
  visible: boolean;
  onClose: () => void;
}

// Use the centralized sounds utility
const SOUND_OPTIONS = SOUNDS.map(sound => ({
  id: sound.key,
  name: sound.label,
  file: sound.requirePath
}));

export default function ReminderPreferencesModal({ visible, onClose }: ReminderPreferencesModalProps) {
  const [selectedSound, setSelectedSound] = useState('alarm-327234');

  useEffect(() => {
    if (visible) {
      loadSettings();
    }
  }, [visible]);

  const loadSettings = async () => {
    try {
      const savedSound = await AsyncStorage.getItem('reminderSound');
      if (savedSound) {
        setSelectedSound(savedSound);
      }
    } catch (error) {
      console.error('Error loading reminder preferences:', error);
    }
  };

  const handleSave = async () => {
    try {
      await AsyncStorage.setItem('reminderSound', selectedSound);
      onClose();
    } catch (error) {
      console.error('Error saving reminder preferences:', error);
    }
  };

  const handlePlaySound = (soundId: string) => {
    // Placeholder for sound playback functionality
    console.log(`Playing sound: ${soundId}`);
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
          <Text style={styles.headerTitle}>Reminder Preferences</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color={Theme.colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={styles.description}>
            Choose the alert sound for medication reminders.
          </Text>

          <View style={styles.soundsCard}>
            {SOUND_OPTIONS.map((sound, index) => (
              <View key={sound.id}>
                <TouchableOpacity
                  style={[
                    styles.soundItem,
                    selectedSound === sound.id && styles.soundItemSelected
                  ]}
                  onPress={() => setSelectedSound(sound.id)}
                >
                  <View style={styles.soundLeft}>
                    <View style={[
                      styles.soundIconContainer,
                      selectedSound === sound.id && styles.soundIconContainerSelected
                    ]}>
                      <Ionicons 
                        name="volume-high-outline" 
                        size={20} 
                        color={selectedSound === sound.id ? Theme.colors.white : Theme.colors.primary} 
                      />
                    </View>
                    <View style={styles.soundTextContainer}>
                      <Text style={[
                        styles.soundTitle,
                        selectedSound === sound.id && styles.soundTitleSelected
                      ]}>
                        {sound.name}
                      </Text>
                      <Text style={styles.soundSubtitle}>
                        {sound.file}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.soundRight}>
                    <TouchableOpacity
                      style={styles.playButton}
                      onPress={() => handlePlaySound(sound.id)}
                    >
                      <Ionicons name="play" size={16} color={Theme.colors.primary} />
                    </TouchableOpacity>
                    {selectedSound === sound.id && (
                      <Ionicons name="checkmark-circle" size={24} color={Theme.colors.primary} />
                    )}
                  </View>
                </TouchableOpacity>
                {index < SOUND_OPTIONS.length - 1 && <View style={styles.divider} />}
              </View>
            ))}
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Preferences</Text>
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
  soundsCard: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    ...Theme.shadows.small,
  },
  soundItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Theme.spacing.lg,
    minHeight: 44,
  },
  soundItemSelected: {
    backgroundColor: Theme.colors.background,
    borderRadius: Theme.borderRadius.md,
    marginHorizontal: -Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.sm,
  },
  soundLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  soundIconContainer: {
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
  soundIconContainerSelected: {
    backgroundColor: Theme.colors.primary,
  },
  soundTextContainer: {
    flex: 1,
  },
  soundTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: 2,
  },
  soundTitleSelected: {
    color: Theme.colors.primary,
  },
  soundSubtitle: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
  },
  soundRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  playButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Theme.colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.sm,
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
