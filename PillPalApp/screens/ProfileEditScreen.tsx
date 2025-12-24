import { Theme } from '@/constants/Theme';
import { useData } from '@/context/DataContext';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Image,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Avatar Component - Half-top human avatars
const AvatarComponent = ({ type, size = 60 }: { type: string; size?: number }) => {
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

// Date Picker Wheel Component
const DatePickerWheel = ({ onDateSelect, onDone, initialDate }: { onDateSelect: (day: number, month: number, year: number) => void; onDone: () => void; initialDate?: string }) => {
  // Parse initial date or use current date as default
  const getInitialDate = () => {
    if (initialDate) {
      try {
        const date = new Date(initialDate);
        if (!isNaN(date.getTime())) {
          return {
            day: date.getDate(),
            month: date.getMonth() + 1,
            year: date.getFullYear()
          };
        }
      } catch (error) {
        console.warn('Error parsing initial date:', error);
      }
    }
    // Default to current date
    const now = new Date();
    return {
      day: now.getDate(),
      month: now.getMonth() + 1,
      year: now.getFullYear() - 25 // Default to 25 years ago for birth date
    };
  };

  const initial = getInitialDate();
  const [selectedDay, setSelectedDay] = useState(initial.day);
  const [selectedMonth, setSelectedMonth] = useState(initial.month);
  const [selectedYear, setSelectedYear] = useState(initial.year);

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

  const handleDone = () => {
    onDateSelect(selectedDay, selectedMonth, selectedYear);
    onDone();
  };

  return (
    <View style={styles.datePickerContainer}>
      <View style={styles.wheelContainer}>
        <ScrollView style={styles.wheel} showsVerticalScrollIndicator={false}>
          {days.map((day) => (
            <TouchableOpacity
              key={day}
              style={[styles.wheelItem, selectedDay === day && styles.selectedWheelItem]}
              onPress={() => setSelectedDay(day)}
            >
              <Text style={[styles.wheelItemText, selectedDay === day && styles.selectedWheelItemText]}>
                {day.toString().padStart(2, '0')}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <ScrollView style={styles.wheel} showsVerticalScrollIndicator={false}>
          {months.map((month, index) => (
            <TouchableOpacity
              key={month}
              style={[styles.wheelItem, selectedMonth === index + 1 && styles.selectedWheelItem]}
              onPress={() => setSelectedMonth(index + 1)}
            >
              <Text style={[styles.wheelItemText, selectedMonth === index + 1 && styles.selectedWheelItemText]}>
                {month}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <ScrollView style={styles.wheel} showsVerticalScrollIndicator={false}>
          {years.map((year) => (
            <TouchableOpacity
              key={year}
              style={[styles.wheelItem, selectedYear === year && styles.selectedWheelItem]}
              onPress={() => setSelectedYear(year)}
            >
              <Text style={[styles.wheelItemText, selectedYear === year && styles.selectedWheelItemText]}>
                {year}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      <TouchableOpacity 
        style={styles.doneButton}
        onPress={handleDone}
      >
        <Text style={styles.doneButtonText}>Done</Text>
      </TouchableOpacity>
    </View>
  );
};

export default function ProfileEditScreen() {
  const router = useRouter();
  const { state, updateUsername, updateProfilePhoto, updateDateOfBirth, updateGender } = useData();
  const [userName, setUserName] = useState('');
  const [fullName, setFullName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState('');
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showGenderPicker, setShowGenderPicker] = useState(false);
  const [showPhotoPicker, setShowPhotoPicker] = useState(false);

  useEffect(() => {
    loadProfileData();
  }, []);

  // Update local userName when DataContext username changes
  useEffect(() => {
    setUserName(state.username);
  }, [state.username]);

  // Load fullName from AsyncStorage (local only, not synced with global state)
  useEffect(() => {
    loadFullName();
  }, []);

  // Clear all form fields when app is first launched (new user)
  useEffect(() => {
    const checkFirstLaunch = async () => {
      try {
        const hasCompletedOnboarding = await AsyncStorage.getItem('hasCompletedOnboarding');
        if (!hasCompletedOnboarding) {
          // Clear all form fields for new user
          setUserName('');
          setFullName('');
          setDateOfBirth('');
          setGender('');
          setProfilePhoto(null);
        }
      } catch (error) {
        console.error('Error checking first launch:', error);
      }
    };
    
    checkFirstLaunch();
  }, []);

  const loadFullName = async () => {
    try {
      const fullNameData = await AsyncStorage.getItem('fullName');
      setFullName(fullNameData || '');
    } catch (error) {
      console.error('Error loading full name:', error);
      setFullName('');
    }
  };

  // Update local profilePhoto when DataContext profilePhoto changes
  useEffect(() => {
    setProfilePhoto(state.profilePhoto);
  }, [state.profilePhoto]);

  // Update local dateOfBirth when DataContext dateOfBirth changes
  useEffect(() => {
    setDateOfBirth(state.dateOfBirth || '');
  }, [state.dateOfBirth]);

  // Update local gender when DataContext gender changes
  useEffect(() => {
    setGender(state.gender || '');
  }, [state.gender]);

  // Reset form fields when data is cleared (username becomes empty)
  useEffect(() => {
    if (!state.username) {
      setUserName('');
      setFullName('');
      setDateOfBirth('');
      setGender('');
      setProfilePhoto(null);
    }
  }, [state.username]);

  const loadProfileData = async () => {
    try {
      // Use all profile data from DataContext
      setUserName(state.username || '');
      setProfilePhoto(state.profilePhoto || null);
      setDateOfBirth(state.dateOfBirth || '');
      setGender(state.gender || '');
      
      // If username is empty (new user or data reset), clear fullName from AsyncStorage
      if (!state.username) {
        await AsyncStorage.removeItem('fullName');
        setFullName('');
      }
    } catch (error) {
      console.error('Error loading profile data:', error);
      // Reset to empty state on error
      setUserName('');
      setFullName('');
      setDateOfBirth('');
      setGender('');
      setProfilePhoto(null);
    }
  };

  const handleSaveProfile = async () => {
    if (!userName.trim()) {
      Alert.alert('Error', 'Please enter your username');
      return;
    }

    try {
      // Update all profile data in DataContext (this will automatically save to AsyncStorage)
      updateUsername(userName.trim());
      updateDateOfBirth(dateOfBirth);
      updateGender(gender);
      if (profilePhoto) {
        updateProfilePhoto(profilePhoto);
      }
      
      // Save fullName to AsyncStorage directly (local only, not synced with global state)
      await AsyncStorage.setItem('fullName', fullName.trim());
      
      Alert.alert('Success', 'Profile updated successfully!', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (error) {
      console.error('Error saving profile:', error);
      Alert.alert('Error', 'Failed to save profile. Please try again.');
    }
  };

  const handlePhotoPress = () => {
    setShowPhotoPicker(true);
  };

  const handleAvatarSelect = (avatarType: string) => {
    setProfilePhoto(avatarType);
    updateProfilePhoto(avatarType);
    setShowPhotoPicker(false);
  };

  const handleCameraPress = async () => {
    try {
      // Request camera permissions
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert(
          'Permission Required',
          'Camera permission is required to take photos.',
          [{ text: 'OK' }]
        );
        return;
      }

      // Show action sheet for camera or gallery
      Alert.alert(
        'Select Photo',
        'Choose how you want to add a photo',
        [
          {
            text: 'Camera',
            onPress: () => openCamera(),
          },
          {
            text: 'Photo Library',
            onPress: () => openImageLibrary(),
          },
          {
            text: 'Cancel',
            style: 'cancel',
          },
        ]
      );
    } catch (error) {
      console.error('Error requesting camera permission:', error);
      Alert.alert('Error', 'Failed to access camera. Please try again.');
    }
  };

  const openCamera = async () => {
    try {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setProfilePhoto(result.assets[0].uri);
        updateProfilePhoto(result.assets[0].uri);
        setShowPhotoPicker(false);
      }
    } catch (error) {
      console.error('Error taking photo:', error);
      Alert.alert('Error', 'Failed to take photo. Please try again.');
    }
  };

  const openImageLibrary = async () => {
    try {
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

      if (!result.canceled && result.assets[0]) {
        setProfilePhoto(result.assets[0].uri);
        updateProfilePhoto(result.assets[0].uri);
        setShowPhotoPicker(false);
      }
    } catch (error) {
      console.error('Error selecting photo:', error);
      Alert.alert('Error', 'Failed to select photo. Please try again.');
    }
  };

  const handleDateSelect = (day: number, month: number, year: number) => {
    const selectedDate = new Date(year, month - 1, day);
    const formattedDate = selectedDate.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    setDateOfBirth(formattedDate);
    setShowDatePicker(false);
  };

  const handleGenderSelect = (selectedGender: string) => {
    setGender(selectedGender);
    setShowGenderPicker(false);
  };

  const generateDateOptions = () => {
    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 100 }, (_, i) => currentYear - i);
    
    return { days, months, years };
  };

  // Avatar options
  const avatarOptions = [
    { id: 'camera', type: 'camera', name: 'Camera' },
    { id: 'avatar1', type: 'avatar1', name: 'Avatar 1' },
    { id: 'avatar2', type: 'avatar2', name: 'Avatar 2' },
    { id: 'avatar3', type: 'avatar3', name: 'Avatar 3' },
    { id: 'avatar4', type: 'avatar4', name: 'Avatar 4' },
    { id: 'avatar5', type: 'avatar5', name: 'Avatar 5' },
    { id: 'avatar6', type: 'avatar6', name: 'Avatar 6' },
    { id: 'avatar7', type: 'avatar7', name: 'Avatar 7' },
    { id: 'avatar8', type: 'avatar8', name: 'Avatar 8' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Photo Section */}
        <View style={styles.photoSection}>
          <TouchableOpacity style={styles.photoButton} onPress={handlePhotoPress}>
            {profilePhoto && profilePhoto.startsWith('avatar') ? (
              <AvatarComponent type={profilePhoto} size={100} />
            ) : profilePhoto ? (
              <Image source={{ uri: profilePhoto }} style={styles.profileImage} />
            ) : (
              <View style={styles.photoPlaceholder}>
                <Ionicons name="person" size={48} color={Theme.colors.textSecondary} />
              </View>
            )}
            <View style={styles.cameraIcon}>
              <Ionicons name="camera" size={16} color={Theme.colors.textSecondary} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Full Name Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Full Name</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.textInput}
              value={fullName}
              onChangeText={setFullName}
              placeholder="Enter your full name"
              placeholderTextColor={Theme.colors.textSecondary}
              autoCapitalize="words"
              maxLength={50}
            />
          </View>
        </View>

        {/* Username Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Username</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.textInput}
              value={userName}
              onChangeText={setUserName}
              placeholder="Enter your username"
              placeholderTextColor={Theme.colors.textSecondary}
              maxLength={50}
            />
          </View>
        </View>

        {/* Date of Birth Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Date of Birth</Text>
          <TouchableOpacity 
            style={styles.inputContainer}
            onPress={() => setShowDatePicker(true)}
          >
            <Text style={[styles.textInput, !dateOfBirth && styles.placeholderText]}>
              {dateOfBirth || 'Enter your date of birth'}
            </Text>
            <Ionicons name="chevron-down" size={20} color={Theme.colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Gender Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Gender</Text>
          <TouchableOpacity 
            style={styles.inputContainer}
            onPress={() => setShowGenderPicker(true)}
          >
            <Text style={[styles.textInput, !gender && styles.placeholderText]}>
              {gender || 'Enter your gender'}
            </Text>
            <Ionicons name="chevron-down" size={20} color={Theme.colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSaveProfile}>
          <Text style={styles.saveButtonText}>Save</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Date Picker Modal */}
      <Modal
        visible={showDatePicker}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowDatePicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.datePickerModal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Date of Birth</Text>
              <TouchableOpacity onPress={() => setShowDatePicker(false)}>
                <Ionicons name="close" size={24} color={Theme.colors.text} />
              </TouchableOpacity>
            </View>
            <View style={styles.modalHandle} />
            <DatePickerWheel 
              onDateSelect={handleDateSelect} 
              onDone={() => setShowDatePicker(false)}
              initialDate={dateOfBirth}
            />
          </View>
        </View>
      </Modal>

      {/* Gender Picker Modal */}
      <Modal
        visible={showGenderPicker}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowGenderPicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.genderPickerModal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Gender</Text>
              <TouchableOpacity onPress={() => setShowGenderPicker(false)}>
                <Ionicons name="close" size={24} color={Theme.colors.text} />
              </TouchableOpacity>
            </View>
            <View style={styles.modalHandle} />
            <View style={styles.genderOptions}>
              {['Male', 'Female', 'Other', 'Prefer not to say'].map((option) => (
                <TouchableOpacity
                  key={option}
                  style={styles.genderOption}
                  onPress={() => handleGenderSelect(option)}
                >
                  <Text style={styles.genderOptionText}>{option}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </Modal>

      {/* Photo Picker Modal */}
      <Modal
        visible={showPhotoPicker}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowPhotoPicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.photoPickerModal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Choose photo</Text>
              <TouchableOpacity onPress={() => setShowPhotoPicker(false)}>
                <Ionicons name="close" size={24} color={Theme.colors.text} />
              </TouchableOpacity>
            </View>
            <View style={styles.modalHandle} />
            <View style={styles.avatarGrid}>
              {avatarOptions.map((avatar) => (
                <TouchableOpacity
                  key={avatar.id}
                  style={styles.avatarOption}
                  onPress={() => {
                    if (avatar.type === 'camera') {
                      handleCameraPress();
                    } else {
                      handleAvatarSelect(avatar.type);
                    }
                  }}
                >
                  {avatar.type === 'camera' ? (
                    <View style={styles.cameraOption}>
                      <Ionicons name="camera" size={30} color={Theme.colors.primary} />
                    </View>
                  ) : (
                    <AvatarComponent type={avatar.type} size={60} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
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
  backButton: {
    padding: Theme.spacing.sm,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Theme.colors.text,
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: Theme.spacing.lg,
  },
  photoSection: {
    alignItems: 'center',
    paddingVertical: Theme.spacing.xl,
  },
  photoButton: {
    position: 'relative',
  },
  photoPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Theme.colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Theme.colors.surfaceLight,
  },
  section: {
    marginTop: Theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.sm,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.background,
    borderRadius: Theme.borderRadius.lg,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
    ...Theme.shadows.small,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: Theme.colors.text,
    paddingVertical: Theme.spacing.sm,
  },
  placeholderText: {
    color: Theme.colors.textSecondary,
  },
  saveButton: {
    backgroundColor: Theme.colors.primary,
    borderRadius: Theme.borderRadius.lg,
    paddingVertical: Theme.spacing.lg,
    marginTop: Theme.spacing.xl,
    marginBottom: Theme.spacing.xl,
    ...Theme.shadows.medium,
  },
  saveButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: Theme.colors.white,
    textAlign: 'center',
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  datePickerModal: {
    backgroundColor: Theme.colors.background,
    borderTopLeftRadius: Theme.borderRadius.xl,
    borderTopRightRadius: Theme.borderRadius.xl,
    paddingBottom: Theme.spacing.xl,
  },
  genderPickerModal: {
    backgroundColor: Theme.colors.background,
    borderTopLeftRadius: Theme.borderRadius.xl,
    borderTopRightRadius: Theme.borderRadius.xl,
    paddingBottom: Theme.spacing.xl,
    maxHeight: '50%',
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: Theme.colors.borderLight,
    borderRadius: 2,
    alignSelf: 'center',
    marginVertical: Theme.spacing.sm,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Theme.colors.text,
  },
  datePickerContainer: {
    paddingHorizontal: Theme.spacing.lg,
  },
  wheelContainer: {
    flexDirection: 'row',
    height: 200,
    marginVertical: Theme.spacing.lg,
  },
  wheel: {
    flex: 1,
    marginHorizontal: Theme.spacing.xs,
  },
  wheelItem: {
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: Theme.borderRadius.md,
    marginVertical: 2,
  },
  selectedWheelItem: {
    backgroundColor: Theme.colors.primary,
  },
  wheelItemText: {
    fontSize: 18,
    color: Theme.colors.text,
    textAlign: 'center',
  },
  selectedWheelItemText: {
    color: Theme.colors.white,
    fontWeight: '600',
  },
  doneButton: {
    backgroundColor: Theme.colors.primary,
    borderRadius: Theme.borderRadius.lg,
    paddingVertical: Theme.spacing.lg,
    marginHorizontal: Theme.spacing.lg,
    marginTop: Theme.spacing.lg,
    ...Theme.shadows.medium,
  },
  doneButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: Theme.colors.white,
    textAlign: 'center',
  },
  genderOptions: {
    paddingHorizontal: Theme.spacing.lg,
  },
  genderOption: {
    paddingVertical: Theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.borderLight,
  },
  genderOptionText: {
    fontSize: 16,
    color: Theme.colors.text,
  },
  // Photo picker modal styles
  photoPickerModal: {
    backgroundColor: Theme.colors.background,
    borderTopLeftRadius: Theme.borderRadius.xl,
    borderTopRightRadius: Theme.borderRadius.xl,
    paddingBottom: Theme.spacing.xl,
    maxHeight: '60%',
  },
  avatarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.lg,
  },
  avatarOption: {
    width: 80,
    height: 80,
    margin: Theme.spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraOption: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Theme.colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Theme.colors.primary,
    borderStyle: 'dashed',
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
});
