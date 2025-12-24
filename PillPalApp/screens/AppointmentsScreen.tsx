import { Theme } from '@/constants/Theme';
import { useData } from '@/context/DataContext';
import { useFontSize } from '@/context/FontSizeContext';
import { useLanguage } from '@/context/LanguageContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import {
    Alert,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AppointmentsScreen() {
  const router = useRouter();
  const { state, updateAppointmentStatus, deleteAppointment, addActivity } = useData();
  const { getFontSize } = useFontSize();
  const { t } = useLanguage();
  
  // Sorting and filtering state
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [filterStatus, setFilterStatus] = useState<'all' | 'upcoming' | 'completed' | 'missed'>('all');
  const [showSortFilter, setShowSortFilter] = useState(false);

  // Auto-update appointment statuses based on current time
  useEffect(() => {
    const now = new Date();
    
    state.appointments.forEach(appointment => {
      const appointmentDate = new Date(appointment.dateTime);
      
      // If appointment is past due and still marked as upcoming, mark as missed
      if (appointmentDate < now && appointment.status === 'upcoming') {
        updateAppointmentStatus(appointment.id, 'missed');
      }
    });
  }, [state.appointments, updateAppointmentStatus]); // Run when appointments change

  const handleAppointmentToggle = (appointmentId: string) => {
    const appointment = state.appointments.find(apt => apt.id === appointmentId);
    if (appointment) {
      if (appointment.status === 'completed') {
        // Allow reverting completed appointments back to upcoming
        updateAppointmentStatus(appointmentId, 'upcoming');
        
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
        updateAppointmentStatus(appointmentId, 'completed');
      } else {
        // If upcoming, toggle normally
      const newStatus = appointment.status === 'upcoming' ? 'completed' : 'upcoming';
      updateAppointmentStatus(appointmentId, newStatus);
    }
    }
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

  const getDateGroup = (dateTime: string) => {
    const appointmentDate = new Date(dateTime);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const weekFromNow = new Date(today);
    weekFromNow.setDate(weekFromNow.getDate() + 7);
    
    const appointmentDay = new Date(appointmentDate.getFullYear(), appointmentDate.getMonth(), appointmentDate.getDate());
    
    if (appointmentDay.getTime() === today.getTime()) {
      return t('today');
    } else if (appointmentDay.getTime() === tomorrow.getTime()) {
      return t('tomorrow');
    } else if (appointmentDay.getTime() > today.getTime() && appointmentDay.getTime() <= weekFromNow.getTime()) {
      return t('thisWeek');
    } else {
      return t('later');
    }
  };

  const formatAppointmentTime = (dateTime: string) => {
    const appointmentDate = new Date(dateTime);
    return appointmentDate.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return Theme.colors.primary; // Green
      case 'completed':
        return '#4CAF50'; // Darker green
      case 'missed':
        return '#F44336'; // Red
      default:
        return Theme.colors.textSecondary;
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
        return 'calendar';
    }
  };

  // Process and group appointments
  const processedAppointments = useMemo(() => {
    let filtered = state.appointments;
    
    // Filter by status
    if (filterStatus !== 'all') {
      filtered = state.appointments.filter(appointment => appointment.status === filterStatus);
    }
    
    // Sort by date
    const sorted = [...filtered].sort((a, b) => {
      const dateA = new Date(a.dateTime).getTime();
      const dateB = new Date(b.dateTime).getTime();
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });
    
    // Group by date
    const grouped = sorted.reduce((groups, appointment) => {
      const group = getDateGroup(appointment.dateTime);
      if (!groups[group]) {
        groups[group] = [];
      }
      groups[group].push(appointment);
      return groups;
    }, {} as Record<string, typeof state.appointments>);
    
    return grouped;
  }, [state.appointments, sortOrder, filterStatus]);

  // Compact Appointment Card Component
  const CompactAppointmentCard = ({ appointment }: { appointment: any }) => {
    return (
      <TouchableOpacity
        style={styles.compactAppointmentCard}
        onLongPress={() => handleAppointmentLongPress(appointment.id, appointment.title)}
        onPress={() => handleAppointmentToggle(appointment.id)}
        delayLongPress={500}
        activeOpacity={0.7}
      >
        <View style={styles.compactIconContainer}>
          <Ionicons 
            name="calendar" 
            size={20} 
            color={Theme.colors.primary} 
          />
        </View>
        
        <View style={styles.compactContent}>
          <View style={styles.compactHeader}>
            <Text style={styles.compactTitle} numberOfLines={1}>{appointment.title}</Text>
            <View style={[styles.compactStatusBadge, { backgroundColor: getStatusColor(appointment.status) }]}>
              <Text style={styles.compactStatusText}>{appointment.status.toUpperCase()}</Text>
            </View>
          </View>
          
          <View style={styles.compactFooter}>
            <Text style={styles.compactTime}>{formatAppointmentTime(appointment.dateTime)}</Text>
            <TouchableOpacity 
              style={styles.compactStatusButton}
              onPress={() => handleAppointmentToggle(appointment.id)}
            >
              <Ionicons 
                name={getStatusIcon(appointment.status)} 
                size={16} 
                color={getStatusColor(appointment.status)} 
              />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
        <Text style={styles.title}>{t('appointments')}</Text>
            <TouchableOpacity 
              onPress={() => setShowSortFilter(true)} 
              style={styles.sortButton}
            >
              <Ionicons name="filter" size={20} color={Theme.colors.primary} />
            </TouchableOpacity>
          </View>

          {/* Appointments List */}
          <View style={styles.appointmentsContainer}>
            {Object.keys(processedAppointments).length === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons name="calendar-outline" size={64} color={Theme.colors.textSecondary} />
                <Text style={styles.emptyStateTitle}>{t('noAppointments')}</Text>
                <Text style={styles.emptyStateText}>
                  {t('tapToAddFirstAppointment')}
                </Text>
              </View>
            ) : (
              Object.entries(processedAppointments).map(([dateGroup, groupAppointments]) => (
                <View key={dateGroup} style={styles.dateGroup}>
                  <Text style={styles.dateGroupTitle}>{dateGroup}</Text>
                  {groupAppointments.map((appointment) => (
                    <CompactAppointmentCard 
                      key={appointment.id} 
                      appointment={appointment} 
                    />
                  ))}
                </View>
              ))
            )}
      </View>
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
                <Text style={styles.sectionTitle}>{t('filterByStatus')}</Text>
                <TouchableOpacity
                  style={[styles.option, filterStatus === 'all' && styles.optionSelected]}
                  onPress={() => setFilterStatus('all')}
                >
                  <Text style={[styles.optionText, filterStatus === 'all' && styles.optionTextSelected]}>
                    {t('allAppointments')}
                  </Text>
                  {filterStatus === 'all' && <Ionicons name="checkmark" size={20} color={Theme.colors.primary} />}
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.option, filterStatus === 'upcoming' && styles.optionSelected]}
                  onPress={() => setFilterStatus('upcoming')}
                >
                  <Text style={[styles.optionText, filterStatus === 'upcoming' && styles.optionTextSelected]}>
                    {t('upcomingOnly')}
                  </Text>
                  {filterStatus === 'upcoming' && <Ionicons name="checkmark" size={20} color={Theme.colors.primary} />}
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.option, filterStatus === 'completed' && styles.optionSelected]}
                  onPress={() => setFilterStatus('completed')}
                >
                  <Text style={[styles.optionText, filterStatus === 'completed' && styles.optionTextSelected]}>
                    {t('completedOnly')}
                  </Text>
                  {filterStatus === 'completed' && <Ionicons name="checkmark" size={20} color={Theme.colors.primary} />}
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.option, filterStatus === 'missed' && styles.optionSelected]}
                  onPress={() => setFilterStatus('missed')}
                >
                  <Text style={[styles.optionText, filterStatus === 'missed' && styles.optionTextSelected]}>
                    {t('missedOnly')}
                  </Text>
                  {filterStatus === 'missed' && <Ionicons name="checkmark" size={20} color={Theme.colors.primary} />}
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        </Modal>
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
    paddingVertical: Theme.spacing.lg,
    backgroundColor: Theme.colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.borderLight,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Theme.colors.text,
  },
  sortButton: {
    padding: Theme.spacing.sm,
  },
  appointmentsContainer: {
    padding: Theme.spacing.lg,
  },
  dateGroup: {
    marginBottom: Theme.spacing.lg,
  },
  dateGroupTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.md,
    paddingHorizontal: Theme.spacing.sm,
  },
  compactAppointmentCard: {
    flexDirection: 'row',
    backgroundColor: Theme.colors.white,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.sm,
    alignItems: 'center',
    minHeight: 60,
    ...Theme.shadows.small,
  },
  compactIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Theme.colors.backgroundWarm,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
  },
  compactContent: {
    flex: 1,
  },
  compactHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.sm,
  },
  compactTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text,
    flex: 1,
    marginRight: Theme.spacing.sm,
  },
  compactStatusBadge: {
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: Theme.spacing.xs,
    borderRadius: Theme.borderRadius.full,
    minWidth: 44,
    alignItems: 'center',
  },
  compactStatusText: {
    fontSize: 12,
    fontWeight: '600',
    color: Theme.colors.white,
    textTransform: 'uppercase',
  },
  compactFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  compactTime: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    fontWeight: '500',
  },
  compactStatusButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Theme.colors.backgroundWarm,
    justifyContent: 'center',
    alignItems: 'center',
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
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Theme.spacing.xxl * 2,
  },
  emptyStateTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: Theme.colors.text,
    marginTop: Theme.spacing.lg,
    marginBottom: Theme.spacing.sm,
  },
  emptyStateText: {
    fontSize: 16,
    color: Theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
});