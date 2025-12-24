/**
 * DataContext - Centralized state management for PillPal app
 * 
 * Features:
 * - Medication and appointment management with notification ID persistence
 * - Activity logging and tracking
 * - Notification scheduling and management
 * - User profile and settings
 * - Data persistence with AsyncStorage
 * 
 * Notification Management:
 * - Automatic notification scheduling when adding medications/appointments
 * - Notification ID persistence in data models (notificationIds: string[])
 * - Utility functions: rescheduleAllFutureNotifications(), cancelNotificationsForItem()
 * - Toast notifications for user feedback on all operations
 * 
 * Usage Examples:
 * - rescheduleAllFutureNotifications(): Call when app restarts or notifications re-enabled
 * - cancelNotificationsForItem(itemId, 'medication'): Cancel notifications for specific item
 * - All operations show toast feedback to user
 */

import { notificationsService, setMissedNotificationCallback } from '@/services/NotificationsService';
import {
    ActivityDB,
    addAppointment as addAppointmentDB,
    addMedication as addMedicationDB,
    AppointmentDB,
    clearAllActivity as clearAllActivityDB,
    clearAllData as clearAllDataDB,
    deleteActivity as deleteActivityDB,
    deleteAppointment as deleteAppointmentDB,
    deleteMedication as deleteMedicationDB,
    getAllActivity,
    getAllAppointments,
    getAllMedications,
    initDB,
    logActivity as logActivityDB,
    MedicationDB,
    migrateFromAsyncStorage
} from '@/services/db';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import React, { createContext, ReactNode, useCallback, useContext, useEffect, useReducer, useState } from 'react';
import { Alert } from 'react-native';

// Types
export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string; // e.g., "Once per day", "Twice per day", "As needed"
  type: 'Pill' | 'Capsule' | 'Syrup' | 'Injection';
  date: string; // YYYY-MM-DD format
  times: string[]; // Array of time strings like "08:30", "14:00"
  takenByTime: Record<string, boolean>; // { "08:30": true, "14:00": false }
  missedTimes: Record<string, boolean>; // { "08:30": true, "14:00": false }
  refillTracking: boolean;
  totalQuantity?: number; // Total quantity when refill tracking is enabled
  remainingQuantity?: number; // Remaining quantity
  unit?: string; // tablets, ml, etc.
  mealOption: 'Before meal' | 'After meal' | 'With meal' | 'Never mind';
  notificationsEnabled: boolean;
  soundKey: string;
  notificationIds: string[]; // Array of notification IDs for each scheduled time
}

export interface Appointment {
  id: string;
  title: string;
  dateTime: string; // ISO string
  status: 'upcoming' | 'completed' | 'missed';
  notificationsEnabled: boolean;
  soundKey: string;
  notificationIds: string[]; // Array of notification IDs for appointment reminders
}

export interface Activity {
  id: string;
  type: 'medication' | 'appointment' | 'notification';
  name: string;
  time: string; // ISO string
  status: 'completed' | 'missed' | 'upcoming';
  details?: string; // Additional details like dosage, time of day, etc.
}

export interface DataState {
  medications: Medication[];
  appointments: Appointment[];
  activities: Activity[];
  lastViewedActivityTimestamp: string | null; // ISO string of when user last viewed activities
  notificationCount: number; // Counter for unviewed notifications
  username: string; // User's full name
  preferredName: string; // User's preferred name to be addressed by
  profilePhoto: string; // User's profile photo (URI or avatar type)
  dateOfBirth: string; // User's date of birth
  gender: string; // User's gender
  notificationPermissions: {
    granted: boolean;
    canAskAgain: boolean;
    status: string;
  };
  globalNotificationSettings: {
    medicationReminders: boolean;
    appointmentReminders: boolean;
  };
}

// Actions
type DataAction =
  | { type: 'ADD_MEDICATION'; payload: Medication }
  | { type: 'ADD_APPOINTMENT'; payload: Appointment }
  | { type: 'ADD_ACTIVITY'; payload: Activity }
  | { type: 'DELETE_ACTIVITY'; payload: { activityId: string } }
  | { type: 'DELETE_MEDICATION'; payload: { medicationId: string } }
  | { type: 'DELETE_APPOINTMENT'; payload: { appointmentId: string } }
  | { type: 'UPDATE_MEDICATION'; payload: Medication }
  | { type: 'UPDATE_APPOINTMENT'; payload: Appointment }
  | { type: 'CLEAR_ALL_DATA' }
  | { type: 'UPDATE_MEDICATION_TAKEN'; payload: { medicationId: string; time: string; taken: boolean } }
  | { type: 'UPDATE_APPOINTMENT_STATUS'; payload: { appointmentId: string; status: 'upcoming' | 'completed' | 'missed' } }
  | { type: 'MARK_MEDICATION_MISSED'; payload: { medicationId: string; time: string } }
  | { type: 'MARK_APPOINTMENT_MISSED'; payload: { appointmentId: string } }
  | { type: 'UPDATE_MEDICATION_QUANTITY'; payload: { medicationId: string; remainingQuantity: number } }
  | { type: 'LOAD_DATA'; payload: { medications: Medication[]; appointments: Appointment[]; activities: Activity[]; lastViewedActivityTimestamp: string | null; username: string; preferredName: string; profilePhoto: string; dateOfBirth: string; gender: string } }
  | { type: 'UPDATE_LAST_VIEWED_ACTIVITY'; payload: { timestamp: string } }
  | { type: 'INCREMENT_NOTIFICATION_COUNT' }
  | { type: 'RESET_NOTIFICATION_COUNT' }
  | { type: 'CLEAR_ALL_ACTIVITIES' }
  | { type: 'UPDATE_USERNAME'; payload: { username: string } }
  | { type: 'UPDATE_PREFERRED_NAME'; payload: { preferredName: string } }
  | { type: 'UPDATE_PROFILE_PHOTO'; payload: { profilePhoto: string } }
  | { type: 'UPDATE_DATE_OF_BIRTH'; payload: { dateOfBirth: string } }
  | { type: 'UPDATE_GENDER'; payload: { gender: string } }
  | { type: 'UPDATE_NOTIFICATION_PERMISSIONS'; payload: { granted: boolean; canAskAgain: boolean; status: string } }
  | { type: 'UPDATE_GLOBAL_NOTIFICATION_SETTINGS'; payload: { medicationReminders: boolean; appointmentReminders: boolean } };

// Initial state
const initialState: DataState = {
  medications: [],
  appointments: [],
  activities: [],
  lastViewedActivityTimestamp: null,
  notificationCount: 0,
  username: '',
  preferredName: '',
  profilePhoto: '',
  dateOfBirth: '',
  gender: '',
  notificationPermissions: {
    granted: false,
    canAskAgain: true,
    status: 'undetermined',
  },
  globalNotificationSettings: {
    medicationReminders: true,
    appointmentReminders: true,
  },
};

// Reducer
function dataReducer(state: DataState, action: DataAction): DataState {
  switch (action.type) {
    case 'ADD_MEDICATION':
      return {
        ...state,
        medications: [...state.medications, action.payload],
      };
    case 'ADD_APPOINTMENT':
      return {
        ...state,
        appointments: [...state.appointments, action.payload],
      };
    case 'ADD_ACTIVITY':
      return {
        ...state,
        activities: [action.payload, ...state.activities], // Add to beginning for chronological order
      };
    case 'DELETE_ACTIVITY':
      return {
        ...state,
        activities: state.activities.filter(activity => activity.id !== action.payload.activityId),
      };
    case 'DELETE_MEDICATION':
      return {
        ...state,
        medications: state.medications.filter(med => med.id !== action.payload.medicationId),
        activities: state.activities.filter(activity => 
          !(activity.type === 'medication' && activity.name === state.medications.find(m => m.id === action.payload.medicationId)?.name)
        ),
      };
    case 'DELETE_APPOINTMENT':
      return {
        ...state,
        appointments: state.appointments.filter(apt => apt.id !== action.payload.appointmentId),
        activities: state.activities.filter(activity => 
          !(activity.type === 'appointment' && activity.name === state.appointments.find(a => a.id === action.payload.appointmentId)?.title)
        ),
      };
    case 'UPDATE_MEDICATION':
      return {
        ...state,
        medications: state.medications.map(med => 
          med.id === action.payload.id ? action.payload : med
        ),
      };
    case 'UPDATE_APPOINTMENT':
      return {
        ...state,
        appointments: state.appointments.map(apt => 
          apt.id === action.payload.id ? action.payload : apt
        ),
      };
    case 'CLEAR_ALL_DATA':
      return {
        medications: [],
        appointments: [],
        activities: [],
        lastViewedActivityTimestamp: null,
        notificationCount: 0,
        username: '',
        preferredName: '',
        profilePhoto: '',
        dateOfBirth: '',
        gender: '',
        notificationPermissions: {
          granted: false,
          canAskAgain: true,
          status: 'undetermined',
        },
        globalNotificationSettings: {
          medicationReminders: true,
          appointmentReminders: true,
        },
      };
    case 'UPDATE_MEDICATION_TAKEN':
      return {
        ...state,
        medications: state.medications.map(med =>
          med.id === action.payload.medicationId
            ? {
                ...med,
                takenByTime: {
                  ...med.takenByTime,
                  [action.payload.time]: action.payload.taken,
                },
              }
            : med
        ),
      };
    case 'UPDATE_APPOINTMENT_STATUS':
      return {
        ...state,
        appointments: state.appointments.map(apt =>
          apt.id === action.payload.appointmentId
            ? { ...apt, status: action.payload.status }
            : apt
        ),
      };
    case 'MARK_MEDICATION_MISSED':
      return {
        ...state,
        medications: state.medications.map(med =>
          med.id === action.payload.medicationId
            ? {
                ...med,
                takenByTime: {
                  ...med.takenByTime,
                  [action.payload.time]: false, // Mark as not taken
                },
                missedTimes: {
                  ...med.missedTimes,
                  [action.payload.time]: true, // Mark as missed
                },
              }
            : med
        ),
      };
    case 'MARK_APPOINTMENT_MISSED':
      return {
        ...state,
        appointments: state.appointments.map(apt =>
          apt.id === action.payload.appointmentId
            ? { ...apt, status: 'missed' }
            : apt
        ),
      };
    case 'UPDATE_MEDICATION_QUANTITY':
      return {
        ...state,
        medications: state.medications.map(med =>
          med.id === action.payload.medicationId
            ? { ...med, remainingQuantity: action.payload.remainingQuantity }
            : med
        ),
      };
    case 'LOAD_DATA':
      return {
        medications: action.payload.medications,
        appointments: action.payload.appointments,
        activities: action.payload.activities,
        lastViewedActivityTimestamp: action.payload.lastViewedActivityTimestamp,
        notificationCount: 0, // Reset notification count on app load
        username: action.payload.username,
        preferredName: action.payload.preferredName,
        profilePhoto: action.payload.profilePhoto,
        dateOfBirth: action.payload.dateOfBirth,
        gender: action.payload.gender,
      };
    case 'UPDATE_LAST_VIEWED_ACTIVITY':
      return {
        ...state,
        lastViewedActivityTimestamp: action.payload.timestamp,
      };
    case 'INCREMENT_NOTIFICATION_COUNT':
      return {
        ...state,
        notificationCount: state.notificationCount + 1,
      };
    case 'RESET_NOTIFICATION_COUNT':
      return {
        ...state,
        notificationCount: 0,
      };
    case 'CLEAR_ALL_ACTIVITIES':
      return {
        ...state,
        activities: [],
      };
    case 'UPDATE_USERNAME':
      return {
        ...state,
        username: action.payload.username,
      };
    case 'UPDATE_PREFERRED_NAME':
      return {
        ...state,
        preferredName: action.payload.preferredName,
      };
    case 'UPDATE_PROFILE_PHOTO':
      return {
        ...state,
        profilePhoto: action.payload.profilePhoto,
      };
    case 'UPDATE_DATE_OF_BIRTH':
      return {
        ...state,
        dateOfBirth: action.payload.dateOfBirth,
      };
    case 'UPDATE_GENDER':
      return {
        ...state,
        gender: action.payload.gender,
      };
    case 'UPDATE_NOTIFICATION_PERMISSIONS':
      return {
        ...state,
        notificationPermissions: {
          granted: action.payload.granted,
          canAskAgain: action.payload.canAskAgain,
          status: action.payload.status,
        },
      };
    case 'UPDATE_GLOBAL_NOTIFICATION_SETTINGS':
      return {
        ...state,
        globalNotificationSettings: {
          medicationReminders: action.payload.medicationReminders,
          appointmentReminders: action.payload.appointmentReminders,
        },
      };
    default:
      return state;
  }
}

// Context
interface DataContextType {
  state: DataState;
  isLoading: boolean;
  dispatch: React.Dispatch<DataAction>;
  addMedication: (medication: Omit<Medication, 'id'>) => void;
  addAppointment: (appointment: Omit<Appointment, 'id'>) => void;
  addActivity: (activity: Omit<Activity, 'id'>) => void;
  deleteActivity: (activityId: string) => void;
  deleteMedication: (medicationId: string) => void;
  deleteAppointment: (appointmentId: string) => void;
  updateMedication: (medication: Medication) => void;
  updateAppointment: (appointment: Appointment) => void;
  clearAllData: () => void;
  updateMedicationTaken: (medicationId: string, time: string, taken: boolean) => void;
  updateAppointmentStatus: (appointmentId: string, status: 'upcoming' | 'completed' | 'missed') => void;
  markMedicationMissed: (medicationId: string, time: string) => void;
  markAppointmentMissed: (appointmentId: string) => void;
  updateMedicationQuantity: (medicationId: string, remainingQuantity: number) => void;
  markMissedMedicationCompleted: (medicationId: string, time: string) => void;
  markMissedAppointmentCompleted: (appointmentId: string) => void;
  updateLastViewedActivity: () => void;
  hasNewActivities: () => boolean;
  incrementNotificationCount: () => void;
  resetNotificationCount: () => void;
  clearAllActivities: () => void;
  updateUsername: (username: string) => void;
  updatePreferredName: (preferredName: string) => void;
  updateProfilePhoto: (profilePhoto: string) => void;
  updateDateOfBirth: (dateOfBirth: string) => void;
  updateGender: (gender: string) => void;
  updateNotificationPermissions: (granted: boolean, canAskAgain: boolean, status: string) => void;
  disableAllNotifications: () => Promise<void>;
  updateGlobalNotificationSettings: (medicationReminders: boolean, appointmentReminders: boolean) => Promise<void>;
  rescheduleAllFutureNotifications: () => Promise<void>;
  cancelNotificationsForItem: (itemId: string, itemType: 'medication' | 'appointment') => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Simple toast utility
const showToast = (message: string, type: 'success' | 'error' = 'success') => {
  Alert.alert(
    type === 'success' ? 'Success' : 'Error',
    message,
    [{ text: 'OK' }],
    { cancelable: true }
  );
};

// Provider component
export function DataProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(dataReducer, initialState);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize database and load data on app start
  useEffect(() => {
    let isMounted = true;
    
    const initializeData = async () => {
      try {
        // Initialize SQLite database
        await initDB();
        
        // Load data from both SQLite and AsyncStorage
        await loadData();
        
        // Add a delay to ensure navigation stack is ready
        if (isMounted) {
          setTimeout(() => {
            if (isMounted) {
              setIsLoading(false);
            }
          }, 500);
        }
      } catch (error) {
        console.error('Error initializing data:', error);
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };
    
    initializeData();
    
    return () => {
      isMounted = false;
    };
  }, []);

  // Save data to AsyncStorage whenever state changes
  useEffect(() => {
    saveData();
  }, [state]);

  const loadData = async () => {
    try {
      // Load structured data from SQLite
      const medicationsDB = await getAllMedications();
      const appointmentsDB = await getAllAppointments();
      const activitiesDB = await getAllActivity();
      
      // Load preferences from AsyncStorage
      const lastViewedActivityData = await AsyncStorage.getItem('lastViewedActivityTimestamp');
      const usernameData = await AsyncStorage.getItem('username');
      const preferredNameData = await AsyncStorage.getItem('userPreferredName');
      const profilePhotoData = await AsyncStorage.getItem('userProfilePhoto');
      const dateOfBirthData = await AsyncStorage.getItem('userDateOfBirth');
      const genderData = await AsyncStorage.getItem('userGender');
      const notificationPermissionsData = await AsyncStorage.getItem('notificationPermissions');
      const globalNotificationSettingsData = await AsyncStorage.getItem('globalNotificationSettings');
      
      // Check if we need to migrate from AsyncStorage to SQLite
      const hasAsyncStorageData = await AsyncStorage.getItem('medications');
      if (hasAsyncStorageData && medicationsDB.length === 0) {
        console.log('🔄 Migrating data from AsyncStorage to SQLite...');
        const medicationsData = await AsyncStorage.getItem('medications');
        const appointmentsData = await AsyncStorage.getItem('appointments');
        const activitiesData = await AsyncStorage.getItem('activities');
        
        const medications = medicationsData ? JSON.parse(medicationsData) : [];
      const appointments = appointmentsData ? JSON.parse(appointmentsData) : [];
      const activities = activitiesData ? JSON.parse(activitiesData) : [];
        
        // Migrate to SQLite
        await migrateFromAsyncStorage(medications, appointments, activities);
        
        // Clear AsyncStorage data after migration
        await AsyncStorage.multiRemove(['medications', 'appointments', 'activities']);
        console.log('✅ Migration completed and AsyncStorage cleared');
        
        // Reload from SQLite after migration
        const migratedMedicationsDB = await getAllMedications();
        const migratedAppointmentsDB = await getAllAppointments();
        const migratedActivitiesDB = await getAllActivity();
        
        // Convert SQLite data to app format
        const migratedMedications = convertMedicationsFromDB(migratedMedicationsDB);
        const migratedAppointments = convertAppointmentsFromDB(migratedAppointmentsDB);
        const migratedActivities = convertActivitiesFromDB(migratedActivitiesDB);
        
      const lastViewedActivityTimestamp = lastViewedActivityData ? JSON.parse(lastViewedActivityData) : null;
      const username = usernameData || '';
      const preferredName = preferredNameData || '';
      const profilePhoto = profilePhotoData || '';
      const dateOfBirth = dateOfBirthData || '';
      const gender = genderData || '';
      const notificationPermissions = notificationPermissionsData 
        ? JSON.parse(notificationPermissionsData) 
        : { granted: false, canAskAgain: true, status: 'undetermined' };
      const globalNotificationSettings = globalNotificationSettingsData 
        ? JSON.parse(globalNotificationSettingsData) 
        : { medicationReminders: true, appointmentReminders: true };
      
        dispatch({ type: 'LOAD_DATA', payload: { medications: migratedMedications, appointments: migratedAppointments, activities: migratedActivities, lastViewedActivityTimestamp, username, preferredName, profilePhoto, dateOfBirth, gender } });
        
        // Update notification permissions and global settings
        dispatch({ 
          type: 'UPDATE_NOTIFICATION_PERMISSIONS', 
          payload: notificationPermissions 
        });
        dispatch({ 
          type: 'UPDATE_GLOBAL_NOTIFICATION_SETTINGS', 
          payload: globalNotificationSettings 
        });
      } else {
        // Convert SQLite data to app format
        const currentMedications = convertMedicationsFromDB(medicationsDB);
        const currentAppointments = convertAppointmentsFromDB(appointmentsDB);
        const currentActivities = convertActivitiesFromDB(activitiesDB);
        
        const lastViewedActivityTimestamp = lastViewedActivityData ? JSON.parse(lastViewedActivityData) : null;
        const username = usernameData || '';
        const preferredName = preferredNameData || '';
        const profilePhoto = profilePhotoData || '';
        const dateOfBirth = dateOfBirthData || '';
        const gender = genderData || '';
        const notificationPermissions = notificationPermissionsData 
          ? JSON.parse(notificationPermissionsData) 
          : { granted: false, canAskAgain: true, status: 'undetermined' };
        const globalNotificationSettings = globalNotificationSettingsData 
          ? JSON.parse(globalNotificationSettingsData) 
          : { medicationReminders: true, appointmentReminders: true };
        
        dispatch({ type: 'LOAD_DATA', payload: { medications: currentMedications, appointments: currentAppointments, activities: currentActivities, lastViewedActivityTimestamp, username, preferredName, profilePhoto, dateOfBirth, gender } });
        
        // Update notification permissions and global settings
      dispatch({ 
        type: 'UPDATE_NOTIFICATION_PERMISSIONS', 
        payload: notificationPermissions 
      });
      dispatch({ 
        type: 'UPDATE_GLOBAL_NOTIFICATION_SETTINGS', 
        payload: globalNotificationSettings 
      });
      }
    } catch (error) {
      console.error('Error loading data:', error);
      // Silently handle data loading errors
    }
  };

  // Conversion functions between SQLite and app formats
  const convertMedicationsFromDB = (medicationsDB: MedicationDB[]): Medication[] => {
    return medicationsDB.map(med => ({
      id: med.id.toString(),
      name: med.name,
      dosage: med.dosage,
      frequency: 'Once per day', // Default frequency
      type: med.type as 'Pill' | 'Capsule' | 'Syrup' | 'Injection',
      date: med.created_at.split('T')[0], // Extract date from created_at
      times: JSON.parse(med.times),
      takenByTime: {}, // Will be populated from activity logs
      missedTimes: {}, // Will be populated from activity logs
      refillTracking: med.refill_quantity !== null,
      totalQuantity: med.refill_quantity || 0,
      remainingQuantity: med.refill_quantity || 0,
      unit: 'tablets', // Default unit
      mealOption: med.meal_option as 'Before meal' | 'After meal' | 'With meal' | 'Never mind',
      notificationsEnabled: med.notification_enabled === 1,
      soundKey: med.reminder_sound || 'alarm-327234',
      notificationIds: [], // Will be populated when notifications are scheduled
    }));
  };

  const convertAppointmentsFromDB = (appointmentsDB: AppointmentDB[]): Appointment[] => {
    return appointmentsDB.map(apt => ({
      id: apt.id.toString(),
      title: apt.name,
      dateTime: new Date(`${apt.date}T${apt.time}`).toISOString(),
      status: apt.status.toLowerCase() as 'upcoming' | 'completed' | 'missed',
      notificationsEnabled: apt.notification_enabled === 1,
      soundKey: apt.reminder_sound || 'alarm-327234',
      notificationIds: [], // Will be populated when notifications are scheduled
    }));
  };

  const convertActivitiesFromDB = (activitiesDB: ActivityDB[]): Activity[] => {
    return activitiesDB.map(activity => ({
      id: activity.id.toString(),
      type: activity.type as 'medication' | 'appointment' | 'notification',
      name: activity.name,
      time: activity.time,
      status: activity.status.toLowerCase() as 'completed' | 'missed' | 'upcoming',
    }));
  };

  const saveData = async () => {
    try {
      // Only save preferences to AsyncStorage, structured data is in SQLite
      await AsyncStorage.setItem('lastViewedActivityTimestamp', JSON.stringify(state.lastViewedActivityTimestamp));
      await AsyncStorage.setItem('username', state.username);
      await AsyncStorage.setItem('userPreferredName', state.preferredName);
      await AsyncStorage.setItem('userProfilePhoto', state.profilePhoto);
      await AsyncStorage.setItem('userDateOfBirth', state.dateOfBirth);
      await AsyncStorage.setItem('userGender', state.gender);
      await AsyncStorage.setItem('notificationPermissions', JSON.stringify(state.notificationPermissions));
      await AsyncStorage.setItem('globalNotificationSettings', JSON.stringify(state.globalNotificationSettings));
    } catch (error) {
      console.error('Error saving preferences:', error);
    }
  };

  const addMedication = async (medication: Omit<Medication, 'id'>) => {
    try {
      // Add medication to SQLite database
      const medicationId = await addMedicationDB({
        name: medication.name,
        type: medication.type,
        dosage: medication.dosage,
        times: JSON.stringify(medication.times),
        meal_option: medication.mealOption,
        refill_quantity: medication.refillTracking ? medication.totalQuantity : null,
        notification_enabled: medication.notificationsEnabled ? 1 : 0,
        reminder_sound: medication.soundKey,
        status: 'Upcoming'
      });

    const newMedication: Medication = {
      ...medication,
        id: medicationId.toString(),
      missedTimes: medication.times.reduce((acc, time) => {
        acc[time] = false;
        return acc;
      }, {} as Record<string, boolean>),
      notificationIds: [],
    };

    // Schedule notifications if enabled, global settings allow it, and permissions are granted
    if (medication.notificationsEnabled && state.globalNotificationSettings.medicationReminders && state.notificationPermissions?.granted) {
      try {
        const notificationIds: string[] = [];
        
        for (const timeString of medication.times) {
          const [hours, minutes] = timeString.split(':').map(Number);
          const scheduledTime = new Date();
          scheduledTime.setHours(hours, minutes, 0, 0);
          
          // Only schedule if the time is in the future (not past today)
          if (scheduledTime > new Date()) {
            // Schedule reminder notification (5 minutes before)
            const reminderTime = new Date(scheduledTime.getTime() - (5 * 60 * 1000)); // 5 minutes before
            const reminderNotificationId = await notificationsService.scheduleNotification({
              title: `Reminder: Take your ${medication.name} in 5 minutes`,
              body: `Dosage: ${medication.dosage}`,
              datetime: reminderTime,
              repeat: 'daily',
              soundKey: medication.soundKey, // Pass user's sound preference
              data: {
                type: 'medication',
                medicationId: newMedication.id,
                medicationName: medication.name,
                dosage: medication.dosage,
                time: timeString,
                notificationType: 'reminder',
              },
            });
            
            // Schedule exact time notification
            const exactNotificationId = await notificationsService.scheduleNotification({
              title: `Time to take ${medication.name}`,
              body: `Dosage: ${medication.dosage}`,
              datetime: scheduledTime,
              repeat: 'daily',
              soundKey: medication.soundKey, // Pass user's sound preference
              data: {
                type: 'medication',
                medicationId: newMedication.id,
                medicationName: medication.name,
                dosage: medication.dosage,
                time: timeString,
                notificationType: 'exact',
              },
            });
            
            // Schedule missed notification (5 minutes after scheduled time)
            const missedTime = new Date(scheduledTime.getTime() + (5 * 60 * 1000)); // 5 minutes after
            const missedNotificationId = await notificationsService.scheduleNotification({
              title: `❌ Missed dose: ${medication.name} at ${timeString}`,
              body: `You missed your scheduled medication`,
              datetime: missedTime,
              repeat: 'daily',
              soundKey: medication.soundKey, // Pass user's sound preference
              data: {
                type: 'medication',
                medicationId: newMedication.id,
                medicationName: medication.name,
                dosage: medication.dosage,
                time: timeString,
                notificationType: 'missed',
              },
            });
            
            // Store all three notification IDs in the array (reminder, exact, missed)
            notificationIds.push(reminderNotificationId, exactNotificationId, missedNotificationId);
          } else {
            // For past times, add empty strings to maintain array structure
            notificationIds.push('', '', '');
            console.log(`Skipped scheduling notifications for past time: ${timeString}`);
          }
        }
        
        newMedication.notificationIds = notificationIds;
        console.log(`Scheduled ${notificationIds.length} notifications (3 per time) for medication: ${medication.name}`);
        showToast(`Scheduled ${notificationIds.length} notification${notificationIds.length > 1 ? 's' : ''} for ${medication.name}`);
      } catch (error) {
        console.error('Failed to schedule medication notifications:', error);
        showToast('Failed to schedule notifications', 'error');
        // Continue without notifications if scheduling fails
      }
    }

    dispatch({ type: 'ADD_MEDICATION', payload: newMedication });
    
    // Increment notification count for new medication
    dispatch({ type: 'INCREMENT_NOTIFICATION_COUNT' });
    
    // Log activity for each medication time
      medication.times.forEach(async time => {
        await logActivityDB({
          type: 'medication',
          name: medication.name,
          status: 'Upcoming',
          time: new Date().toISOString()
        });
        
      const activity: Activity = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        type: 'medication',
        name: medication.name,
        time: new Date().toISOString(), // Use current time when added
        status: 'upcoming',
        details: `${medication.dosage} - ${time}`,
      };
      dispatch({ type: 'ADD_ACTIVITY', payload: activity });
    });
    } catch (error) {
      console.error('Failed to add medication:', error);
      showToast('Failed to add medication', 'error');
      throw error;
    }
  };

  const addAppointment = async (appointment: Omit<Appointment, 'id'>) => {
    try {
      const appointmentTime = new Date(appointment.dateTime);
      const date = appointmentTime.toISOString().split('T')[0];
      const time = appointmentTime.toTimeString().slice(0, 5);
      
      // Add appointment to SQLite database
      const appointmentId = await addAppointmentDB({
        name: appointment.title,
        date: date,
        time: time,
        notification_enabled: appointment.notificationsEnabled ? 1 : 0,
        reminder_sound: appointment.soundKey,
        status: 'Upcoming'
      });

    const newAppointment: Appointment = {
      ...appointment,
        id: appointmentId.toString(),
      notificationIds: [],
    };

    // Schedule notifications if enabled, global settings allow it, and permissions are granted
    if (appointment.notificationsEnabled && state.globalNotificationSettings.appointmentReminders && state.notificationPermissions?.granted) {
      try {
        // Only schedule if the appointment time is in the future
        if (appointmentTime > new Date()) {
          // Schedule reminder notification (5 minutes before)
            const reminderTime = new Date(appointmentTime.getTime() - (5 * 60 * 1000)); // 5 minutes before
          const reminderNotificationId = await notificationsService.scheduleNotification({
            title: `Reminder: Appointment in 5 minutes`,
            body: `${appointment.title}`,
            datetime: reminderTime,
            repeat: 'none', // One-time reminder
            soundKey: appointment.soundKey, // Pass user's sound preference
            data: {
              type: 'appointment',
              appointmentId: newAppointment.id,
              appointmentTitle: appointment.title,
              appointmentTime: appointment.dateTime,
              notificationType: 'reminder',
            },
          });
          
          // Schedule exact time notification
          const exactNotificationId = await notificationsService.scheduleNotification({
            title: `It's time for your appointment: ${appointment.title}`,
            body: `Your appointment is now`,
            datetime: appointmentTime,
            repeat: 'none', // One-time reminder
            soundKey: appointment.soundKey, // Pass user's sound preference
            data: {
              type: 'appointment',
              appointmentId: newAppointment.id,
              appointmentTitle: appointment.title,
              appointmentTime: appointment.dateTime,
              notificationType: 'exact',
            },
          });
          
          // Schedule missed notification (5 minutes after appointment time)
          const missedTime = new Date(appointmentTime.getTime() + (5 * 60 * 1000)); // 5 minutes after
          const appointmentTimeFormatted = appointmentTime.toLocaleTimeString('en-US', { 
            hour: 'numeric', 
            minute: '2-digit',
            hour12: true 
          });
          const missedNotificationId = await notificationsService.scheduleNotification({
            title: `❌ Missed appointment at ${appointmentTimeFormatted}`,
            body: `You missed your scheduled appointment`,
            datetime: missedTime,
            repeat: 'none', // One-time reminder
            soundKey: appointment.soundKey, // Pass user's sound preference
            data: {
              type: 'appointment',
              appointmentId: newAppointment.id,
              appointmentTitle: appointment.title,
              appointmentTime: appointment.dateTime,
              notificationType: 'missed',
            },
          });
          
          // Store all three notification IDs in the array (reminder, exact, missed)
          newAppointment.notificationIds = [reminderNotificationId, exactNotificationId, missedNotificationId];
          console.log(`Scheduled 3 notifications for appointment: ${appointment.title}`);
          showToast(`Scheduled 3 reminders for ${appointment.title}`);
        } else {
          // For past appointments, store empty array
          newAppointment.notificationIds = [];
          console.log(`Skipped scheduling notifications for past appointment: ${appointment.title}`);
        }
      } catch (error) {
        console.error('Failed to schedule appointment notifications:', error);
        showToast('Failed to schedule appointment reminders', 'error');
        // Continue without notifications if scheduling fails
      }
    }

    dispatch({ type: 'ADD_APPOINTMENT', payload: newAppointment });
    
    // Increment notification count for new appointment
    dispatch({ type: 'INCREMENT_NOTIFICATION_COUNT' });
    
    // Log activity for appointment
      await logActivityDB({
        type: 'appointment',
        name: appointment.title,
        status: 'Upcoming',
        time: new Date().toISOString()
      });
      
    const activity: Activity = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      type: 'appointment',
      name: appointment.title,
      time: new Date().toISOString(), // Use current time when added
      status: 'upcoming',
      details: `Appointment scheduled`,
    };
    dispatch({ type: 'ADD_ACTIVITY', payload: activity });
    } catch (error) {
      console.error('Failed to add appointment:', error);
      showToast('Failed to add appointment', 'error');
      throw error;
    }
  };

  const addActivity = async (activity: Omit<Activity, 'id'>) => {
    try {
      // Add activity to SQLite database
      const activityId = await logActivityDB({
        type: activity.type,
        name: activity.name,
        status: activity.status.charAt(0).toUpperCase() + activity.status.slice(1),
        time: activity.time
      });
      
    const newActivity: Activity = {
      ...activity,
        id: activityId.toString(),
    };
    dispatch({ type: 'ADD_ACTIVITY', payload: newActivity });
    } catch (error) {
      console.error('Failed to add activity:', error);
      showToast('Failed to log activity', 'error');
    }
  };

  const deleteActivity = async (activityId: string) => {
    try {
      await deleteActivityDB(parseInt(activityId));
    dispatch({ type: 'DELETE_ACTIVITY', payload: { activityId } });
    } catch (error) {
      console.error('Failed to delete activity:', error);
      showToast('Failed to delete activity', 'error');
    }
  };

  const deleteMedication = async (medicationId: string) => {
    try {
    // Cancel notifications before deleting
    const medication = state.medications.find(med => med.id === medicationId);
      if (medication && medication.notificationIds && medication.notificationIds.length > 0) {
      try {
        for (const notificationId of medication.notificationIds) {
            if (notificationId) { // Only cancel non-empty notification IDs
          await notificationsService.cancelNotification(notificationId);
            }
        }
        console.log(`Cancelled ${medication.notificationIds.length} notifications for medication: ${medication.name}`);
        showToast(`Cancelled ${medication.notificationIds.length} notification${medication.notificationIds.length > 1 ? 's' : ''} for ${medication.name}`);
      } catch (error) {
        console.error('Failed to cancel medication notifications:', error);
        showToast('Failed to cancel notifications', 'error');
      }
    }
    
      // Delete from SQLite database
      await deleteMedicationDB(parseInt(medicationId));
    dispatch({ type: 'DELETE_MEDICATION', payload: { medicationId } });
    } catch (error) {
      console.error('Failed to delete medication:', error);
      showToast('Failed to delete medication', 'error');
    }
  };

  const deleteAppointment = async (appointmentId: string) => {
    try {
    // Cancel notifications before deleting
    const appointment = state.appointments.find(apt => apt.id === appointmentId);
    if (appointment && appointment.notificationIds.length > 0) {
      try {
        for (const notificationId of appointment.notificationIds) {
          await notificationsService.cancelNotification(notificationId);
        }
        console.log(`Cancelled ${appointment.notificationIds.length} notifications for appointment: ${appointment.title}`);
        showToast(`Cancelled ${appointment.notificationIds.length} notification${appointment.notificationIds.length > 1 ? 's' : ''} for ${appointment.title}`);
      } catch (error) {
        console.error('Failed to cancel appointment notifications:', error);
        showToast('Failed to cancel notifications', 'error');
      }
    }
    
      // Delete from SQLite database
      await deleteAppointmentDB(parseInt(appointmentId));
    dispatch({ type: 'DELETE_APPOINTMENT', payload: { appointmentId } });
    } catch (error) {
      console.error('Failed to delete appointment:', error);
      showToast('Failed to delete appointment', 'error');
    }
  };

  const updateMedication = (medication: Medication) => {
    dispatch({ type: 'UPDATE_MEDICATION', payload: medication });
  };

  const updateAppointment = (appointment: Appointment) => {
    dispatch({ type: 'UPDATE_APPOINTMENT', payload: appointment });
  };

  const clearAllData = async () => {
    try {
    // Cancel all notifications before clearing data
    try {
      await notificationsService.cancelAllNotifications();
      console.log('Cancelled all notifications before clearing data');
    } catch (error) {
      console.error('Failed to cancel all notifications:', error);
    }
    
      // Clear all structured data from SQLite
      await clearAllDataDB();
      console.log('Cleared all data from SQLite');
      
      // Clear preferences from AsyncStorage
    try {
      await AsyncStorage.multiRemove([
        'lastViewedActivityTimestamp',
        'username',
        'userPreferredName',
        'userProfilePhoto',
        'userDateOfBirth',
        'userGender',
        'profilePhoto',
        'fullName',
        'notificationPermissions',
        'globalNotificationSettings',
        'fontSize',
        'language',
        'theme',
        'hasCompletedOnboarding',
        'biometricLockEnabled',
        'biometricLockType',
        'biometricLockStatus'
      ]);
        console.log('Cleared preferences from AsyncStorage');
    } catch (error) {
      console.error('Failed to clear AsyncStorage:', error);
    }
    
    // Reset state to initial values
    dispatch({ type: 'CLEAR_ALL_DATA' });
    
    // Reset loading state to ensure fresh start
    setIsLoading(true);
    
    // Re-initialize with clean state after a short delay
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    } catch (error) {
      console.error('Failed to clear all data:', error);
      showToast('Failed to clear all data', 'error');
    }
  };

  const updateMedicationTaken = async (medicationId: string, time: string, taken: boolean) => {
    // If marking as taken, cancel all notifications for this time (reminder + exact + missed)
    if (taken) {
      const medication = state.medications.find(med => med.id === medicationId);
      if (medication && medication.notificationIds && medication.notificationIds.length > 0) {
        try {
          // Find the notification IDs for this specific time (3 per time: reminder + exact + missed)
          const timeIndex = medication.times.indexOf(time);
          if (timeIndex !== -1) {
            const reminderNotificationIndex = timeIndex * 3; // Reminder notification index
            const exactNotificationIndex = timeIndex * 3 + 1; // Exact notification index
            const missedNotificationIndex = timeIndex * 3 + 2; // Missed notification index
            
            // Cancel all three notifications for this time
            if (medication.notificationIds[reminderNotificationIndex]) {
              await notificationsService.cancelNotification(medication.notificationIds[reminderNotificationIndex]);
            }
            if (medication.notificationIds[exactNotificationIndex]) {
              await notificationsService.cancelNotification(medication.notificationIds[exactNotificationIndex]);
            }
            if (medication.notificationIds[missedNotificationIndex]) {
              await notificationsService.cancelNotification(medication.notificationIds[missedNotificationIndex]);
            }
            
            // Remove the notification IDs from the array
            const updatedNotificationIds = [...medication.notificationIds];
            updatedNotificationIds[reminderNotificationIndex] = '';
            updatedNotificationIds[exactNotificationIndex] = '';
            updatedNotificationIds[missedNotificationIndex] = '';
            
            // Update the medication with the modified notification IDs
            const updatedMedication = {
              ...medication,
              notificationIds: updatedNotificationIds,
            };
            dispatch({ type: 'UPDATE_MEDICATION', payload: updatedMedication });
            console.log(`Cancelled 3 notifications for medication: ${medication.name} at ${time}`);
          }
        } catch (error) {
          console.error('Failed to cancel medication notifications:', error);
        }
      }
    }
    
    dispatch({ type: 'UPDATE_MEDICATION_TAKEN', payload: { medicationId, time, taken } });
  };

  const updateAppointmentStatus = async (appointmentId: string, status: 'upcoming' | 'completed' | 'missed') => {
    // If marking as completed, cancel all notifications for this appointment
    if (status === 'completed') {
      const appointment = state.appointments.find(apt => apt.id === appointmentId);
      if (appointment && appointment.notificationIds && appointment.notificationIds.length > 0) {
        try {
          // Cancel all notifications for this appointment
          for (const notificationId of appointment.notificationIds) {
            if (notificationId) {
              await notificationsService.cancelNotification(notificationId);
            }
          }
          
          // Clear the notification IDs
          const updatedAppointment = {
            ...appointment,
            notificationIds: [],
          };
          dispatch({ type: 'UPDATE_APPOINTMENT', payload: updatedAppointment });
          console.log(`Cancelled ${appointment.notificationIds.length} notifications for appointment: ${appointment.title}`);
        } catch (error) {
          console.error('Failed to cancel appointment notifications:', error);
        }
      }
    }
    
    dispatch({ type: 'UPDATE_APPOINTMENT_STATUS', payload: { appointmentId, status } });
  };

  const markMedicationMissed = (medicationId: string, time: string) => {
    dispatch({ type: 'MARK_MEDICATION_MISSED', payload: { medicationId, time } });
  };

  const markAppointmentMissed = (appointmentId: string) => {
    dispatch({ type: 'MARK_APPOINTMENT_MISSED', payload: { appointmentId } });
  };

  const updateMedicationQuantity = (medicationId: string, remainingQuantity: number) => {
    dispatch({ type: 'UPDATE_MEDICATION_QUANTITY', payload: { medicationId, remainingQuantity } });
  };

  const markMissedMedicationCompleted = (medicationId: string, time: string) => {
    const medication = state.medications.find(med => med.id === medicationId);
    if (medication) {
      // Update medication status
      dispatch({ 
        type: 'UPDATE_MEDICATION_TAKEN', 
        payload: { medicationId, time, taken: true } 
      });
      
      // Add activity log for late completion
      const activityData = {
        type: 'medication' as const,
        name: medication.name,
        time: new Date().toISOString(),
        status: 'completed' as const,
        details: `Completed late (originally scheduled for ${time})`,
      };
      addActivity(activityData);
    }
  };

  const markMissedAppointmentCompleted = (appointmentId: string) => {
    const appointment = state.appointments.find(apt => apt.id === appointmentId);
    if (appointment) {
      // Update appointment status
      dispatch({ 
        type: 'UPDATE_APPOINTMENT_STATUS', 
        payload: { appointmentId, status: 'completed' } 
      });
      
      // Add activity log for late completion
      const activityData = {
        type: 'appointment' as const,
        name: appointment.title,
        time: new Date().toISOString(),
        status: 'completed' as const,
        details: `Completed late (originally scheduled for ${new Date(appointment.dateTime).toLocaleString()})`,
      };
      addActivity(activityData);
    }
  };

  const updateLastViewedActivity = useCallback(() => {
    const timestamp = new Date().toISOString();
    dispatch({ type: 'UPDATE_LAST_VIEWED_ACTIVITY', payload: { timestamp } });
  }, []);

  const hasNewActivities = useCallback(() => {
    if (!state.lastViewedActivityTimestamp) {
      // If never viewed, show notification if there are any activities
      return state.activities.length > 0;
    }
    
    // Check if there are any activities newer than the last viewed timestamp
    const lastViewedDate = new Date(state.lastViewedActivityTimestamp);
    const hasNewerActivities = state.activities.some(activity => {
      const activityDate = new Date(activity.time);
      return activityDate > lastViewedDate;
    });
    
    return hasNewerActivities;
  }, [state.lastViewedActivityTimestamp, state.activities]);

  const incrementNotificationCount = useCallback(() => {
    dispatch({ type: 'INCREMENT_NOTIFICATION_COUNT' });
  }, []);

  const resetNotificationCount = useCallback(() => {
    dispatch({ type: 'RESET_NOTIFICATION_COUNT' });
  }, []);

  const clearAllActivities = useCallback(async () => {
    try {
      await clearAllActivityDB();
    dispatch({ type: 'CLEAR_ALL_ACTIVITIES' });
      showToast('All activities cleared');
    } catch (error) {
      console.error('Failed to clear all activities:', error);
      showToast('Failed to clear activities', 'error');
    }
  }, []);

  const updateUsername = useCallback((username: string) => {
    dispatch({ type: 'UPDATE_USERNAME', payload: { username } });
  }, []);

  const updatePreferredName = useCallback((preferredName: string) => {
    dispatch({ type: 'UPDATE_PREFERRED_NAME', payload: { preferredName } });
  }, []);

  const updateProfilePhoto = useCallback((profilePhoto: string) => {
    dispatch({ type: 'UPDATE_PROFILE_PHOTO', payload: { profilePhoto } });
  }, []);

  const updateDateOfBirth = useCallback((dateOfBirth: string) => {
    dispatch({ type: 'UPDATE_DATE_OF_BIRTH', payload: { dateOfBirth } });
  }, []);

  const updateGender = useCallback((gender: string) => {
    dispatch({ type: 'UPDATE_GENDER', payload: { gender } });
  }, []);

  const updateNotificationPermissions = useCallback((granted: boolean, canAskAgain: boolean, status: string) => {
    dispatch({ 
      type: 'UPDATE_NOTIFICATION_PERMISSIONS', 
      payload: { granted, canAskAgain, status } 
    });
  }, []);

  const disableAllNotifications = useCallback(async () => {
    try {
      // Cancel all scheduled notifications
      await notificationsService.cancelAllNotifications();
      console.log('Cancelled all scheduled notifications');
      
      // Clear notification IDs from all medications
      const updatedMedications = state.medications.map(medication => ({
        ...medication,
        notificationIds: [],
        notificationsEnabled: false,
      }));
      
      // Clear notification IDs from all appointments
      const updatedAppointments = state.appointments.map(appointment => ({
        ...appointment,
        notificationIds: [],
        notificationsEnabled: false,
      }));
      
      // Update the state with cleared notification IDs
      updatedMedications.forEach(med => dispatch({ type: 'UPDATE_MEDICATION', payload: med }));
      updatedAppointments.forEach(apt => dispatch({ type: 'UPDATE_APPOINTMENT', payload: apt }));
      
      console.log('Disabled notifications for all medications and appointments');
    } catch (error) {
      console.error('Failed to disable all notifications:', error);
    }
  }, [state.medications, state.appointments]);

  const updateGlobalNotificationSettings = useCallback(async (medicationReminders: boolean, appointmentReminders: boolean) => {
    try {
      // Update the global settings in state
      dispatch({ 
        type: 'UPDATE_GLOBAL_NOTIFICATION_SETTINGS', 
        payload: { medicationReminders, appointmentReminders } 
      });

      // If both are disabled, cancel all notifications
      if (!medicationReminders && !appointmentReminders) {
        await notificationsService.cancelAllNotifications();
        console.log('Cancelled all notifications - both types disabled');
        return;
      }

      // If medication reminders are disabled, cancel medication notifications
      if (!medicationReminders) {
        for (const medication of state.medications) {
          if (medication.notificationIds && medication.notificationIds.length > 0) {
            for (const notificationId of medication.notificationIds) {
              if (notificationId) {
                await notificationsService.cancelNotification(notificationId);
              }
            }
            // Clear notification IDs and disable notifications
            const updatedMedication = {
              ...medication,
              notificationIds: [],
              notificationsEnabled: false,
            };
            dispatch({ type: 'UPDATE_MEDICATION', payload: updatedMedication });
          }
        }
        console.log('Cancelled all medication notifications');
      }

      // If appointment reminders are disabled, cancel appointment notifications
      if (!appointmentReminders) {
        for (const appointment of state.appointments) {
          if (appointment.notificationIds && appointment.notificationIds.length > 0) {
            for (const notificationId of appointment.notificationIds) {
              if (notificationId) {
                await notificationsService.cancelNotification(notificationId);
              }
            }
            // Clear notification IDs and disable notifications
            const updatedAppointment = {
              ...appointment,
              notificationIds: [],
              notificationsEnabled: false,
            };
            dispatch({ type: 'UPDATE_APPOINTMENT', payload: updatedAppointment });
          }
        }
        console.log('Cancelled all appointment notifications');
      }

      // If medication reminders are enabled, re-schedule upcoming medication notifications
      if (medicationReminders && state.notificationPermissions?.granted) {
        for (const medication of state.medications) {
          if (medication.notificationsEnabled && medication.notificationIds.length === 0) {
            const notificationIds: string[] = [];
            
            for (const timeString of medication.times) {
              const [hours, minutes] = timeString.split(':').map(Number);
              const scheduledTime = new Date();
              scheduledTime.setHours(hours, minutes, 0, 0);
              
              // Only schedule if the time is in the future
              if (scheduledTime > new Date()) {
                const notificationId = await notificationsService.scheduleNotification({
                  title: `Time to take ${medication.name}`,
                  body: `Dosage: ${medication.dosage}`,
                  datetime: scheduledTime,
                  repeat: 'daily',
                  data: {
                    type: 'medication',
                    medicationId: medication.id,
                    medicationName: medication.name,
                    dosage: medication.dosage,
                    time: timeString,
                  },
                });
                notificationIds.push(notificationId);
              }
            }
            
            if (notificationIds.length > 0) {
              const updatedMedication = {
                ...medication,
                notificationIds,
              };
              dispatch({ type: 'UPDATE_MEDICATION', payload: updatedMedication });
              console.log(`Re-scheduled ${notificationIds.length} notifications for medication: ${medication.name}`);
            }
          }
        }
      }

      // If appointment reminders are enabled, re-schedule upcoming appointment notifications
      if (appointmentReminders && state.notificationPermissions?.granted) {
        for (const appointment of state.appointments) {
          if (appointment.notificationsEnabled && appointment.notificationIds.length === 0) {
            const appointmentTime = new Date(appointment.dateTime);
            const reminderTime = new Date(appointmentTime.getTime() - (30 * 60 * 1000)); // 30 minutes before
            
            // Only schedule if the reminder time is in the future
            if (reminderTime > new Date()) {
              const notificationId = await notificationsService.scheduleNotification({
                title: `Appointment Reminder`,
                body: `${appointment.title} in 30 minutes`,
                datetime: reminderTime,
                repeat: 'none',
                data: {
                  type: 'appointment',
                  appointmentId: appointment.id,
                  appointmentTitle: appointment.title,
                  appointmentTime: appointment.dateTime,
                },
              });
              
              const updatedAppointment = {
                ...appointment,
                notificationIds: [notificationId],
              };
              dispatch({ type: 'UPDATE_APPOINTMENT', payload: updatedAppointment });
              console.log(`Re-scheduled notification for appointment: ${appointment.title}`);
            }
          }
        }
      }

    } catch (error) {
      console.error('Failed to update global notification settings:', error);
    }
  }, [state.medications, state.appointments, state.notificationPermissions?.granted]);

  const rescheduleAllFutureNotifications = useCallback(async () => {
    try {
      if (!state.notificationPermissions?.granted) {
        console.log('Cannot reschedule notifications - permissions not granted');
        return;
      }

      let rescheduledCount = 0;

      // Reschedule medication notifications
      if (state.globalNotificationSettings.medicationReminders) {
        for (const medication of state.medications) {
          if (medication.notificationsEnabled && medication.notificationIds.length === 0) {
            const notificationIds: string[] = [];
            
            for (const timeString of medication.times) {
              const [hours, minutes] = timeString.split(':').map(Number);
              const scheduledTime = new Date();
              scheduledTime.setHours(hours, minutes, 0, 0);
              
              // Only schedule if the time is in the future
              if (scheduledTime > new Date()) {
                // Schedule reminder notification (5 minutes before)
                const reminderTime = new Date(scheduledTime.getTime() - (5 * 60 * 1000));
                const reminderNotificationId = await notificationsService.scheduleNotification({
                  title: `Reminder: Take your ${medication.name} in 5 minutes`,
                  body: `Dosage: ${medication.dosage}`,
                  datetime: reminderTime,
                  repeat: 'daily',
                  soundKey: medication.soundKey, // Pass user's sound preference
                  data: {
                    type: 'medication',
                    medicationId: medication.id,
                    medicationName: medication.name,
                    dosage: medication.dosage,
                    time: timeString,
                    notificationType: 'reminder',
                  },
                });
                
                // Schedule exact time notification
                const exactNotificationId = await notificationsService.scheduleNotification({
                  title: `Time to take ${medication.name}`,
                  body: `Dosage: ${medication.dosage}`,
                  datetime: scheduledTime,
                  repeat: 'daily',
                  soundKey: medication.soundKey, // Pass user's sound preference
                  data: {
                    type: 'medication',
                    medicationId: medication.id,
                    medicationName: medication.name,
                    dosage: medication.dosage,
                    time: timeString,
                    notificationType: 'exact',
                  },
                });
                
                // Schedule missed notification (5 minutes after scheduled time)
                const missedTime = new Date(scheduledTime.getTime() + (5 * 60 * 1000));
                const missedNotificationId = await notificationsService.scheduleNotification({
                  title: `❌ Missed dose: ${medication.name} at ${timeString}`,
                  body: `You missed your scheduled medication`,
                  datetime: missedTime,
                  repeat: 'daily',
                  soundKey: medication.soundKey, // Pass user's sound preference
                  data: {
                    type: 'medication',
                    medicationId: medication.id,
                    medicationName: medication.name,
                    dosage: medication.dosage,
                    time: timeString,
                    notificationType: 'missed',
                  },
                });
                
                notificationIds.push(reminderNotificationId, exactNotificationId, missedNotificationId);
              }
            }
            
            if (notificationIds.length > 0) {
              const updatedMedication = {
                ...medication,
                notificationIds,
              };
              dispatch({ type: 'UPDATE_MEDICATION', payload: updatedMedication });
              rescheduledCount += notificationIds.length;
            }
          }
        }
      }

      // Reschedule appointment notifications
      if (state.globalNotificationSettings.appointmentReminders) {
        for (const appointment of state.appointments) {
          if (appointment.notificationsEnabled && appointment.notificationIds.length === 0) {
            const appointmentTime = new Date(appointment.dateTime);
            const reminderTime = new Date(appointmentTime.getTime() - (5 * 60 * 1000)); // 5 minutes before
            
            // Only schedule if the reminder time is in the future
            if (reminderTime > new Date()) {
              // Schedule reminder notification (5 minutes before)
              const reminderNotificationId = await notificationsService.scheduleNotification({
                title: `Reminder: Appointment in 5 minutes`,
                body: `${appointment.title}`,
                datetime: reminderTime,
                repeat: 'none',
                soundKey: appointment.soundKey, // Pass user's sound preference
                data: {
                  type: 'appointment',
                  appointmentId: appointment.id,
                  appointmentTitle: appointment.title,
                  appointmentTime: appointment.dateTime,
                  notificationType: 'reminder',
                },
              });
              
              // Schedule exact time notification
              const exactNotificationId = await notificationsService.scheduleNotification({
                title: `It's time for your appointment: ${appointment.title}`,
                body: `Your appointment is now`,
                datetime: appointmentTime,
                repeat: 'none',
                soundKey: appointment.soundKey, // Pass user's sound preference
                data: {
                  type: 'appointment',
                  appointmentId: appointment.id,
                  appointmentTitle: appointment.title,
                  appointmentTime: appointment.dateTime,
                  notificationType: 'exact',
                },
              });
              
              // Schedule missed notification (5 minutes after appointment time)
              const missedTime = new Date(appointmentTime.getTime() + (5 * 60 * 1000));
              const appointmentTimeFormatted = appointmentTime.toLocaleTimeString('en-US', { 
                hour: 'numeric', 
                minute: '2-digit',
                hour12: true 
              });
              const missedNotificationId = await notificationsService.scheduleNotification({
                title: `❌ Missed appointment at ${appointmentTimeFormatted}`,
                body: `You missed your scheduled appointment`,
                datetime: missedTime,
                repeat: 'none',
                soundKey: appointment.soundKey, // Pass user's sound preference
                data: {
                  type: 'appointment',
                  appointmentId: appointment.id,
                  appointmentTitle: appointment.title,
                  appointmentTime: appointment.dateTime,
                  notificationType: 'missed',
                },
              });
              
              const updatedAppointment = {
                ...appointment,
                notificationIds: [reminderNotificationId, exactNotificationId, missedNotificationId],
              };
              dispatch({ type: 'UPDATE_APPOINTMENT', payload: updatedAppointment });
              rescheduledCount += 3;
            }
          }
        }
      }

      console.log(`Rescheduled ${rescheduledCount} notifications`);
      if (rescheduledCount > 0) {
        showToast(`Rescheduled ${rescheduledCount} notification${rescheduledCount > 1 ? 's' : ''}`);
      }
    } catch (error) {
      console.error('Failed to reschedule notifications:', error);
      showToast('Failed to reschedule notifications', 'error');
    }
  }, [state.medications, state.appointments, state.notificationPermissions?.granted, state.globalNotificationSettings]);

  const cancelNotificationsForItem = useCallback(async (itemId: string, itemType: 'medication' | 'appointment') => {
    try {
      if (itemType === 'medication') {
        const medication = state.medications.find(med => med.id === itemId);
        if (medication && medication.notificationIds.length > 0) {
          for (const notificationId of medication.notificationIds) {
            if (notificationId) {
              await notificationsService.cancelNotification(notificationId);
            }
          }
          
          // Clear notification IDs
          const updatedMedication = {
            ...medication,
            notificationIds: [],
          };
          dispatch({ type: 'UPDATE_MEDICATION', payload: updatedMedication });
          console.log(`Cancelled ${medication.notificationIds.length} notifications for medication: ${medication.name}`);
          showToast(`Cancelled ${medication.notificationIds.length} notification${medication.notificationIds.length > 1 ? 's' : ''} for ${medication.name}`);
        }
      } else if (itemType === 'appointment') {
        const appointment = state.appointments.find(apt => apt.id === itemId);
        if (appointment && appointment.notificationIds.length > 0) {
          for (const notificationId of appointment.notificationIds) {
            if (notificationId) {
              await notificationsService.cancelNotification(notificationId);
            }
          }
          
          // Clear notification IDs
          const updatedAppointment = {
            ...appointment,
            notificationIds: [],
          };
          dispatch({ type: 'UPDATE_APPOINTMENT', payload: updatedAppointment });
          console.log(`Cancelled ${appointment.notificationIds.length} notifications for appointment: ${appointment.title}`);
          showToast(`Cancelled ${appointment.notificationIds.length} notification${appointment.notificationIds.length > 1 ? 's' : ''} for ${appointment.title}`);
        }
      }
    } catch (error) {
      console.error('Failed to cancel notifications for item:', error);
      showToast('Failed to cancel notifications', 'error');
    }
  }, [state.medications, state.appointments]);

  // Handle missed notifications automatically
  const handleMissedNotification = useCallback((data: any) => {
    try {
      if (data.type === 'medication') {
        const medication = state.medications.find(med => med.id === data.medicationId);
        if (medication) {
          // Check if medication is already marked as taken for this time
          const isTaken = medication.takenByTime[data.time];
          if (!isTaken) {
            // Mark as missed
            dispatch({ type: 'MARK_MEDICATION_MISSED', payload: { medicationId: data.medicationId, time: data.time } });
            
            // Add activity log entry
            const activity: Activity = {
              id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
              type: 'medication',
              name: data.medicationName,
              time: new Date().toISOString(),
              status: 'missed',
              details: `❌ You missed your ${data.medicationName} dose scheduled at ${data.time}`,
            };
            dispatch({ type: 'ADD_ACTIVITY', payload: activity });
            console.log(`📱 Automatically marked medication as missed: ${data.medicationName} at ${data.time}`);
          }
        }
      } else if (data.type === 'appointment') {
        const appointment = state.appointments.find(apt => apt.id === data.appointmentId);
        if (appointment && appointment.status === 'upcoming') {
          // Mark as missed
          dispatch({ type: 'MARK_APPOINTMENT_MISSED', payload: { appointmentId: data.appointmentId } });
          
          // Add activity log entry
          const appointmentTime = new Date(data.appointmentTime);
          const appointmentTimeFormatted = appointmentTime.toLocaleTimeString('en-US', { 
            hour: 'numeric', 
            minute: '2-digit',
            hour12: true 
          });
          const activity: Activity = {
            id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
            type: 'appointment',
            name: data.appointmentTitle,
            time: new Date().toISOString(),
            status: 'missed',
            details: `❌ You missed your appointment at ${appointmentTimeFormatted}`,
          };
          dispatch({ type: 'ADD_ACTIVITY', payload: activity });
          console.log(`📱 Automatically marked appointment as missed: ${data.appointmentTitle}`);
        }
      }
    } catch (error) {
      console.error('Failed to handle missed notification:', error);
    }
  }, [state.medications, state.appointments]);

  // Set up missed notification callback when DataContext initializes
  useEffect(() => {
    setMissedNotificationCallback(handleMissedNotification);
    
    // Set up notification listener for background notifications
    const subscription = Notifications.addNotificationReceivedListener(notification => {
      if (notification.request.content.data?.notificationType === 'missed') {
        console.log('📱 Background missed notification received:', notification.request.content.data);
        handleMissedNotification(notification.request.content.data);
      }
    });

    return () => subscription.remove();
  }, [handleMissedNotification]);

  const value: DataContextType = {
    state,
    isLoading,
    dispatch,
    addMedication,
    addAppointment,
    addActivity,
    deleteActivity,
    deleteMedication,
    deleteAppointment,
    updateMedication,
    updateAppointment,
    clearAllData,
    updateMedicationTaken,
    updateAppointmentStatus,
    markMedicationMissed,
    markAppointmentMissed,
    updateMedicationQuantity,
    markMissedMedicationCompleted,
    markMissedAppointmentCompleted,
    updateLastViewedActivity,
    hasNewActivities,
    incrementNotificationCount,
    resetNotificationCount,
    clearAllActivities,
    updateUsername,
    updatePreferredName,
    updateProfilePhoto,
    updateDateOfBirth,
    updateGender,
    updateNotificationPermissions,
    disableAllNotifications,
    updateGlobalNotificationSettings,
    rescheduleAllFutureNotifications,
    cancelNotificationsForItem,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

// Hook to use the context
export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
