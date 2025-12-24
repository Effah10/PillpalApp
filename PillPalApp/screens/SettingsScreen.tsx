import AboutUsModal from '@/components/AboutUsModal';
import AppearanceModal from '@/components/AppearanceModal';
import BiometricToggle from '@/components/BiometricToggle';
import FontSizeModal from '@/components/FontSizeModal';
import LanguageModal from '@/components/LanguageModal';
import NotificationSettingsModal from '@/components/NotificationSettingsModal';
import PrivacySupportModal from '@/components/PrivacySupportModal';
import ReminderPreferencesModal from '@/components/ReminderPreferencesModal';
import { Theme } from '@/constants/Theme';
import { useData } from '@/context/DataContext';
import { useFontSize } from '@/context/FontSizeContext';
import { useLanguage } from '@/context/LanguageContext';
import { useNotifications } from '@/context/NotificationContext';
import { useTutorial } from '@/context/TutorialContext';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Avatar Component - Half-top human avatars
const AvatarComponent = ({ type, size = 32 }: { type: string; size?: number }) => {
  const renderAvatar = () => {
    switch (type) {
      case 'avatar1': // Person with dark skin, long wavy dark hair, dark beard, light blue top, purple background
        return (
          <View style={[styles.avatarStyle, { backgroundColor: '#8A2BE2', width: size, height: size, borderRadius: size/2 }]}>
            <View style={[styles.avatarBody, { backgroundColor: '#87CEEB', width: size * 0.8, height: size * 0.4, bottom: 0 }]} />
            <View style={[styles.avatarFace, { backgroundColor: '#8B4513', width: size * 0.6, height: size * 0.5, top: size * 0.2 }]}>
              <View style={[styles.avatarEye, { left: size * 0.15, top: size * 0.15, backgroundColor: '#000' }]} />
              <View style={[styles.avatarEye, { right: size * 0.15, top: size * 0.15, backgroundColor: '#000' }]} />
              <View style={[styles.avatarMouth, { bottom: size * 0.2, backgroundColor: '#000' }]} />
            </View>
            <View style={[styles.avatarHair, { backgroundColor: '#2F4F4F', width: size * 0.8, height: size * 0.4, top: -size * 0.1, borderRadius: size * 0.15 }]} />
            <View style={[styles.avatarBeard, { backgroundColor: '#2F4F4F', width: size * 0.4, height: size * 0.15, bottom: size * 0.1 }]} />
          </View>
        );
      case 'avatar2': // Person with light skin, spiky blonde hair with red streak, blue collared shirt, light blue background
        return (
          <View style={[styles.avatarStyle, { backgroundColor: '#87CEEB', width: size, height: size, borderRadius: size/2 }]}>
            <View style={[styles.avatarBody, { backgroundColor: '#4169E1', width: size * 0.8, height: size * 0.4, bottom: 0 }]} />
            <View style={[styles.avatarFace, { backgroundColor: '#FDBCB4', width: size * 0.6, height: size * 0.5, top: size * 0.2 }]}>
              <View style={[styles.avatarEye, { left: size * 0.15, top: size * 0.15, backgroundColor: '#000' }]} />
              <View style={[styles.avatarEye, { right: size * 0.15, top: size * 0.15, backgroundColor: '#000' }]} />
              <View style={[styles.avatarMouth, { bottom: size * 0.2, backgroundColor: '#000' }]} />
            </View>
            <View style={[styles.avatarHair, { backgroundColor: '#FFD700', width: size * 0.8, height: size * 0.3, top: -size * 0.05, borderRadius: size * 0.1 }]} />
            <View style={[styles.avatarHairStreak, { backgroundColor: '#FF0000', width: size * 0.3, height: size * 0.25, top: -size * 0.05, right: size * 0.1 }]} />
          </View>
        );
      case 'avatar3': // Person with light skin, short dark hair, dark mustache, red Hawaiian shirt, light blue background
        return (
          <View style={[styles.avatarStyle, { backgroundColor: '#87CEEB', width: size, height: size, borderRadius: size/2 }]}>
            <View style={[styles.avatarBody, { backgroundColor: '#FF0000', width: size * 0.8, height: size * 0.4, bottom: 0 }]} />
            <View style={[styles.avatarFace, { backgroundColor: '#FDBCB4', width: size * 0.6, height: size * 0.5, top: size * 0.2 }]}>
              <View style={[styles.avatarEye, { left: size * 0.15, top: size * 0.15, backgroundColor: '#000' }]} />
              <View style={[styles.avatarEye, { right: size * 0.15, top: size * 0.15, backgroundColor: '#000' }]} />
              <View style={[styles.avatarMouth, { bottom: size * 0.2, backgroundColor: '#000' }]} />
            </View>
            <View style={[styles.avatarHair, { backgroundColor: '#2F4F4F', width: size * 0.7, height: size * 0.25, top: -size * 0.05 }]} />
            <View style={[styles.avatarMustache, { backgroundColor: '#2F4F4F', width: size * 0.3, height: size * 0.08, bottom: size * 0.25 }]} />
          </View>
        );
      case 'avatar4': // Person with light skin, long flowing reddish-orange hair, dark beard, teal top, bright yellow background
        return (
          <View style={[styles.avatarStyle, { backgroundColor: '#FFFF00', width: size, height: size, borderRadius: size/2 }]}>
            <View style={[styles.avatarBody, { backgroundColor: '#008B8B', width: size * 0.8, height: size * 0.4, bottom: 0 }]} />
            <View style={[styles.avatarFace, { backgroundColor: '#FDBCB4', width: size * 0.6, height: size * 0.5, top: size * 0.2 }]}>
              <View style={[styles.avatarEye, { left: size * 0.15, top: size * 0.15, backgroundColor: '#000' }]} />
              <View style={[styles.avatarEye, { right: size * 0.15, top: size * 0.15, backgroundColor: '#000' }]} />
              <View style={[styles.avatarMouth, { bottom: size * 0.2, backgroundColor: '#000' }]} />
            </View>
            <View style={[styles.avatarHair, { backgroundColor: '#FF4500', width: size * 0.8, height: size * 0.4, top: -size * 0.1, borderRadius: size * 0.2 }]} />
            <View style={[styles.avatarBeard, { backgroundColor: '#2F4F4F', width: size * 0.4, height: size * 0.15, bottom: size * 0.1 }]} />
          </View>
        );
      case 'avatar5': // Person with light skin, spiky blonde hair with red streak, blue shirt, light blue background (blurred version)
        return (
          <View style={[styles.avatarStyle, { backgroundColor: '#87CEEB', width: size, height: size, borderRadius: size/2 }]}>
            <View style={[styles.avatarBody, { backgroundColor: '#4169E1', width: size * 0.8, height: size * 0.4, bottom: 0 }]} />
            <View style={[styles.avatarFace, { backgroundColor: '#FDBCB4', width: size * 0.6, height: size * 0.5, top: size * 0.2 }]}>
              <View style={[styles.avatarEye, { left: size * 0.15, top: size * 0.15, backgroundColor: '#000' }]} />
              <View style={[styles.avatarEye, { right: size * 0.15, top: size * 0.15, backgroundColor: '#000' }]} />
              <View style={[styles.avatarMouth, { bottom: size * 0.2, backgroundColor: '#000' }]} />
            </View>
            <View style={[styles.avatarHair, { backgroundColor: '#FFD700', width: size * 0.8, height: size * 0.3, top: -size * 0.05, borderRadius: size * 0.1 }]} />
            <View style={[styles.avatarHairStreak, { backgroundColor: '#FF0000', width: size * 0.3, height: size * 0.25, top: -size * 0.05, right: size * 0.1 }]} />
          </View>
        );
      case 'avatar6': // Person with light skin, dark blue wavy hair with bun, red off-shoulder top, bright yellow background
        return (
          <View style={[styles.avatarStyle, { backgroundColor: '#FFFF00', width: size, height: size, borderRadius: size/2 }]}>
            <View style={[styles.avatarBody, { backgroundColor: '#FF0000', width: size * 0.8, height: size * 0.4, bottom: 0 }]} />
            <View style={[styles.avatarFace, { backgroundColor: '#FDBCB4', width: size * 0.6, height: size * 0.5, top: size * 0.2 }]}>
              <View style={[styles.avatarEye, { left: size * 0.15, top: size * 0.15, backgroundColor: '#000' }]} />
              <View style={[styles.avatarEye, { right: size * 0.15, top: size * 0.15, backgroundColor: '#000' }]} />
              <View style={[styles.avatarMouth, { bottom: size * 0.2, backgroundColor: '#000' }]} />
              <View style={[styles.avatarBlush, { backgroundColor: '#FFB6C1', width: size * 0.08, height: size * 0.08, left: size * 0.05, top: size * 0.25, borderRadius: size * 0.04 }]} />
              <View style={[styles.avatarBlush, { backgroundColor: '#FFB6C1', width: size * 0.08, height: size * 0.08, right: size * 0.05, top: size * 0.25, borderRadius: size * 0.04 }]} />
            </View>
            <View style={[styles.avatarHair, { backgroundColor: '#191970', width: size * 0.8, height: size * 0.4, top: -size * 0.1, borderRadius: size * 0.15 }]} />
            <View style={[styles.avatarBun, { backgroundColor: '#191970', width: size * 0.2, height: size * 0.15, top: -size * 0.05, right: size * 0.15, borderRadius: size * 0.1 }]} />
          </View>
        );
      case 'avatar7': // Person with light brown skin, blue shirt, red baseball cap (backward), light mint green background
        return (
          <View style={[styles.avatarStyle, { backgroundColor: '#98FB98', width: size, height: size, borderRadius: size/2 }]}>
            <View style={[styles.avatarBody, { backgroundColor: '#4169E1', width: size * 0.8, height: size * 0.4, bottom: 0 }]} />
            <View style={[styles.avatarFace, { backgroundColor: '#D2B48C', width: size * 0.6, height: size * 0.5, top: size * 0.2 }]}>
              <View style={[styles.avatarEye, { left: size * 0.15, top: size * 0.15, backgroundColor: '#000' }]} />
              <View style={[styles.avatarEye, { right: size * 0.15, top: size * 0.15, backgroundColor: '#000' }]} />
              <View style={[styles.avatarMouth, { bottom: size * 0.2, backgroundColor: '#000' }]} />
            </View>
            <View style={[styles.avatarCap, { backgroundColor: '#FF0000', width: size * 0.8, height: size * 0.3, top: -size * 0.05, borderRadius: size * 0.15 }]} />
          </View>
        );
      case 'avatar8': // Person with light skin, short dark hair, dark mustache, red Hawaiian shirt, light blue background (variant)
        return (
          <View style={[styles.avatarStyle, { backgroundColor: '#87CEEB', width: size, height: size, borderRadius: size/2 }]}>
            <View style={[styles.avatarBody, { backgroundColor: '#FF0000', width: size * 0.8, height: size * 0.4, bottom: 0 }]} />
            <View style={[styles.avatarFace, { backgroundColor: '#FDBCB4', width: size * 0.6, height: size * 0.5, top: size * 0.2 }]}>
              <View style={[styles.avatarEye, { left: size * 0.15, top: size * 0.15, backgroundColor: '#000' }]} />
              <View style={[styles.avatarEye, { right: size * 0.15, top: size * 0.15, backgroundColor: '#000' }]} />
              <View style={[styles.avatarMouth, { bottom: size * 0.2, backgroundColor: '#000' }]} />
            </View>
            <View style={[styles.avatarHair, { backgroundColor: '#2F4F4F', width: size * 0.7, height: size * 0.25, top: -size * 0.05 }]} />
            <View style={[styles.avatarMustache, { backgroundColor: '#2F4F4F', width: size * 0.3, height: size * 0.08, bottom: size * 0.25 }]} />
          </View>
        );
      default:
        return (
          <View style={[styles.avatarStyle, { backgroundColor: Theme.colors.surfaceLight, width: size, height: size, borderRadius: size/2 }]}>
            <Ionicons name="person" size={size * 0.6} color={Theme.colors.textSecondary} />
          </View>
        );
    }
  };

  return renderAvatar();
};

export default function SettingsScreen() {
  const router = useRouter();
  const { state, isLoading, clearAllData, updateProfilePhoto } = useData();
  const { getFontSize } = useFontSize();
  const { t } = useLanguage();
  const { requestPermissions } = useNotifications();
  const { startTutorial } = useTutorial();
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [showAppearanceModal, setShowAppearanceModal] = useState(false);
  const [showFontSizeModal, setShowFontSizeModal] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showAboutUsModal, setShowAboutUsModal] = useState(false);
  const [showPrivacySupportModal, setShowPrivacySupportModal] = useState(false);


  const handleEditProfile = () => {
    router.push('/profile-edit');
  };

  const handleEditProfilePhoto = async () => {
    try {
      // Request media library permissions
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert(
          'Permission Required',
          'Photo library permission is required to select photos.',
          [{ text: 'OK' }]
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const selectedImage = result.assets[0];
        if (selectedImage.uri) {
          // Update the profile photo in the data context
          updateProfilePhoto(selectedImage.uri);
          Alert.alert(
            'Success',
            'Profile photo updated successfully!',
            [{ text: 'OK' }]
          );
        }
      }
    } catch (error) {
      console.error('Error selecting photo:', error);
      Alert.alert(
        t('error'),
        t('failedToSelectPhoto'),
        [{ text: t('ok') }]
      );
    }
  };

  const handleNotificationSettings = () => {
    setShowNotificationModal(true);
  };


  const handleReminderPreferences = () => {
    setShowReminderModal(true);
  };

  const handleAppearance = () => {
    setShowAppearanceModal(true);
  };

  const handleFontSize = () => {
    setShowFontSizeModal(true);
  };

  const handleLanguage = () => {
    setShowLanguageModal(true);
  };

  const handleShowTutorial = () => {
    startTutorial();
    router.push('/(tabs)/home');
  };


  const handleAboutUs = () => {
    setShowAboutUsModal(true);
  };

  const handlePrivacySupport = () => {
    setShowPrivacySupportModal(true);
  };

  // Show loading state while data is being loaded
  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { fontSize: getFontSize(28) }]}>{t('setting')}</Text>
        </View>
        <View style={styles.content}>
          <View style={styles.loadingContainer}>
            <Text style={[styles.loadingText, { fontSize: getFontSize(16) }]}>Loading settings...</Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  const handleResetData = () => {
    Alert.alert(
      'Reset App Data',
      'This will permanently delete all your medications, appointments, and activity logs. Do you want to continue?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            try {
              // Clear all app data
              await clearAllData();
              
              // Show success message
              Alert.alert(
                'Data Reset Complete',
                'All app data has been cleared successfully. You can now start fresh as a new user.',
                [
                  {
                    text: 'OK',
                    onPress: () => {
                      // Simply show a message - the user can navigate manually
                      // This avoids navigation errors while ensuring data is cleared
                      console.log('Data reset completed successfully');
                    }
                  }
                ]
              );
            } catch (error) {
              console.error('Error resetting data:', error);
              Alert.alert(
                'Error',
                'Failed to reset data. Please try again.',
                [{ text: 'OK' }]
              );
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
          <Text style={[styles.headerTitle, { fontSize: getFontSize(28) }]}>{t('setting')}</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileContainer}>
            <View style={styles.profilePhotoContainer}>
              {state.profilePhoto && state.profilePhoto.startsWith('avatar') ? (
                <AvatarComponent type={state.profilePhoto} size={32} />
              ) : state.profilePhoto && state.profilePhoto.startsWith('file://') ? (
                <Image source={{ uri: state.profilePhoto }} style={styles.profilePhotoImage} />
              ) : (
                <Ionicons name="person" size={32} color={Theme.colors.primary} />
              )}
            </View>
            <View style={styles.profileTextContainer}>
              <Text style={[styles.profileGreeting, { fontSize: getFontSize(22) }]}>{t('hello')}, {state.preferredName || state.username || 'User'}</Text>
              <TouchableOpacity 
                style={styles.editProfileButton} 
                onPress={handleEditProfilePhoto}
              >
                <Text style={[styles.editProfileButtonText, { fontSize: getFontSize(14) }]}>Edit Profile</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Profile Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { fontSize: getFontSize(18) }]}>{t('profile')}</Text>
          <View style={styles.settingsCard}>
            <TouchableOpacity style={styles.settingItem} onPress={handleEditProfile}>
              <View style={styles.settingLeft}>
                <View style={styles.settingIconContainer}>
                  <Ionicons name="person-outline" size={20} color={Theme.colors.primary} />
                </View>
                <View style={styles.settingTextContainer}>
                  <Text style={[styles.settingTitle, { fontSize: getFontSize(16) }]}>{t('profile')}</Text>
                  <Text style={[styles.settingSubtitle, { fontSize: getFontSize(14) }]}>{t('manageAccountProfile')}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Theme.colors.textSecondary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Reminders & Alarm Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { fontSize: getFontSize(18) }]}>{t('remindersAlarm')}</Text>
          <View style={styles.settingsCard}>
            <TouchableOpacity style={styles.settingItem} onPress={handleNotificationSettings}>
              <View style={styles.settingLeft}>
                <View style={styles.settingIconContainer}>
                  <Ionicons name="notifications-outline" size={20} color={Theme.colors.primary} />
                </View>
                <View style={styles.settingTextContainer}>
                  <Text style={[styles.settingTitle, { fontSize: getFontSize(16) }]}>{t('notificationSettings')}</Text>
                  <Text style={[styles.settingSubtitle, { fontSize: getFontSize(14) }]}>{t('enableDisableNotifications')}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Theme.colors.textSecondary} />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.settingItem} onPress={handleReminderPreferences}>
              <View style={styles.settingLeft}>
                <View style={styles.settingIconContainer}>
                  <Ionicons name="volume-high-outline" size={20} color={Theme.colors.primary} />
                </View>
                <View style={styles.settingTextContainer}>
                  <Text style={[styles.settingTitle, { fontSize: getFontSize(16) }]}>{t('reminderPreferences')}</Text>
                  <Text style={[styles.settingSubtitle, { fontSize: getFontSize(14) }]}>{t('chooseAlertSound')}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Theme.colors.textSecondary} />
            </TouchableOpacity>
          </View>
          </View>

        {/* General Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { fontSize: getFontSize(18) }]}>{t('general')}</Text>
          <View style={styles.settingsCard}>
            <TouchableOpacity style={styles.settingItem} onPress={handleAppearance}>
              <View style={styles.settingLeft}>
                <View style={styles.settingIconContainer}>
                  <Ionicons name="eye-outline" size={20} color={Theme.colors.primary} />
                </View>
                <View style={styles.settingTextContainer}>
                  <Text style={[styles.settingTitle, { fontSize: getFontSize(16) }]}>{t('appearance')}</Text>
                  <Text style={[styles.settingSubtitle, { fontSize: getFontSize(14) }]}>{t('selectPreferredTheme')}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Theme.colors.textSecondary} />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.settingItem} onPress={handleFontSize}>
              <View style={styles.settingLeft}>
                <View style={styles.settingIconContainer}>
                  <Ionicons name="text-outline" size={20} color={Theme.colors.primary} />
                </View>
                <View style={styles.settingTextContainer}>
                  <Text style={[styles.settingTitle, { fontSize: getFontSize(16) }]}>{t('fontSize')}</Text>
                  <Text style={[styles.settingSubtitle, { fontSize: getFontSize(14) }]}>{t('selectFontSize')}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Theme.colors.textSecondary} />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.settingItem} onPress={handleLanguage}>
              <View style={styles.settingLeft}>
                <View style={styles.settingIconContainer}>
                  <Ionicons name="globe-outline" size={20} color={Theme.colors.primary} />
                </View>
                <View style={styles.settingTextContainer}>
                  <Text style={[styles.settingTitle, { fontSize: getFontSize(16) }]}>{t('language')}</Text>
                  <Text style={[styles.settingSubtitle, { fontSize: getFontSize(14) }]}>{t('selectLanguage')}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Theme.colors.textSecondary} />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.settingItem} onPress={handleShowTutorial}>
              <View style={styles.settingLeft}>
                <View style={styles.settingIconContainer}>
                  <Ionicons name="help-circle" size={20} color={Theme.colors.primary} />
                </View>
                <View style={styles.settingTextContainer}>
                  <Text style={[styles.settingTitle, { fontSize: getFontSize(16) }]}>{t('showTutorial')}</Text>
                  <Text style={[styles.settingSubtitle, { fontSize: getFontSize(14) }]}>{t('learnHowToUseApp')}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Theme.colors.textSecondary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Security & Privacy Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { fontSize: getFontSize(18) }]}>Security & Privacy</Text>
          <View style={styles.settingsCard}>
            <BiometricToggle />
          </View>
        </View>

        {/* Reset Data Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { fontSize: getFontSize(18) }]}>Data Management</Text>
          <View style={styles.settingsCard}>
            <TouchableOpacity style={styles.settingItem} onPress={handleResetData}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIconContainer, styles.resetDataIconContainer]}>
                  <Ionicons name="trash-outline" size={20} color="#FF4444" />
                </View>
                <View style={styles.settingTextContainer}>
                  <Text style={[styles.settingTitle, { fontSize: getFontSize(16), color: '#FF4444' }]}>Reset Data</Text>
                  <Text style={[styles.settingSubtitle, { fontSize: getFontSize(14) }]}>Delete all app data and start fresh.</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Theme.colors.textSecondary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* About Us Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { fontSize: getFontSize(18) }]}>{t('aboutUs')}</Text>
          <View style={styles.settingsCard}>
            <TouchableOpacity style={styles.settingItem} onPress={handleAboutUs}>
              <View style={styles.settingLeft}>
                <View style={styles.settingIconContainer}>
                  <Ionicons name="information-circle-outline" size={20} color={Theme.colors.primary} />
                </View>
                <View style={styles.settingTextContainer}>
                  <Text style={[styles.settingTitle, { fontSize: getFontSize(16) }]}>{t('aboutUs')}</Text>
                  <Text style={[styles.settingSubtitle, { fontSize: getFontSize(14) }]}>{t('learnMore')}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Theme.colors.textSecondary} />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.settingItem} onPress={handlePrivacySupport}>
              <View style={styles.settingLeft}>
                <View style={styles.settingIconContainer}>
                  <Ionicons name="shield-checkmark-outline" size={20} color={Theme.colors.primary} />
                </View>
                <View style={styles.settingTextContainer}>
                  <Text style={[styles.settingTitle, { fontSize: getFontSize(16) }]}>{t('privacySupport')}</Text>
                  <Text style={[styles.settingSubtitle, { fontSize: getFontSize(14) }]}>{t('dataStoredLocally')}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Theme.colors.textSecondary} />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Modals */}
      <NotificationSettingsModal
        visible={showNotificationModal}
        onClose={() => setShowNotificationModal(false)}
      />
      <ReminderPreferencesModal
        visible={showReminderModal}
        onClose={() => setShowReminderModal(false)}
      />
      <AppearanceModal
        visible={showAppearanceModal}
        onClose={() => setShowAppearanceModal(false)}
      />
      <FontSizeModal
        visible={showFontSizeModal}
        onClose={() => setShowFontSizeModal(false)}
      />
      <LanguageModal
        visible={showLanguageModal}
        onClose={() => setShowLanguageModal(false)}
      />
      <AboutUsModal
        visible={showAboutUsModal}
        onClose={() => setShowAboutUsModal(false)}
      />
      <PrivacySupportModal
        visible={showPrivacySupportModal}
        onClose={() => setShowPrivacySupportModal(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.lg,
    backgroundColor: Theme.colors.background,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Theme.colors.text,
  },
  content: {
    flex: 1,
    paddingHorizontal: Theme.spacing.lg,
  },
  profileSection: {
    marginBottom: Theme.spacing.lg,
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Theme.spacing.md,
  },
  profilePhotoContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Theme.colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
    borderWidth: 2,
    borderColor: Theme.colors.primary,
  },
  profilePhotoImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  // Avatar component styles
  avatarStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  avatarBody: {
    position: 'absolute',
    borderRadius: 10,
  },
  avatarFace: {
    position: 'absolute',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarHair: {
    position: 'absolute',
    borderRadius: 15,
  },
  avatarEye: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  avatarMouth: {
    position: 'absolute',
    left: '50%',
    marginLeft: -4,
    width: 8,
    height: 4,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    borderWidth: 1,
    borderTopWidth: 0,
  },
  avatarBeard: {
    position: 'absolute',
    left: '50%',
    marginLeft: -20,
    borderRadius: 8,
  },
  avatarMustache: {
    position: 'absolute',
    left: '50%',
    marginLeft: -12,
    borderRadius: 4,
  },
  avatarCap: {
    position: 'absolute',
    left: '50%',
    marginLeft: -24,
    borderRadius: 12,
  },
  avatarHairStreak: {
    position: 'absolute',
    borderRadius: 8,
  },
  avatarBun: {
    position: 'absolute',
    borderRadius: 8,
  },
  avatarBlush: {
    position: 'absolute',
  },
  profileTextContainer: {
    flex: 1,
  },
  profileGreeting: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.xs,
  },
  editProfileButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: Theme.spacing.xs,
    backgroundColor: Theme.colors.primary,
    borderRadius: 16,
  },
  editProfileButtonText: {
    color: Theme.colors.white,
    fontWeight: '600',
  },
  section: {
    marginBottom: Theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.sm,
    marginLeft: Theme.spacing.sm,
  },
  settingsCard: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.sm,
    ...Theme.shadows.small,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Theme.spacing.md,
    minHeight: 44, // Ensure accessibility touch target
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    lineHeight: 18,
  },
  divider: {
    height: 1,
    backgroundColor: Theme.colors.borderLight,
    marginLeft: 52, // Adjusted for smaller icon container
  },
  resetDataIconContainer: {
    backgroundColor: '#FFE6E6', // Light red background for warning
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Theme.spacing.xl,
  },
  loadingText: {
    color: Theme.colors.textSecondary,
    textAlign: 'center',
  },
});