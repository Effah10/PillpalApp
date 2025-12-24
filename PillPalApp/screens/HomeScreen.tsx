import TutorialOverlay from '@/components/TutorialOverlay';
import { Theme } from '@/constants/Theme';
import { useData } from '@/context/DataContext';
import { useDate } from '@/context/DateContext';
import { useFontSize } from '@/context/FontSizeContext';
import { useLanguage } from '@/context/LanguageContext';
import { useTutorial } from '@/context/TutorialContext';
import { getPendingNotifications, scheduleNotification } from '@/services/NotificationsService';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, Dimensions, Image, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Avatar Component - Half-top human avatars
const AvatarComponent = ({ type, size = 50 }: { type: string; size?: number }) => {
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

export default function HomeScreen() {
  const router = useRouter();
  const { state, updateMedicationTaken, updateAppointmentStatus, markMedicationMissed, markAppointmentMissed, updateMedicationQuantity, updateMedication, deleteMedication, deleteAppointment, markMissedMedicationCompleted, markMissedAppointmentCompleted } = useData();

  // Simple toast utility
  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    Alert.alert(
      type === 'success' ? 'Success' : 'Error',
      message,
      [{ text: 'OK' }]
    );
  };
  const { dateState, setSelectedDate, isToday, formatDate, getDateString } = useDate();
  const { getFontSize } = useFontSize();
  const { t } = useLanguage();
  const { isTutorialActive, currentStep, nextStep, skipTutorial, hasSeenTutorial, startTutorial } = useTutorial();
  const dateScrollViewRef = useRef<ScrollView>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showProfileImageModal, setShowProfileImageModal] = useState(false);
  const [showMonthYearPicker, setShowMonthYearPicker] = useState(false);
  const [refilledMedications, setRefilledMedications] = useState<Set<string>>(new Set());
  const [tempSelectedMonth, setTempSelectedMonth] = useState(dateState.selectedDate.getMonth());
  const [tempSelectedYear, setTempSelectedYear] = useState(dateState.selectedDate.getFullYear());
  const [tutorialTargetElement, setTutorialTargetElement] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);

  
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  
  const currentMonth = months[dateState.selectedDate.getMonth()];
  const currentYear = dateState.selectedDate.getFullYear();

  // Get selected date in YYYY-MM-DD format
  const selectedDateString = getDateString(dateState.selectedDate);

  // Filter medications for selected date - show all medications for the selected date
  const selectedDateMedications = state.medications
    .filter(med => med.date === selectedDateString)
    .map(medication => ({
      ...medication,
      times: (medication.times || [])
        .filter(time => time && typeof time === 'string' && time.includes(':')) // Filter out invalid times
        .map(time => {
          try {
            const [hours, minutes] = time.split(':');
            const scheduledTime = new Date(dateState.selectedDate);
            scheduledTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
            const now = new Date();
            
            // Mark as overdue if time has passed and not taken
            const takenByTime = medication.takenByTime || {};
            const missedTimes = medication.missedTimes || {};
            const isOverdue = now > scheduledTime && !takenByTime[time] && !missedTimes[time];
            const isMissed = missedTimes[time];
            const isTaken = takenByTime[time];
            
            return {
              time,
              isOverdue,
              isMissed,
              isTaken,
              scheduledTime
            };
          } catch (error) {
            // Silently handle time processing errors
            return null;
          }
        })
        .filter(timeData => timeData !== null) // Remove null entries
    }))
    .filter(medication => medication.times.length > 0);

  
  // Filter appointments for selected date - show upcoming, missed, and completed
  const selectedDateAppointments = state.appointments.filter(apt => {
    const appointmentDate = getDateString(new Date(apt.dateTime));
    return appointmentDate === selectedDateString && (apt.status === 'upcoming' || apt.status === 'missed' || apt.status === 'completed');
  });

  // Update current time every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  // Schedule refill notifications for low stock medications
  useEffect(() => {
    const scheduleRefillNotifications = async () => {
      const lowStockMedications = state.medications.filter(med => 
        med.refillTracking && 
        med.remainingQuantity !== undefined && 
        med.remainingQuantity <= 10
      );

      for (const medication of lowStockMedications) {
        try {
          // Check if notification already exists for this medication
          const existingNotifications = await getPendingNotifications();
          const hasRefillNotification = existingNotifications.some(notif => 
            notif.content.data?.medicationId === medication.id && 
            notif.content.data?.notificationType === 'refill'
          );

          if (!hasRefillNotification) {
            // Schedule refill notification for 5 minutes from now (immediate for testing)
            const notificationTime = new Date();
            notificationTime.setMinutes(notificationTime.getMinutes() + 5);

            await scheduleNotification({
              title: '🔄 Time to Refill!',
              body: `${medication.name} is running low (${medication.remainingQuantity} ${medication.unit} remaining). Tap to refill.`,
              datetime: notificationTime,
              data: {
                medicationId: medication.id,
                notificationType: 'refill',
                medicationName: medication.name
              }
            });

            console.log(`📱 Scheduled refill notification for ${medication.name}`);
          }
        } catch (error) {
          console.error(`Failed to schedule refill notification for ${medication.name}:`, error);
        }
      }
    };

    if (state.medications.length > 0) {
      scheduleRefillNotifications();
    }
  }, [state.medications]);

  // Tutorial step mapping (in the exact order requested)
  const TUTORIAL_STEPS = [
    'activity', 'add', 'calendar', 'appointments', 'settings'
  ];

  // Handle tutorial positioning
  useEffect(() => {
    if (isTutorialActive) {
      const stepId = TUTORIAL_STEPS[currentStep];
      const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
      
      let targetElement = null;
      
      switch (stepId) {
        case 'activity':
          // Point to the bell icon (notifications) in top right
          targetElement = {
            x: screenWidth - 60, // Right side of screen
            y: 60, // Top area
            width: 40,
            height: 40,
          };
          break;
        case 'add':
          // Point to the floating add button in center of tab bar
          targetElement = {
            x: screenWidth / 2 - 30, // Center of screen
            y: screenHeight - 95, // Tab bar area (80px height + 15px padding)
            width: 60,
            height: 60,
          };
          break;
        case 'calendar':
          // Point to calendar tab icon (second tab) - moved up 1 inch and slightly right
          targetElement = {
            x: screenWidth * 0.25, // Second tab position (25% from left) - moved slightly right for better alignment
            y: screenHeight - 90, // Tab bar area - moved up 1 inch
            width: 40,
            height: 40,
          };
          break;
        case 'appointments':
          // Point to appointments tab icon (fourth tab) - moved up 1 inch and further left
          targetElement = {
            x: screenWidth * 0.65, // Fourth tab position (65% from left) - moved further left for better targeting
            y: screenHeight - 90, // Tab bar area - moved up 1 inch
            width: 40,
            height: 40,
          };
          break;
        case 'settings':
          // Point to settings tab icon (last tab) - moved up 1 inch
          targetElement = {
            x: screenWidth - 60, // Last tab position
            y: screenHeight - 90, // Tab bar area - moved up 1 inch
            width: 40,
            height: 40,
          };
          break;
      }
      
      if (targetElement) {
        setTutorialTargetElement(targetElement);
      }
    } else {
      setTutorialTargetElement(null);
    }
  }, [isTutorialActive, currentStep]);




  // Auto-scroll to current day when component mounts or month changes
  useEffect(() => {
    const currentDay = dateState.currentDate.getDate();
    const buttonWidth = 70 + Theme.spacing.md; // button width + margin
    const scrollPosition = (currentDay - 1) * buttonWidth;
    
    setTimeout(() => {
      dateScrollViewRef.current?.scrollTo({
        x: Math.max(0, scrollPosition - 100), // offset to show some previous days
        animated: true,
      });
    }, 100);
  }, [dateState.currentDate.getMonth(), dateState.currentDate.getFullYear()]);

  // Check for missed medications and appointments
  useEffect(() => {
    const now = new Date();
    const selectedDate = dateState.selectedDate;
    
    // Check medications for missed times
    selectedDateMedications.forEach(medication => {
      if (medication.times && Array.isArray(medication.times)) {
        medication.times.forEach(timeData => {
          if (timeData && timeData.time && typeof timeData.time === 'string') {
            try {
              const [hours, minutes] = timeData.time.split(':');
              const scheduledTime = new Date(selectedDate);
              scheduledTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
              
              // If time has passed and not taken, mark as missed
              const takenByTime = medication.takenByTime || {};
              const missedTimes = medication.missedTimes || {};
              if (now > scheduledTime && !takenByTime[timeData.time] && !missedTimes[timeData.time]) {
                markMedicationMissed(medication.id, timeData.time);
              }
            } catch (error) {
              // Silently handle time processing errors
            }
          }
        });
      }
    });

    // Check appointments for missed status
    selectedDateAppointments.forEach(appointment => {
      const appointmentTime = new Date(appointment.dateTime);
      
      // If appointment time has passed and not completed, mark as missed
      if (now > appointmentTime && appointment.status === 'upcoming') {
        markAppointmentMissed(appointment.id);
      }
    });
  }, [currentTime, selectedDateString, selectedDateMedications, selectedDateAppointments, markMedicationMissed, markAppointmentMissed]);

  const handleNotificationPress = () => {
    router.push('/activity');
  };

  const handleProfileImagePress = () => {
    if (state.profilePhoto) {
      setShowProfileImageModal(true);
    }
  };


  const handlePreviousDay = () => {
    const previousDay = new Date(dateState.selectedDate);
    previousDay.setDate(previousDay.getDate() - 1);
    setSelectedDate(previousDay);
  };

  const handleNextDay = () => {
    const nextDay = new Date(dateState.selectedDate);
    nextDay.setDate(nextDay.getDate() + 1);
    setSelectedDate(nextDay);
  };

  const handleMonthYearChange = (month: number, year: number) => {
    setTempSelectedMonth(month);
    setTempSelectedYear(year);
  };

  const applyMonthYearChange = () => {
    const newDate = new Date(tempSelectedYear, tempSelectedMonth, dateState.selectedDate.getDate());
    setSelectedDate(newDate);
    setShowMonthYearPicker(false);
  };

  const cancelMonthYearChange = () => {
    setTempSelectedMonth(dateState.selectedDate.getMonth());
    setTempSelectedYear(dateState.selectedDate.getFullYear());
    setShowMonthYearPicker(false);
  };

  const generateYearOptions = () => {
    const currentYear = new Date().getFullYear();
    const years = [];
    for (let year = currentYear - 5; year <= currentYear + 5; year++) {
      years.push(year);
    }
    return years;
  };

  // Update temporary state when modal opens
  useEffect(() => {
    if (showMonthYearPicker) {
      setTempSelectedMonth(dateState.selectedDate.getMonth());
      setTempSelectedYear(dateState.selectedDate.getFullYear());
    }
  }, [showMonthYearPicker, dateState.selectedDate]);

  const handleMedicationToggle = async (medicationId: string, time: string) => {
    const medication = state.medications.find(med => med.id === medicationId);
    if (medication) {
      const takenByTime = medication.takenByTime || {};
      const missedTimes = medication.missedTimes || {};
      const isTaken = takenByTime[time] || false;
      const isMissed = missedTimes[time] || false;
      
      if (isTaken) {
        // If currently taken, allow toggle back to upcoming
        await updateMedicationTaken(medicationId, time, false);
        
        // Update remaining quantity if refill tracking is enabled
        if (medication.refillTracking && medication.remainingQuantity !== undefined) {
          const newQuantity = medication.remainingQuantity + 1; // Adding back if untaking
          updateMedicationQuantity(medicationId, Math.max(0, newQuantity));
        }
        return;
      }
      
      if (isMissed) {
        // If currently missed, mark as completed late
        markMissedMedicationCompleted(medicationId, time);
      } else {
        // If upcoming, toggle normally
        await updateMedicationTaken(medicationId, time, !isTaken);
        
        // Update remaining quantity if refill tracking is enabled
        if (medication.refillTracking && medication.remainingQuantity !== undefined) {
          const newQuantity = isTaken 
            ? medication.remainingQuantity + 1  // Adding back if untaking
            : medication.remainingQuantity - 1; // Subtracting if taking
          updateMedicationQuantity(medicationId, Math.max(0, newQuantity));
        }
      }
    }
  };

  const handleAppointmentToggle = async (appointmentId: string) => {
    const appointment = state.appointments.find(apt => apt.id === appointmentId);
    if (appointment) {
      if (appointment.status === 'completed') {
        // If currently completed, allow toggle back to upcoming
        await updateAppointmentStatus(appointmentId, 'upcoming');
        return;
      }
      
      if (appointment.status === 'missed') {
        // If currently missed, mark as completed late
        markMissedAppointmentCompleted(appointmentId);
      } else {
        // If upcoming, toggle normally
        const newStatus = appointment.status === 'upcoming' ? 'completed' : 'upcoming';
        await updateAppointmentStatus(appointmentId, newStatus);
      }
    }
  };

  const handleMedicationLongPress = (medicationId: string, medicationName: string) => {
    Alert.alert(
      'Medication Options',
      `What would you like to do with "${medicationName}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Edit', 
          onPress: () => {
            // Navigate to edit medication screen
            router.push(`/add-medication?edit=true&id=${medicationId}`);
          }
        },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => handleDeleteMedication(medicationId, medicationName)
        }
      ]
    );
  };

  const handleAppointmentLongPress = (appointmentId: string, appointmentTitle: string) => {
    Alert.alert(
      'Appointment Options',
      `What would you like to do with "${appointmentTitle}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Edit', 
          onPress: () => {
            // Navigate to edit appointment screen
            router.push(`/add-appointment?edit=true&id=${appointmentId}`);
          }
        },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => handleDeleteAppointment(appointmentId, appointmentTitle)
        }
      ]
    );
  };

  const handleDeleteMedication = (medicationId: string, medicationName: string) => {
    Alert.alert(
      'Delete Medication',
      `Are you sure you want to delete "${medicationName}"? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => deleteMedication(medicationId)
        }
      ]
    );
  };

  const handleDeleteAppointment = (appointmentId: string, appointmentTitle: string) => {
    Alert.alert(
      'Delete Appointment',
      `Are you sure you want to delete "${appointmentTitle}"? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => deleteAppointment(appointmentId)
        }
      ]
    );
  };

  const handleRefillLongPress = (medicationId: string, medicationName: string) => {
    Alert.alert(
      'Refill Options',
      `What would you like to do with "${medicationName}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Edit Medication', 
          onPress: () => router.push(`/add-medication?edit=true&id=${medicationId}`)
        },
        { 
          text: 'Delete Refill Restock', 
          style: 'destructive',
          onPress: () => handleDeleteRefillAlert(medicationId)
        }
      ]
    );
  };

  const handleRefillMedication = async (medicationId: string) => {
    const medication = state.medications.find(med => med.id === medicationId);
    if (!medication) return;

    Alert.alert(
      'Refill Medication',
      `How many ${medication.unit} would you like to add to "${medication.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Add 10', 
          onPress: () => addMedicationQuantity(medicationId, 10)
        },
        { 
          text: 'Add 30', 
          onPress: () => addMedicationQuantity(medicationId, 30)
        },
        { 
          text: 'Custom', 
          onPress: () => showCustomRefillDialog(medicationId, medication.name)
        }
      ]
    );
  };

  const handleDeleteRefillAlert = (medicationId: string) => {
    const medication = state.medications.find(med => med.id === medicationId);
    if (!medication) return;

    Alert.alert(
      'Delete Refill Restock',
      `Are you sure you want to delete refill restock for "${medication.name}"? This will remove the card from the home screen.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => disableRefillTracking(medicationId)
        }
      ]
    );
  };

  const addMedicationQuantity = async (medicationId: string, quantityToAdd: number) => {
    try {
      const medication = state.medications.find(med => med.id === medicationId);
      if (!medication) return;

      const newQuantity = (medication.remainingQuantity || 0) + quantityToAdd;
      await updateMedication(medicationId, {
        ...medication,
        remainingQuantity: newQuantity,
        totalQuantity: (medication.totalQuantity || 0) + quantityToAdd
      });

      // Mark as refilled for UI feedback
      setRefilledMedications(prev => new Set([...prev, medicationId]));

      // Show success notification
      showToast(`${quantityToAdd} ${medication.unit} refilled for ${medication.name}`, 'success');

      // Schedule a success notification
      try {
        await scheduleNotification({
          title: '✅ Refill Complete!',
          body: `${quantityToAdd} ${medication.unit} of ${medication.name} has been refilled successfully.`,
          datetime: new Date(Date.now() + 2000), // 2 seconds from now
          data: {
            medicationId: medication.id,
            notificationType: 'refill_success',
            medicationName: medication.name,
            quantityAdded: quantityToAdd
          }
        });
      } catch (error) {
        console.error('Failed to schedule refill success notification:', error);
      }

    } catch (error) {
      console.error('Failed to update medication quantity:', error);
      showToast('Failed to update medication quantity', 'error');
    }
  };

  const disableRefillTracking = async (medicationId: string) => {
    try {
      const medication = state.medications.find(med => med.id === medicationId);
      if (!medication) return;

      // Completely remove refill tracking data to hide the card
      await updateMedication(medicationId, {
        ...medication,
        refillTracking: false,
        totalQuantity: undefined,
        remainingQuantity: undefined
      });

      // Remove from refilled medications set
      setRefilledMedications(prev => {
        const newSet = new Set(prev);
        newSet.delete(medicationId);
        return newSet;
      });

      showToast(`Refill restock deleted for ${medication.name}`, 'success');
    } catch (error) {
      console.error('Failed to delete refill restock:', error);
      showToast('Failed to delete refill restock', 'error');
    }
  };

  const showCustomRefillDialog = (medicationId: string, medicationName: string) => {
    Alert.prompt(
      'Custom Refill Amount',
      `Enter the number of ${state.medications.find(med => med.id === medicationId)?.unit || 'tablets'} to add to "${medicationName}":`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Add', 
          onPress: (quantity) => {
            const numQuantity = parseInt(quantity || '0');
            if (numQuantity > 0) {
              addMedicationQuantity(medicationId, numQuantity);
            } else {
              showToast('Please enter a valid quantity', 'error');
            }
          }
        }
      ],
      'plain-text',
      '',
      'numeric'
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
      default:
        return (
          <View style={styles.medicationIcon}>
            <Ionicons name="medical" size={32} color={Theme.colors.primary} />
          </View>
        );
    }
  };

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  // Medication Card Component with Long Press
  const MedicationCard = ({ medication, timeData, timeIndex }: { medication: any, timeData: any, timeIndex: number }) => {
    const { time, isOverdue, isMissed, isTaken } = timeData;

    return (
      <TouchableOpacity
        style={[styles.medicationCard, isMissed && styles.medicationCardMissed]}
        onLongPress={() => handleMedicationLongPress(medication.id, medication.name)}
        onPress={() => handleMedicationToggle(medication.id, time)}
        delayLongPress={500}
      >
        <View style={styles.medicationInfo}>
          <View style={styles.medicationImageContainer}>
            {renderMedicationIcon(medication.type)}
          </View>
          <View style={styles.medicationDetails}>
            <Text style={styles.medicationDosage}>{medication.dosage || '1 dose'}</Text>
            <Text style={[styles.medicationName, { fontSize: getFontSize(16) }]}>{medication.name}</Text>
            <View style={styles.timeContainer}>
              <Ionicons name="time" size={16} color={Theme.colors.textSecondary} />
              <Text style={styles.medicationTime}>{formatTime(time)}</Text>
            </View>
            {medication.mealOption && medication.mealOption !== 'Never mind' && (
              <View style={styles.mealContainer}>
                <Ionicons name="restaurant" size={14} color={Theme.colors.textSecondary} />
                <Text style={styles.mealText}>{medication.mealOption}</Text>
              </View>
            )}
            {isMissed && (
              <Text style={styles.missedText}>Missed</Text>
            )}
            {isOverdue && !isMissed && (
              <Text style={styles.overdueText}>Overdue</Text>
            )}
          </View>
        </View>
        <View style={styles.radioButton}>
          <View style={[
            styles.radioButtonOuter,
            isTaken && styles.radioButtonFilled,
            isMissed && styles.radioButtonMissed
          ]}>
            {isTaken && (
              <Ionicons name="checkmark" size={16} color="#FFFFFF" />
            )}
            {isMissed && !isTaken && (
              <Ionicons name="close" size={16} color="#FFFFFF" />
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  // Appointment Card Component with Long Press
  const AppointmentCard = ({ appointment }: { appointment: any }) => {
    const appointmentDate = new Date(appointment.dateTime);
    const timeText = appointmentDate.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
    const isMissed = appointment.status === 'missed';

    return (
      <TouchableOpacity
        style={[styles.appointmentCard, isMissed && styles.appointmentCardMissed]}
        onLongPress={() => handleAppointmentLongPress(appointment.id, appointment.title)}
        onPress={() => handleAppointmentToggle(appointment.id)}
        delayLongPress={500}
      >
        <View style={styles.appointmentInfo}>
          <View style={styles.appointmentIcon}>
            <Ionicons name="calendar" size={24} color={Theme.colors.primary} />
          </View>
          <View style={styles.appointmentDetails}>
            <Text style={[styles.appointmentTitle, { fontSize: getFontSize(16) }]}>{appointment.title}</Text>
            <View style={styles.timeContainer}>
              <Ionicons name="calendar" size={16} color={Theme.colors.textSecondary} />
              <Text style={styles.appointmentTime}>{timeText}</Text>
            </View>
            {isMissed && (
              <Text style={styles.missedText}>Missed</Text>
            )}
          </View>
        </View>
        <View style={styles.radioButton}>
          <View style={[
            styles.radioButtonOuter,
            appointment.status === 'completed' && styles.radioButtonFilled,
            isMissed && styles.radioButtonMissed
          ]}>
            {appointment.status === 'completed' && (
              <Ionicons name="checkmark" size={16} color="#FFFFFF" />
            )}
            {isMissed && (
              <Ionicons name="close" size={16} color="#FFFFFF" />
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Background with wave pattern */}
      <View style={styles.backgroundPattern} />
      
      <SafeAreaView style={styles.safeArea}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Header Section */}
          <View style={styles.header}>
            <View style={styles.profileSection}>
              <TouchableOpacity 
                style={styles.avatar} 
                onPress={handleProfileImagePress}
                disabled={!state.profilePhoto}
              >
                {state.profilePhoto && state.profilePhoto.startsWith('avatar') ? (
                  <AvatarComponent type={state.profilePhoto} size={50} />
                ) : state.profilePhoto && state.profilePhoto.startsWith('file://') ? (
                  <Image source={{ uri: state.profilePhoto }} style={styles.avatarImage} />
                ) : (
                  <Text style={styles.avatarText}>{(state.username || 'U').charAt(0).toUpperCase()}</Text>
                )}
              </TouchableOpacity>
              <View style={styles.greetingContainer}>
                <Text style={[styles.greeting, { fontSize: getFontSize(24) }]}>{t('hello')}, {state.preferredName || state.username || 'User'} 👋</Text>
                <View style={styles.dateContainer}>
                  <TouchableOpacity 
                    style={styles.monthYearButton}
                    onPress={() => setShowMonthYearPicker(true)}
                  >
                    <Text style={[styles.monthYear, { fontSize: getFontSize(16) }]}>{currentMonth} {currentYear}</Text>
                    <Ionicons name="chevron-down" size={16} color={Theme.colors.textSecondary} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
            <TouchableOpacity style={styles.notificationButton} onPress={handleNotificationPress}>
              <Ionicons name="notifications" size={26} color={Theme.colors.text} />
              {state.notificationCount > 0 && (
                <View style={styles.notificationBadge}>
                  <Text style={styles.notificationCount}>
                    {state.notificationCount > 99 ? '99+' : state.notificationCount}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>

          {/* Date Selector */}
          <View style={styles.dateSelector}>
            <ScrollView 
              ref={dateScrollViewRef}
              horizontal 
              showsHorizontalScrollIndicator={false} 
              contentContainerStyle={styles.dateScrollContent}
            >
              {(() => {
                const currentMonth = dateState.selectedDate.getMonth();
                const currentYear = dateState.selectedDate.getFullYear();
                const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
                
                return Array.from({ length: daysInMonth }, (_, i) => {
                  const dayNum = i + 1;
                  const date = new Date(currentYear, currentMonth, dayNum);
                  const dayName = days[date.getDay()];
                  const isSelected = getDateString(date) === selectedDateString;
                  const isCurrentDay = isToday(date);
                
                return (
                    <TouchableOpacity 
                      key={dayNum} 
                      style={[
                        styles.dateButton, 
                        isSelected && styles.dateButtonActive,
                        isCurrentDay && !isSelected && styles.dateButtonToday
                      ]}
                      onPress={() => setSelectedDate(date)}
                    >
                      <Text style={[
                        styles.dateButtonText, 
                        isSelected && styles.dateButtonTextActive,
                        isCurrentDay && !isSelected && styles.dateButtonTextToday
                      ]}>
                      {dayNum}
                    </Text>
                      <Text style={[
                        styles.dateButtonDay, 
                        isSelected && styles.dateButtonDayActive,
                        isCurrentDay && !isSelected && styles.dateButtonDayToday
                      ]}>
                      {dayName}
                    </Text>
                  </TouchableOpacity>
                );
                });
              })()}
            </ScrollView>
          </View>

          {/* Main Content */}
          <View style={styles.content}>
            {/* Medications Section */}
            <View style={styles.sectionContainer}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>{t('toTake')}</Text>
                <View style={styles.navigationArrows}>
                  <TouchableOpacity style={styles.arrowButton} onPress={handlePreviousDay}>
                    <Ionicons name="chevron-back" size={20} color={Theme.colors.textSecondary} />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.arrowButton} onPress={handleNextDay}>
                    <Ionicons name="chevron-forward" size={20} color={Theme.colors.textSecondary} />
                  </TouchableOpacity>
                </View>
              </View>

              <ScrollView style={styles.medicationsScroll} showsVerticalScrollIndicator={false}>
                {selectedDateMedications.length === 0 ? (
                  <View style={styles.emptyState}>
                    <Text style={styles.emptyStateText}>
                      {isToday(dateState.selectedDate) 
                        ? 'No medications scheduled for today' 
                        : `No medications scheduled for ${formatDate(dateState.selectedDate, 'short')}`
                      }
                    </Text>
                  </View>
                ) : (
                  selectedDateMedications.map((medication) => 
                    medication.times.map((timeData, timeIndex) => (
                      <MedicationCard 
                        key={`${medication.id}-${timeData.time}`}
                        medication={medication}
                        timeData={timeData}
                        timeIndex={timeIndex}
                      />
                    ))
                  )
                )}
              </ScrollView>
            </View>

            {/* Refill Tracking Section */}
            {(() => {
              const lowStockMedications = state.medications.filter(med => 
                med.refillTracking && 
                med.remainingQuantity !== undefined && 
                med.remainingQuantity <= 10
              );
              
              // Hide the entire section if no low stock medications
              if (lowStockMedications.length === 0) return null;
              
              return (
                <View style={styles.sectionContainer}>
                  <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Time to Restock</Text>
                    <Ionicons name="warning" size={20} color={Theme.colors.error} />
                  </View>
                  
                  <ScrollView style={styles.refillScroll} showsVerticalScrollIndicator={false}>
                    {lowStockMedications.map((medication) => {
                      const isRefilled = refilledMedications.has(medication.id);
                      const isStillLowStock = medication.remainingQuantity !== undefined && medication.remainingQuantity <= 10;
                      
                      // Don't show card if it's been refilled and no longer low stock
                      if (isRefilled && !isStillLowStock) {
                        return null;
                      }
                      
                      return (
                        <TouchableOpacity 
                          key={medication.id} 
                          style={[
                            styles.refillCard,
                            isRefilled && styles.refillCardRefilled
                          ]}
                          onPress={() => {
                            // Navigate to edit medication screen
                            router.push(`/add-medication?edit=true&id=${medication.id}`);
                          }}
                          onLongPress={() => {
                            handleRefillLongPress(medication.id, medication.name);
                          }}
                        >
                          <View style={styles.refillInfo}>
                            <View style={[
                              styles.refillIconContainer,
                              isRefilled && styles.refillIconContainerRefilled
                            ]}>
                              <Ionicons 
                                name={isRefilled ? "checkmark-circle" : "refresh"} 
                                size={24} 
                                color={isRefilled ? Theme.colors.success : Theme.colors.error} 
                              />
                            </View>
                            <View style={styles.refillDetails}>
                              <Text style={styles.refillName}>{medication.name}</Text>
                              <Text style={[
                                styles.refillQuantity,
                                isRefilled && styles.refillQuantityRefilled
                              ]}>
                                {isRefilled 
                                  ? `✅ Refilled! (${medication.remainingQuantity} ${medication.unit} available)`
                                  : `${medication.remainingQuantity} ${medication.unit} remaining`
                                }
                              </Text>
                            </View>
                          </View>
                          <TouchableOpacity 
                            style={[
                              styles.refillButton,
                              isRefilled && styles.refillButtonRefilled
                            ]}
                            onPress={(e) => {
                              e.stopPropagation();
                              if (isRefilled) {
                                // If already refilled, just show success message
                                showToast(`${medication.name} has already been refilled!`, 'success');
                              } else {
                                handleRefillMedication(medication.id);
                              }
                            }}
                          >
                            <Text style={[
                              styles.refillButtonText,
                              isRefilled && styles.refillButtonTextRefilled
                            ]}>
                              {isRefilled ? 'Refilled' : 'Refill'}
                            </Text>
                          </TouchableOpacity>
                        </TouchableOpacity>
                      );
                    })}
                  </ScrollView>
                </View>
              );
            })()}

            {/* Appointments Section */}
            <View style={styles.sectionContainer}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>{t('todaysAppointments')}</Text>
              </View>

              <ScrollView style={styles.appointmentsScroll} showsVerticalScrollIndicator={false}>
                {selectedDateAppointments.length === 0 ? (
                  <View style={styles.emptyState}>
                    <Text style={styles.emptyStateText}>
                      {isToday(dateState.selectedDate) 
                        ? 'No appointments scheduled for today' 
                        : `No appointments scheduled for ${formatDate(dateState.selectedDate, 'short')}`
                      }
                    </Text>
                  </View>
                ) : (
                  selectedDateAppointments.map((appointment) => (
                    <AppointmentCard 
                      key={appointment.id}
                      appointment={appointment}
                    />
                  ))
                )}
              </ScrollView>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>

      {/* Profile Image Modal */}
      <Modal
        visible={showProfileImageModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowProfileImageModal(false)}
      >
        <View style={styles.profileImageModalOverlay}>
          <TouchableOpacity 
            style={styles.profileImageModalCloseArea}
            onPress={() => setShowProfileImageModal(false)}
            activeOpacity={1}
          >
            <View style={styles.profileImageModalContent}>
              <TouchableOpacity 
                style={styles.profileImageModalCloseButton}
                onPress={() => setShowProfileImageModal(false)}
              >
                <Ionicons name="close" size={30} color={Theme.colors.white} />
              </TouchableOpacity>
              
              {state.profilePhoto && state.profilePhoto.startsWith('avatar') ? (
                <AvatarComponent type={state.profilePhoto} size={300} />
              ) : state.profilePhoto && state.profilePhoto.startsWith('file://') ? (
                <View style={styles.profileImageModalContainer}>
                  <Image 
                    source={{ uri: state.profilePhoto }} 
                    style={styles.profileImageModalImage}
                    resizeMode="cover"
                  />
                </View>
              ) : null}
            </View>
          </TouchableOpacity>
        </View>
      </Modal>

      {/* Month/Year Picker Modal */}
      <Modal
        visible={showMonthYearPicker}
        animationType="slide"
        transparent={true}
        onRequestClose={cancelMonthYearChange}
      >
        <View style={styles.pickerOverlay}>
          <View style={styles.pickerContent}>
            <View style={styles.pickerHeader}>
              <TouchableOpacity 
                style={styles.pickerCancelButton}
                onPress={cancelMonthYearChange}
              >
                <Text style={styles.pickerCancelText}>Cancel</Text>
              </TouchableOpacity>
              <Text style={styles.pickerTitle}>Select Month & Year</Text>
              <TouchableOpacity 
                style={styles.pickerDoneButton}
                onPress={applyMonthYearChange}
              >
                <Text style={styles.pickerDoneText}>Done</Text>
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.pickerScroll} showsVerticalScrollIndicator={false}>
              <View style={styles.monthsGrid}>
                {months.map((month, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.monthButton,
                      index === tempSelectedMonth && styles.monthButtonActive
                    ]}
                    onPress={() => handleMonthYearChange(index, tempSelectedYear)}
                  >
                    <Text style={[
                      styles.monthButtonText,
                      index === tempSelectedMonth && styles.monthButtonTextActive
                    ]}>
                      {month}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              
              <View style={styles.yearsSection}>
                <Text style={styles.yearsTitle}>Year</Text>
                <View style={styles.yearsGrid}>
                  {generateYearOptions().map((year) => (
                    <TouchableOpacity
                      key={year}
                      style={[
                        styles.yearButton,
                        year === tempSelectedYear && styles.yearButtonActive
                      ]}
                      onPress={() => handleMonthYearChange(tempSelectedMonth, year)}
                    >
                      <Text style={[
                        styles.yearButtonText,
                        year === tempSelectedYear && styles.yearButtonTextActive
                      ]}>
                        {year}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
      
      {/* Tutorial Overlay */}
      <TutorialOverlay
        visible={isTutorialActive}
        currentStep={currentStep}
        onNext={nextStep}
        onSkip={skipTutorial}
        targetElement={tutorialTargetElement}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.backgroundWarm,
    width: '100%',
  },
  backgroundPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Theme.colors.backgroundWarm,
    opacity: 0.1,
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.lg,
    paddingTop: Theme.spacing.md,
    paddingBottom: Theme.spacing.lg,
    width: '100%',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
    shadowColor: Theme.colors.primary,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Theme.colors.white,
  },
  avatarImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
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
  greetingContainer: {
    flex: 1,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.sm,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.xs,
  },
  monthYear: {
    fontSize: 20,
    color: Theme.colors.text,
    fontWeight: '600',
  },
  monthYearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.xs,
  },
  notificationButton: {
    position: 'relative',
    padding: Theme.spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  notificationBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#FF3B30',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  notificationCount: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  dateSelector: {
    marginBottom: Theme.spacing.lg,
  },
  dateScrollContent: {
    paddingHorizontal: Theme.spacing.lg,
  },
  dateButton: {
    width: 70,
    height: 100,
    borderRadius: 35,
    backgroundColor: Theme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dateButtonActive: {
    backgroundColor: Theme.colors.primary,
    borderColor: Theme.colors.primary,
  },
  dateButtonToday: {
    backgroundColor: Theme.colors.surfaceLight,
    borderColor: Theme.colors.primary,
    borderWidth: 2,
  },
  dateButtonText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Theme.colors.text,
    marginBottom: 4,
  },
  dateButtonTextActive: {
    color: Theme.colors.white,
  },
  dateButtonTextToday: {
    color: Theme.colors.primary,
    fontWeight: 'bold',
  },
  dateButtonDay: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    fontWeight: '500',
  },
  dateButtonDayActive: {
    color: Theme.colors.white,
  },
  dateButtonDayToday: {
    color: Theme.colors.primary,
    fontWeight: '600',
  },
  content: {
    backgroundColor: Theme.colors.background,
    borderTopLeftRadius: Theme.borderRadius.xl,
    borderTopRightRadius: Theme.borderRadius.xl,
    paddingHorizontal: Theme.spacing.lg,
    paddingTop: Theme.spacing.lg,
    paddingBottom: 120, // Space for bottom navigation
    minHeight: '100%',
    width: '100%',
  },
  sectionContainer: {
    marginBottom: Theme.spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Theme.colors.text,
  },
  navigationArrows: {
    flexDirection: 'row',
    gap: Theme.spacing.sm,
  },
  arrowButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  medicationsScroll: {
    maxHeight: 200,
  },
  appointmentsScroll: {
    maxHeight: 200,
  },
  medicationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.xxl,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  medicationInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  medicationImageContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Theme.colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
  },
  bicoloredCapsule: {
    width: 45,
    height: 22,
    flexDirection: 'row',
    borderRadius: 11,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },
  capsuleTopHalf: {
    width: 22.5,
    height: 22,
    backgroundColor: '#4FC3F7', // Light blue/teal
    borderRadius: 11,
  },
  capsuleBottomHalf: {
    width: 22.5,
    height: 22,
    backgroundColor: '#FFFFFF',
    borderRadius: 11,
    marginLeft: -1,
  },
  roundSoftgel: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFB74D', // Orange softgel
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },
  softgelGloss: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    position: 'absolute',
    top: 4,
    left: 6,
  },
  medicationDetails: {
    flex: 1,
  },
  medicationDosage: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    marginBottom: 4,
  },
  medicationName: {
    fontSize: 18,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: 4,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  medicationTime: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    fontWeight: '500',
  },
  mealContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  mealText: {
    fontSize: 12,
    color: Theme.colors.textSecondary,
    fontWeight: '400',
    fontStyle: 'italic',
  },
  radioButton: {
    padding: Theme.spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#C0C0C0',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  radioButtonFilled: {
    backgroundColor: Theme.colors.primary,
    borderColor: Theme.colors.primary,
  },
  radioButtonMissed: {
    backgroundColor: Theme.colors.error,
    borderColor: Theme.colors.error,
  },
  medicationCardMissed: {
    borderColor: Theme.colors.error,
    borderWidth: 1,
  },
  appointmentCardMissed: {
    borderColor: Theme.colors.error,
    borderWidth: 1,
  },
  missedText: {
    fontSize: 12,
    color: Theme.colors.error,
    fontWeight: '600',
    marginTop: 4,
  },
  overdueText: {
    fontSize: 12,
    color: Theme.colors.warning,
    fontWeight: '600',
    marginTop: 4,
  },
  appointmentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.xxl,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  appointmentInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  appointmentIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
  },
  appointmentDetails: {
    flex: 1,
  },
  appointmentTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: 4,
  },
  appointmentSubtitle: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    marginBottom: 4,
  },
  appointmentTime: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    fontWeight: '500',
  },
  emptyState: {
    padding: Theme.spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyStateText: {
    fontSize: 16,
    color: Theme.colors.textSecondary,
    textAlign: 'center',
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
  refillScroll: {
    maxHeight: 150,
  },
  refillCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Theme.colors.white,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Theme.colors.error,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  refillCardRefilled: {
    borderColor: Theme.colors.success,
    backgroundColor: '#F0FDF4', // Light green background
  },
  refillInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  refillIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Theme.colors.backgroundWarm,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
  },
  refillIconContainerRefilled: {
    backgroundColor: '#F0FDF4', // Light green background
  },
  refillDetails: {
    flex: 1,
  },
  refillName: {
    fontSize: Theme.typography.bodyLarge.fontSize,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: 2,
  },
  refillQuantity: {
    fontSize: Theme.typography.caption.fontSize,
    color: Theme.colors.error,
    fontWeight: '500',
  },
  refillQuantityRefilled: {
    color: Theme.colors.success,
  },
  refillButton: {
    backgroundColor: Theme.colors.error,
    borderRadius: Theme.borderRadius.md,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
  },
  refillButtonRefilled: {
    backgroundColor: Theme.colors.success,
  },
  refillButtonText: {
    fontSize: Theme.typography.caption.fontSize,
    fontWeight: '600',
    color: Theme.colors.white,
  },
  refillButtonTextRefilled: {
    color: Theme.colors.white,
  },
  // Profile Image Modal styles
  profileImageModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImageModalCloseArea: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImageModalContent: {
    width: '90%',
    height: '80%',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  profileImageModalCloseButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    zIndex: 1,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImageModalContainer: {
    width: 300,
    height: 300,
    borderRadius: 150,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  profileImageModalImage: {
    width: '100%',
    height: '100%',
  },
  // Month/Year Picker Styles
  pickerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pickerContent: {
    backgroundColor: Theme.colors.background,
    borderRadius: Theme.borderRadius.xl,
    width: '90%',
    maxHeight: '70%',
    paddingBottom: Theme.spacing.lg,
  },
  pickerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.borderLight,
  },
  pickerTitle: {
    fontSize: Theme.typography.h4.fontSize,
    fontWeight: Theme.typography.h4.fontWeight,
    color: Theme.colors.text,
  },
  pickerCancelButton: {
    padding: Theme.spacing.sm,
  },
  pickerCancelText: {
    fontSize: Theme.typography.body.fontSize,
    color: Theme.colors.textSecondary,
    fontWeight: '500',
  },
  pickerDoneButton: {
    padding: Theme.spacing.sm,
  },
  pickerDoneText: {
    fontSize: Theme.typography.body.fontSize,
    color: Theme.colors.primary,
    fontWeight: '600',
  },
  pickerScroll: {
    maxHeight: 400,
  },
  monthsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: Theme.spacing.xl,
    paddingHorizontal: Theme.spacing.lg,
    paddingTop: Theme.spacing.lg,
  },
  monthButton: {
    width: '30%',
    paddingVertical: Theme.spacing.md,
    paddingHorizontal: Theme.spacing.sm,
    marginBottom: Theme.spacing.sm,
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
  },
  monthButtonActive: {
    backgroundColor: Theme.colors.primary,
    borderColor: Theme.colors.primary,
  },
  monthButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Theme.colors.text,
  },
  monthButtonTextActive: {
    color: Theme.colors.white,
  },
  yearsSection: {
    marginTop: Theme.spacing.lg,
    paddingHorizontal: Theme.spacing.lg,
  },
  yearsTitle: {
    fontSize: Theme.typography.h4.fontSize,
    fontWeight: Theme.typography.h4.fontWeight,
    color: Theme.colors.text,
    marginBottom: Theme.spacing.md,
  },
  yearsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  yearButton: {
    width: '18%',
    paddingVertical: Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.xs,
    marginBottom: Theme.spacing.sm,
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
  },
  yearButtonActive: {
    backgroundColor: Theme.colors.primary,
    borderColor: Theme.colors.primary,
  },
  yearButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Theme.colors.text,
  },
  yearButtonTextActive: {
    color: Theme.colors.white,
  },
});
