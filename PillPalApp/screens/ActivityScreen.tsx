import { Theme } from '@/constants/Theme';
import { useData } from '@/context/DataContext';
import { useFontSize } from '@/context/FontSizeContext';
import { useLanguage } from '@/context/LanguageContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ActivityScreen() {
  const router = useRouter();
  const { state, deleteActivity, deleteMedication, deleteAppointment, updateMedicationTaken, updateAppointmentStatus, addActivity, updateLastViewedActivity, resetNotificationCount, clearAllActivities } = useData();
  const { getFontSize } = useFontSize();
  const { t } = useLanguage();
  const { activities } = state;
  
  // Sorting and filtering state
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [filterType, setFilterType] = useState<'all' | 'medication' | 'appointment'>('all');
  const [showSortFilter, setShowSortFilter] = useState(false);

  // Multi-select state
  const [isMultiSelectMode, setIsMultiSelectMode] = useState(false);
  const [selectedActivities, setSelectedActivities] = useState<Set<string>>(new Set());

  // Update last viewed activity timestamp and reset notification count when component mounts
  useEffect(() => {
    updateLastViewedActivity();
    resetNotificationCount();
  }, []); // Empty dependency array to run only once on mount


  const handleDeleteActivity = (activityId: string, activityName: string) => {
    // Delete the activity directly without confirmation dialog
    // This allows users to quickly clean up their activity log
    deleteActivity(activityId);
  };

  // Multi-select functions
  const toggleMultiSelectMode = () => {
    setIsMultiSelectMode(!isMultiSelectMode);
    setSelectedActivities(new Set());
  };

  const toggleActivitySelection = (activityId: string) => {
    const newSelected = new Set(selectedActivities);
    if (newSelected.has(activityId)) {
      newSelected.delete(activityId);
    } else {
      newSelected.add(activityId);
    }
    setSelectedActivities(newSelected);
  };

  const selectAllActivities = () => {
    const allActivityIds = new Set<string>();
    Object.values(processedActivities).forEach((groupActivities: any[]) => {
      groupActivities.forEach(activity => {
        allActivityIds.add(activity.id);
      });
    });
    setSelectedActivities(allActivityIds);
  };

  const clearSelection = () => {
    setSelectedActivities(new Set());
  };

  const deleteSelectedActivities = () => {
    selectedActivities.forEach(activityId => {
      // Only delete from activity log - this will permanently remove the activity
      deleteActivity(activityId);
    });
    setSelectedActivities(new Set());
    setIsMultiSelectMode(false);
  };

  const handleMedicationToggle = async (medicationId: string, time: string) => {
    const medication = state.medications.find(med => med.id === medicationId);
    if (medication) {
      const takenByTime = medication.takenByTime || {};
      const missedTimes = medication.missedTimes || {};
      const isTaken = takenByTime[time] || false;
      const isMissed = missedTimes[time] || false;
      
      if (isTaken) {
        // Allow reverting completed medications back to upcoming
        await updateMedicationTaken(medicationId, time, false);
        
        // Add activity log for status reversion
        const activityData = {
          type: 'medication' as const,
          name: medication.name,
          time: new Date().toISOString(),
          status: 'upcoming' as const,
          details: 'Medication status reverted to Upcoming',
        };
        addActivity(activityData);
      } else if (isMissed) {
        // If currently missed, mark as completed late
        await updateMedicationTaken(medicationId, time, true);
        
        // Add activity log for late completion
        const activityData = {
          type: 'medication' as const,
          name: medication.name,
          time: new Date().toISOString(),
          status: 'completed' as const,
          details: `Completed late (originally scheduled for ${formatMedicationTime(time)})`,
        };
        addActivity(activityData);
      } else {
        // If upcoming, toggle normally
        await updateMedicationTaken(medicationId, time, !isTaken);
      }
    }
  };

  const handleAppointmentToggle = async (appointmentId: string) => {
    const appointment = state.appointments.find(apt => apt.id === appointmentId);
    if (appointment) {
      if (appointment.status === 'completed') {
        // Allow reverting completed appointments back to upcoming
        await updateAppointmentStatus(appointmentId, 'upcoming');
        
        // Add activity log for status reversion
        const activityData = {
          type: 'appointment' as const,
          name: appointment.title,
          time: new Date().toISOString(),
          status: 'upcoming' as const,
          details: 'Appointment status reverted to Upcoming',
        };
        addActivity(activityData);
      } else if (appointment.status === 'missed') {
        // If currently missed, mark as completed late
        await updateAppointmentStatus(appointmentId, 'completed');
        
        // Add activity log for late completion
        const activityData = {
          type: 'appointment' as const,
          name: appointment.title,
          time: new Date().toISOString(),
          status: 'completed' as const,
          details: `Completed late (originally scheduled for ${new Date(appointment.dateTime).toLocaleString()})`,
        };
        addActivity(activityData);
      } else {
        // If upcoming, toggle normally
        const newStatus = appointment.status === 'upcoming' ? 'completed' : 'upcoming';
        await updateAppointmentStatus(appointmentId, newStatus);
      }
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'medication':
        return 'medical';
      case 'appointment':
        return 'calendar';
      case 'notification':
        return 'notifications';
      default:
        return 'information-circle';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return Theme.colors.success;
      case 'missed':
        return Theme.colors.error;
      case 'upcoming':
        return Theme.colors.warning;
      default:
        return Theme.colors.textSecondary;
    }
  };

  // Helper function to safely create dates
  const safeCreateDate = (dateString: string): Date | null => {
    try {
      if (!dateString) return null;
      const date = new Date(dateString);
      // Check if the date is valid
      if (isNaN(date.getTime())) return null;
      return date;
    } catch (error) {
      console.warn('Invalid date string:', dateString, error);
      return null;
    }
  };

  const formatTime = (timeString: string) => {
    const date = safeCreateDate(timeString);
    if (!date) return 'Invalid Date';
    
    try {
      const now = new Date();
      const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
      
      if (diffInHours < 1) {
        return t('justNow');
      } else if (diffInHours < 24) {
        return `${diffInHours}${t('hoursAgo')}`;
      } else {
        const diffInDays = Math.floor(diffInHours / 24);
        return `${diffInDays}${t('daysAgo')}`;
      }
    } catch (error) {
      console.warn('Error in formatTime:', timeString, error);
      return 'Invalid Date';
    }
  };

  const formatMedicationTime = (timeString: string) => {
    try {
      const [hours, minutes] = timeString.split(':');
      const hour = parseInt(hours);
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const displayHour = hour % 12 || 12;
      return `${displayHour}:${minutes} ${ampm}`;
    } catch (error) {
      console.warn('Error formatting medication time:', timeString, error);
      return timeString;
    }
  };

  const getDateGroup = (timeString: string) => {
    const date = safeCreateDate(timeString);
    if (!date) return 'Invalid Date';
    
    try {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      const weekAgo = new Date(today);
      weekAgo.setDate(weekAgo.getDate() - 7);
      
      const activityDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
      
      if (activityDate.getTime() === today.getTime()) {
        return t('today');
      } else if (activityDate.getTime() === yesterday.getTime()) {
        return t('yesterday');
      } else if (activityDate.getTime() > weekAgo.getTime()) {
        return t('earlierThisWeek');
      } else {
        return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
      }
    } catch (error) {
      console.warn('Error in getDateGroup:', timeString, error);
      return 'Invalid Date';
    }
  };

  // Process and group activities
  const processedActivities = useMemo(() => {
    // Only show activities from the activity log - no current medications/appointments
    const allItems = [];
    
    // Add activity log entries only
    activities.forEach(activity => {
      if (filterType === 'all' || filterType === activity.type) {
        // Safely validate activity data
        if (!activity || !activity.id || !activity.name || !activity.time) return;
        
        const activityDate = safeCreateDate(activity.time);
        if (!activityDate) return;
        
        allItems.push({
          ...activity,
          isCurrentItem: false
        });
      }
    });
    
    // Sort by date with safe date handling
    const sorted = [...allItems].sort((a, b) => {
      const dateA = safeCreateDate(a.time);
      const dateB = safeCreateDate(b.time);
      
      if (!dateA && !dateB) return 0;
      if (!dateA) return 1;
      if (!dateB) return -1;
      
      const timeA = dateA.getTime();
      const timeB = dateB.getTime();
      return sortOrder === 'newest' ? timeB - timeA : timeA - timeB;
    });
    
    // Group by date with safe date handling
    const grouped = sorted.reduce((groups, item) => {
      const itemDate = safeCreateDate(item.time);
      if (!itemDate) return groups;
      
      const group = getDateGroup(item.time);
      if (!groups[group]) {
        groups[group] = [];
      }
      groups[group].push(item);
      return groups;
    }, {} as Record<string, any[]>);
    
    return grouped;
  }, [activities, sortOrder, filterType]);

  const CompactActivityCard = ({ activity }: { activity: any }) => {
    const [showDelete, setShowDelete] = React.useState(false);

    const handleLongPress = () => {
      if (!isMultiSelectMode) {
      setShowDelete(true);
      }
    };

    const handlePress = () => {
      if (isMultiSelectMode) {
        toggleActivitySelection(activity.id);
      }
    };

    const handleDelete = () => {
      // Delete the activity entry from the activity log
        deleteActivity(activity.id);
      setShowDelete(false);
    };

    const handleStatusToggle = () => {
      if (activity.type === 'medication') {
        // Use the medication ID and time from the activity if available
        if (activity.medicationId && activity.medicationTime) {
          handleMedicationToggle(activity.medicationId, activity.medicationTime);
        } else {
          // Fallback to finding by name
          const medication = state.medications.find(med => med.name === activity.name);
          if (medication) {
            const timeMatch = activity.details?.match(/(\d{1,2}:\d{2})/);
            const time = timeMatch ? timeMatch[1] : '00:00';
            handleMedicationToggle(medication.id, time);
          }
        }
      } else if (activity.type === 'appointment') {
        // Use the appointment ID from the activity if available
        if (activity.appointmentId) {
          handleAppointmentToggle(activity.appointmentId);
        } else {
          // Fallback to finding by name
          const appointment = state.appointments.find(apt => apt.title === activity.name);
          if (appointment) {
            handleAppointmentToggle(appointment.id);
          }
        }
      }
    };

    const getStatusIcon = (status: string) => {
      switch (status) {
        case 'upcoming':
          return 'time';
        case 'completed':
          return 'checkmark-circle';
        case 'missed':
          return 'close-circle';
        default:
          return 'information-circle';
      }
    };

    return (
      <View style={styles.swipeContainer}>
        <TouchableOpacity
          style={[
            styles.compactActivityCard,
            isMultiSelectMode && selectedActivities.has(activity.id) && styles.compactActivityCardSelected
          ]}
          onPress={handlePress}
          onLongPress={handleLongPress}
          delayLongPress={500}
          activeOpacity={0.7}
        >
          {isMultiSelectMode && (
            <View style={styles.checkboxContainer}>
              <Ionicons 
                name={selectedActivities.has(activity.id) ? "checkmark-circle" : "ellipse-outline"} 
                size={20} 
                color={selectedActivities.has(activity.id) ? Theme.colors.primary : Theme.colors.textSecondary} 
              />
            </View>
          )}
          <View style={styles.compactIconContainer}>
            <Ionicons 
              name={getActivityIcon(activity.type)} 
              size={20} 
              color={Theme.colors.primary} 
            />
          </View>
          
          <View style={styles.compactContent}>
            <View style={styles.compactHeader}>
              <Text style={styles.compactName} numberOfLines={1}>{activity.name}</Text>
              <View style={[styles.compactStatusBadge, { backgroundColor: getStatusColor(activity.status) }]}>
                <Text style={styles.compactStatusText}>{activity.status.toUpperCase()}</Text>
              </View>
            </View>
            
            <View style={styles.compactFooter}>
              <Text style={styles.compactType}>
                {activity.type === 'medication' ? t('medication') : 
                 activity.type === 'appointment' ? t('appointment') : t('notification')}
              </Text>
              <TouchableOpacity 
                style={styles.compactStatusButton}
                onPress={handleStatusToggle}
              >
                <Ionicons 
                  name={getStatusIcon(activity.status)} 
                  size={16} 
                  color={getStatusColor(activity.status)} 
                />
              </TouchableOpacity>
            </View>
            
            {activity.details && (
              <Text style={styles.compactDetails} numberOfLines={1}>{activity.details}</Text>
            )}
          </View>
        </TouchableOpacity>
        
        {/* Delete Button - Always visible when showDelete is true */}
        {showDelete && (
          <TouchableOpacity
            style={styles.compactDeleteButton}
            onPress={handleDelete}
          >
            <Ionicons name="trash" size={16} color={Theme.colors.white} />
          </TouchableOpacity>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('activity')}</Text>
        <View style={styles.headerButtons}>
          {isMultiSelectMode ? (
            <>
              <TouchableOpacity 
                onPress={clearSelection} 
                style={styles.clearSelectionButton}
              >
                <Ionicons name="close" size={20} color={Theme.colors.textSecondary} />
              </TouchableOpacity>
              <TouchableOpacity 
                onPress={selectAllActivities} 
                style={styles.selectAllButton}
              >
                <Ionicons name="checkmark-done" size={20} color={Theme.colors.primary} />
              </TouchableOpacity>
              <TouchableOpacity 
                onPress={deleteSelectedActivities} 
                style={styles.deleteSelectedButton}
                disabled={selectedActivities.size === 0}
              >
                <Ionicons 
                  name="trash" 
                  size={20} 
                  color={selectedActivities.size === 0 ? Theme.colors.textSecondary : Theme.colors.error} 
                />
              </TouchableOpacity>
            </>
          ) : (
            <>
              <TouchableOpacity 
                onPress={toggleMultiSelectMode} 
                style={styles.multiSelectButton}
              >
                <Ionicons name="checkmark-circle-outline" size={20} color={Theme.colors.primary} />
              </TouchableOpacity>
          <TouchableOpacity 
            onPress={clearAllActivities} 
            style={styles.clearAllButton}
          >
            <Ionicons name="trash-outline" size={20} color={Theme.colors.error} />
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={() => setShowSortFilter(true)} 
            style={styles.sortButton}
          >
            <Ionicons name="filter" size={20} color={Theme.colors.primary} />
          </TouchableOpacity>
            </>
          )}
        </View>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {Object.keys(processedActivities).length === 0 ? (
          <View style={styles.placeholderCard}>
            <Ionicons name="notifications" size={48} color={Theme.colors.textSecondary} />
            <Text style={styles.placeholderTitle}>{t('noRecentActivity')}</Text>
            <Text style={styles.placeholderText}>
              {t('activityDescription')}
            </Text>
          </View>
        ) : (
          <View style={styles.activitiesList}>
            {Object.entries(processedActivities).map(([dateGroup, groupActivities]) => (
              <View key={dateGroup} style={styles.dateGroup}>
                <Text style={styles.dateGroupTitle}>{dateGroup}</Text>
                {groupActivities.map((activity, index) => (
                  <CompactActivityCard 
                    key={`${activity.id}-${index}`} 
                    activity={activity} 
                  />
                ))}
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Sort/Filter Modal */}
      <Modal
        visible={showSortFilter}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowSortFilter(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowSortFilter(false)}
        >
            <View style={styles.sortFilterModal}>
              <Text style={styles.modalTitle}>{t('sortFilter')}</Text>
              
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>{t('sortOrder')}</Text>
                <TouchableOpacity
                  style={[styles.option, sortOrder === 'newest' && styles.optionSelected]}
                  onPress={() => setSortOrder('newest')}
                >
                  <Text style={[styles.optionText, sortOrder === 'newest' && styles.optionTextSelected]}>
                    {t('newestOldest')}
                  </Text>
                  {sortOrder === 'newest' && <Ionicons name="checkmark" size={20} color={Theme.colors.primary} />}
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.option, sortOrder === 'oldest' && styles.optionSelected]}
                  onPress={() => setSortOrder('oldest')}
                >
                  <Text style={[styles.optionText, sortOrder === 'oldest' && styles.optionTextSelected]}>
                    {t('oldestNewest')}
                  </Text>
                  {sortOrder === 'oldest' && <Ionicons name="checkmark" size={20} color={Theme.colors.primary} />}
                </TouchableOpacity>
              </View>

              <View style={styles.section}>
                <Text style={styles.sectionTitle}>{t('filterByType')}</Text>
                <TouchableOpacity
                  style={[styles.option, filterType === 'all' && styles.optionSelected]}
                  onPress={() => setFilterType('all')}
                >
                  <Text style={[styles.optionText, filterType === 'all' && styles.optionTextSelected]}>
                    {t('allActivities')}
                  </Text>
                  {filterType === 'all' && <Ionicons name="checkmark" size={20} color={Theme.colors.primary} />}
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.option, filterType === 'medication' && styles.optionSelected]}
                  onPress={() => setFilterType('medication')}
                >
                  <Text style={[styles.optionText, filterType === 'medication' && styles.optionTextSelected]}>
                    {t('medicationsOnly')}
                  </Text>
                  {filterType === 'medication' && <Ionicons name="checkmark" size={20} color={Theme.colors.primary} />}
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.option, filterType === 'appointment' && styles.optionSelected]}
                  onPress={() => setFilterType('appointment')}
                >
                  <Text style={[styles.optionText, filterType === 'appointment' && styles.optionTextSelected]}>
                    {t('appointmentsOnly')}
                  </Text>
                  {filterType === 'appointment' && <Ionicons name="checkmark" size={20} color={Theme.colors.primary} />}
                </TouchableOpacity>
              </View>
            </View>
        </TouchableOpacity>
      </Modal>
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
  headerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  multiSelectButton: {
    padding: Theme.spacing.sm,
    marginRight: Theme.spacing.xs,
  },
  clearSelectionButton: {
    padding: Theme.spacing.sm,
    marginRight: Theme.spacing.xs,
  },
  selectAllButton: {
    padding: Theme.spacing.sm,
    marginRight: Theme.spacing.xs,
  },
  deleteSelectedButton: {
    padding: Theme.spacing.sm,
  },
  clearAllButton: {
    padding: Theme.spacing.sm,
    marginRight: Theme.spacing.xs,
  },
  sortButton: {
    padding: Theme.spacing.sm,
  },
  content: {
    flex: 1,
    paddingHorizontal: Theme.spacing.lg,
  },
  placeholderCard: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Theme.spacing.xxl,
    marginTop: Theme.spacing.xxl,
  },
  placeholderTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: Theme.colors.text,
    marginTop: Theme.spacing.lg,
    marginBottom: Theme.spacing.md,
  },
  placeholderText: {
    fontSize: 16,
    color: Theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  activitiesList: {
    paddingVertical: Theme.spacing.sm,
  },
  dateGroup: {
    marginBottom: Theme.spacing.lg,
  },
  dateGroupTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.sm,
  },
  swipeContainer: {
    position: 'relative',
    marginBottom: Theme.spacing.xs,
    flexDirection: 'row',
  },
  compactActivityCard: {
    flexDirection: 'row',
    backgroundColor: Theme.colors.white,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.sm,
    flex: 1,
    alignItems: 'center',
    ...Theme.shadows.small,
  },
  compactActivityCardSelected: {
    backgroundColor: Theme.colors.backgroundWarm,
    borderWidth: 2,
    borderColor: Theme.colors.primary,
  },
  checkboxContainer: {
    marginRight: Theme.spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  compactDeleteButton: {
    width: 40,
    backgroundColor: Theme.colors.error,
    justifyContent: 'center',
    alignItems: 'center',
    borderTopRightRadius: Theme.borderRadius.md,
    borderBottomRightRadius: Theme.borderRadius.md,
    marginLeft: Theme.spacing.xs,
  },
  compactIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Theme.colors.backgroundWarm,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.sm,
  },
  compactContent: {
    flex: 1,
  },
  compactHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.xs,
  },
  compactName: {
    fontSize: 14,
    fontWeight: '600',
    color: Theme.colors.text,
    flex: 1,
    marginRight: Theme.spacing.xs,
  },
  compactStatusBadge: {
    paddingHorizontal: Theme.spacing.xs,
    paddingVertical: 2,
    borderRadius: Theme.borderRadius.sm,
  },
  compactStatusText: {
    fontSize: 10,
    fontWeight: '600',
    color: Theme.colors.white,
    textTransform: 'uppercase',
  },
  compactFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  compactType: {
    fontSize: 12,
    color: Theme.colors.textSecondary,
  },
  compactTime: {
    fontSize: 12,
    color: Theme.colors.textSecondary,
  },
  compactStatusButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Theme.colors.backgroundWarm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  compactDetails: {
    fontSize: 11,
    color: Theme.colors.textSecondary,
    marginTop: Theme.spacing.xs,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sortFilterModal: {
    backgroundColor: Theme.colors.white,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    margin: Theme.spacing.lg,
    maxWidth: 300,
    width: '90%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.lg,
    textAlign: 'center',
  },
  section: {
    marginBottom: Theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.sm,
  },
  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.sm,
    marginBottom: Theme.spacing.xs,
  },
  optionSelected: {
    backgroundColor: Theme.colors.backgroundWarm,
  },
  optionText: {
    fontSize: 14,
    color: Theme.colors.text,
  },
  optionTextSelected: {
    color: Theme.colors.primary,
    fontWeight: '500',
  },
});
