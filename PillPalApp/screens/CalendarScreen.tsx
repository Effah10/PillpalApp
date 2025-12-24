import { Theme } from '@/constants/Theme';
import { useData } from '@/context/DataContext';
import { useDate } from '@/context/DateContext';
import { useFontSize } from '@/context/FontSizeContext';
import { useLanguage } from '@/context/LanguageContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, Modal, PanResponder, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CalendarScreen() {
  const { state, updateMedicationTaken, updateAppointmentStatus, deleteMedication, deleteAppointment } = useData();
  const { dateState, setSelectedDate, isToday, getDateString, formatDate } = useDate();
  const { getFontSize } = useFontSize();
  const { t } = useLanguage();
  const [selectedDateEvents, setSelectedDateEvents] = useState<any[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedDateForModal, setSelectedDateForModal] = useState<Date | null>(null);
  const [showMonthYearPicker, setShowMonthYearPicker] = useState(false);

  // Get current month and year
  const currentMonth = dateState.selectedDate.getMonth();
  const currentYear = dateState.selectedDate.getFullYear();
  
  // Get first day of month and number of days
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
  const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();
  const startingDayOfWeek = firstDayOfMonth.getDay();

  // Generate calendar days
  const calendarDays = [];
  
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarDays.push(null);
  }
  
  // Add days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  // Get medications and appointments for a specific date
  const getDateData = (day: number) => {
    const date = new Date(currentYear, currentMonth, day);
    const dateString = getDateString(date);
    
    const medications = state.medications.filter(med => med.date === dateString);
    const appointments = state.appointments.filter(apt => {
      const appointmentDate = getDateString(new Date(apt.dateTime));
      return appointmentDate === dateString;
    });

    return { medications, appointments };
  };

  // Get status for a day (completed, missed, upcoming, or none)
  const getDayStatus = (day: number) => {
    const { medications, appointments } = getDateData(day);
    const now = new Date();
    const dayDate = new Date(currentYear, currentMonth, day);
    
    if (medications.length === 0 && appointments.length === 0) {
      return 'none';
    }

    // Check if any medications are missed
    const hasMissedMedications = medications.some(med => {
      // Add safety checks for undefined properties
      if (!med.times || !Array.isArray(med.times) || !med.takenByTime || !med.missedTimes) {
        return false;
      }
      
      return med.times.some(time => {
        const [hours, minutes] = time.split(':');
        const scheduledTime = new Date(dayDate);
        scheduledTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
        return now > scheduledTime && !med.takenByTime[time] && med.missedTimes[time];
      });
    });

    // Check if any appointments are missed
    const hasMissedAppointments = appointments.some(apt => apt.status === 'missed');

    if (hasMissedMedications || hasMissedAppointments) {
      return 'missed';
    }

    // Check if all medications are taken
    const allMedicationsTaken = medications.every(med => {
      // Add safety checks for undefined properties
      if (!med.times || !Array.isArray(med.times) || !med.takenByTime) {
        return true; // If no times defined, consider it "taken" to avoid false negatives
      }
      
      return med.times.every(time => med.takenByTime[time]);
    });

    // Check if all appointments are completed
    const allAppointmentsCompleted = appointments.every(apt => 
      apt.status === 'completed'
    );

    if (allMedicationsTaken && allAppointmentsCompleted) {
      return 'completed';
    }

    return 'upcoming';
  };

  const handleDatePress = (day: number) => {
    const date = new Date(currentYear, currentMonth, day);
    setSelectedDate(date);
    
    // Get events for this date
    const { medications, appointments } = getDateData(day);
    const events = [
      ...medications.map(med => ({ ...med, type: 'medication' })),
      ...appointments.map(apt => ({ ...apt, type: 'appointment' }))
    ].sort((a, b) => {
      // First sort by type (medications before appointments)
      if (a.type !== b.type) {
        return a.type === 'medication' ? -1 : 1;
      }
      // Then sort by time if same type
      if (a.type === 'medication' && b.type === 'medication') {
        // For medications, sort by their scheduled times
        const timeA = a.times && a.times.length > 0 ? a.times[0] : '00:00';
        const timeB = b.times && b.times.length > 0 ? b.times[0] : '00:00';
        return timeA.localeCompare(timeB);
      }
      if (a.type === 'appointment' && b.type === 'appointment') {
        // For appointments, sort by their scheduled time
        const timeA = new Date(a.dateTime).getTime();
        const timeB = new Date(b.dateTime).getTime();
        return timeA - timeB;
      }
      return 0;
    });
    
    setSelectedDateEvents(events);
    setSelectedDateForModal(date);
    setModalVisible(true);
  };

  const handleMedicationToggle = async (medicationId: string, time: string) => {
    const medication = state.medications.find(med => med.id === medicationId);
    if (medication) {
      const takenByTime = medication.takenByTime || {};
      const isTaken = takenByTime[time] || false;
      await updateMedicationTaken(medicationId, time, !isTaken);
    }
  };

  const handleAppointmentToggle = async (appointmentId: string) => {
    const appointment = state.appointments.find(apt => apt.id === appointmentId);
    if (appointment) {
      const newStatus = appointment.status === 'upcoming' ? 'completed' : 'upcoming';
      await updateAppointmentStatus(appointmentId, newStatus);
    }
  };

  const handleDeleteMedication = (medicationId: string, medicationName: string) => {
    Alert.alert(
      t('deleteMedication'),
      `${t('areYouSureDeleteMedication')} "${medicationName}"? ${t('thisActionCannotBeUndone')}`,
      [
        { text: t('cancel'), style: 'cancel' },
        { 
          text: t('delete'), 
          style: 'destructive',
          onPress: () => {
            deleteMedication(medicationId);
            // Refresh modal events
            if (selectedDateForModal) {
              const day = selectedDateForModal.getDate();
              const { medications, appointments } = getDateData(day);
              const events = [
                ...medications.map(med => ({ ...med, type: 'medication' })),
                ...appointments.map(apt => ({ ...apt, type: 'appointment' }))
              ].sort((a, b) => {
                // First sort by type (medications before appointments)
                if (a.type !== b.type) {
                  return a.type === 'medication' ? -1 : 1;
                }
                // Then sort by time if same type
                if (a.type === 'medication' && b.type === 'medication') {
                  // For medications, sort by their scheduled times
                  const timeA = a.times && a.times.length > 0 ? a.times[0] : '00:00';
                  const timeB = b.times && b.times.length > 0 ? b.times[0] : '00:00';
                  return timeA.localeCompare(timeB);
                }
                if (a.type === 'appointment' && b.type === 'appointment') {
                  // For appointments, sort by their scheduled time
                  const timeA = new Date(a.dateTime).getTime();
                  const timeB = new Date(b.dateTime).getTime();
                  return timeA - timeB;
                }
                return 0;
              });
              setSelectedDateEvents(events);
            }
          }
        }
      ]
    );
  };

  const handleDeleteAppointment = (appointmentId: string, appointmentTitle: string) => {
    Alert.alert(
      t('deleteAppointment'),
      `${t('areYouSureDeleteAppointment')} "${appointmentTitle}"? ${t('thisActionCannotBeUndone')}`,
      [
        { text: t('cancel'), style: 'cancel' },
        { 
          text: t('delete'), 
          style: 'destructive',
          onPress: () => {
            deleteAppointment(appointmentId);
            // Refresh modal events
            if (selectedDateForModal) {
              const day = selectedDateForModal.getDate();
              const { medications, appointments } = getDateData(day);
              const events = [
                ...medications.map(med => ({ ...med, type: 'medication' })),
                ...appointments.map(apt => ({ ...apt, type: 'appointment' }))
              ].sort((a, b) => {
                // First sort by type (medications before appointments)
                if (a.type !== b.type) {
                  return a.type === 'medication' ? -1 : 1;
                }
                // Then sort by time if same type
                if (a.type === 'medication' && b.type === 'medication') {
                  // For medications, sort by their scheduled times
                  const timeA = a.times && a.times.length > 0 ? a.times[0] : '00:00';
                  const timeB = b.times && b.times.length > 0 ? b.times[0] : '00:00';
                  return timeA.localeCompare(timeB);
                }
                if (a.type === 'appointment' && b.type === 'appointment') {
                  // For appointments, sort by their scheduled time
                  const timeA = new Date(a.dateTime).getTime();
                  const timeB = new Date(b.dateTime).getTime();
                  return timeA - timeB;
                }
                return 0;
              });
              setSelectedDateEvents(events);
            }
          }
        }
      ]
    );
  };

  const monthNames = [
    t('january'), t('february'), t('march'), t('april'), t('may'), t('june'),
    t('july'), t('august'), t('september'), t('october'), t('november'), t('december')
  ];

  const handleMonthYearChange = (month: number, year: number) => {
    const newDate = new Date(year, month, 1);
    setSelectedDate(newDate);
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

  const weekDays = [t('sunday'), t('monday'), t('tuesday'), t('wednesday'), t('thursday'), t('friday'), t('saturday')];

  // Swipeable Event Item Component
  const SwipeableEventItem = ({ event }: { event: any }) => {
    const [swipeOffset, setSwipeOffset] = useState(0);
    const [isSwipeActive, setIsSwipeActive] = useState(false);

    const panResponder = PanResponder.create({
      onMoveShouldSetPanResponder: (evt, gestureState) => {
        return Math.abs(gestureState.dx) > 10 && Math.abs(gestureState.dy) < 50;
      },
      onPanResponderMove: (evt, gestureState) => {
        if (gestureState.dx < 0) {
          setSwipeOffset(Math.max(gestureState.dx, -80));
          setIsSwipeActive(gestureState.dx < -20);
        } else if (gestureState.dx > 0) {
          setSwipeOffset(Math.min(gestureState.dx, 80));
          setIsSwipeActive(gestureState.dx > 20);
        } else {
          setSwipeOffset(0);
          setIsSwipeActive(false);
        }
      },
      onPanResponderRelease: (evt, gestureState) => {
        if (gestureState.dx < -40) {
          setSwipeOffset(-80);
          setIsSwipeActive(true);
        } else if (gestureState.dx > 40) {
          setSwipeOffset(80);
          setIsSwipeActive(true);
        } else {
          setSwipeOffset(0);
          setIsSwipeActive(false);
        }
      },
    });

    const getEventIcon = () => {
      if (event.type === 'medication') {
        switch (event.type) {
          case 'Pill':
            return <Ionicons name="medical" size={24} color={Theme.colors.primary} />;
          case 'Capsule':
            return <Ionicons name="medical" size={24} color={Theme.colors.primary} />;
          case 'Syrup':
            return <Ionicons name="water" size={24} color={Theme.colors.primary} />;
          case 'Injection':
            return <Ionicons name="medical" size={24} color={Theme.colors.primary} />;
          default:
            return <Ionicons name="medical" size={24} color={Theme.colors.primary} />;
        }
      } else {
        return <Ionicons name="calendar" size={24} color={Theme.colors.primary} />;
      }
    };

    const getEventStatus = () => {
      if (event.type === 'medication') {
        const takenByTime = event.takenByTime || {};
        const missedTimes = event.missedTimes || {};
        const hasTaken = event.times?.some((time: string) => takenByTime[time]);
        const hasMissed = event.times?.some((time: string) => missedTimes[time]);
        
        if (hasMissed) return 'missed';
        if (hasTaken) return 'completed';
        return 'upcoming';
      } else {
        return event.status;
      }
    };

    const status = getEventStatus();

    return (
      <View style={styles.swipeContainer}>
        <View 
          {...panResponder.panHandlers}
          style={[styles.eventItem, { transform: [{ translateX: swipeOffset }] }]}
        >
          <View style={styles.eventIcon}>
            {getEventIcon()}
          </View>
          <View style={styles.eventDetails}>
            <Text style={styles.eventTitle}>
              {event.type === 'medication' ? event.name : event.title}
            </Text>
            <Text style={styles.eventSubtitle}>
              {event.type === 'medication' 
                ? `${event.dosage} - ${event.times?.join(', ') || 'No times'}`
                : new Date(event.dateTime).toLocaleTimeString('en-US', { 
                    hour: 'numeric', 
                    minute: '2-digit',
                    hour12: true 
                  })
              }
            </Text>
            <View style={styles.eventStatusContainer}>
              <View style={[
                styles.eventStatusDot,
                status === 'completed' && styles.statusCompleted,
                status === 'missed' && styles.statusMissed,
                status === 'upcoming' && styles.statusUpcoming
              ]} />
              <Text style={[
                styles.eventStatusText,
                status === 'completed' && styles.statusTextCompleted,
                status === 'missed' && styles.statusTextMissed,
                status === 'upcoming' && styles.statusTextUpcoming
              ]}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </Text>
            </View>
          </View>
          <TouchableOpacity 
            style={styles.eventToggle}
            onPress={() => {
              if (event.type === 'medication') {
                // For medications, toggle the first time slot
                if (event.times && event.times.length > 0) {
                  handleMedicationToggle(event.id, event.times[0]);
                }
              } else {
                handleAppointmentToggle(event.id);
              }
            }}
          >
            <View style={[
              styles.toggleButton,
              status === 'completed' && styles.toggleButtonCompleted,
              status === 'missed' && styles.toggleButtonMissed
            ]}>
              {status === 'completed' && (
                <Ionicons name="checkmark" size={16} color={Theme.colors.white} />
              )}
              {status === 'missed' && (
                <Ionicons name="close" size={16} color={Theme.colors.white} />
              )}
            </View>
          </TouchableOpacity>
        </View>
        
        {/* Swipe Right - Complete */}
        <TouchableOpacity
          style={[styles.swipeAction, styles.swipeComplete, { opacity: swipeOffset > 20 ? 1 : 0 }]}
          onPress={() => {
            if (event.type === 'medication' && event.times && event.times.length > 0) {
              handleMedicationToggle(event.id, event.times[0]);
            } else if (event.type === 'appointment') {
              handleAppointmentToggle(event.id);
            }
            setSwipeOffset(0);
            setIsSwipeActive(false);
          }}
        >
          <Ionicons name="checkmark" size={20} color={Theme.colors.white} />
        </TouchableOpacity>
        
        {/* Swipe Left - Delete */}
        <TouchableOpacity
          style={[styles.swipeAction, styles.swipeDelete, { opacity: swipeOffset < -20 ? 1 : 0 }]}
          onPress={() => {
            if (event.type === 'medication') {
              handleDeleteMedication(event.id, event.name);
            } else {
              handleDeleteAppointment(event.id, event.title);
            }
            setSwipeOffset(0);
            setIsSwipeActive(false);
          }}
        >
          <Ionicons name="trash" size={20} color={Theme.colors.white} />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>{t('medicationAppointmentSchedule')}</Text>
          </View>

          {/* Month/Year Selector */}
          <TouchableOpacity 
            style={styles.monthYearSelector}
            onPress={() => setShowMonthYearPicker(true)}
          >
            <Text style={styles.monthYearText}>
              {monthNames[currentMonth]} {currentYear}
            </Text>
            <Ionicons name="chevron-down" size={20} color={Theme.colors.textSecondary} />
          </TouchableOpacity>

          {/* Weekday Headers */}
          <View style={styles.weekdayHeaders}>
            {weekDays.map((day, index) => (
              <Text key={index} style={[styles.weekdayText, { fontSize: getFontSize(14) }]}>{day}</Text>
            ))}
          </View>

          {/* Calendar Grid */}
          <View style={styles.calendarGrid}>
            {calendarDays.map((day, index) => {
              if (day === null) {
                return <View key={index} style={styles.emptyDay} />;
              }

              const date = new Date(currentYear, currentMonth, day);
              const isSelected = getDateString(date) === getDateString(dateState.selectedDate);
              const isCurrentDay = isToday(date);
              const status = getDayStatus(day);

              return (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.dayCell,
                    isSelected && styles.dayCellSelected,
                    isCurrentDay && !isSelected && styles.dayCellToday
                  ]}
                  onPress={() => handleDatePress(day)}
                >
                  <Text style={[
                    styles.dayText,
                    { fontSize: getFontSize(18) },
                    isSelected && styles.dayTextSelected,
                    isCurrentDay && !isSelected && styles.dayTextToday
                  ]}>
                    {day}
                  </Text>
                  
                  {/* Status Dots Below Date */}
                  {status !== 'none' && (
                    <View style={styles.statusDotsContainer}>
                      <View style={[
                        styles.statusDot,
                        status === 'completed' && styles.statusDotCompleted,
                        status === 'missed' && styles.statusDotMissed,
                        status === 'upcoming' && styles.statusDotUpcoming
                      ]} />
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Legend */}
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, styles.statusDotCompleted]} />
              <Text style={[styles.legendText, { fontSize: getFontSize(14) }]}>{t('completed')}</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, styles.statusDotMissed]} />
              <Text style={[styles.legendText, { fontSize: getFontSize(14) }]}>{t('missed')}</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, styles.statusDotUpcoming]} />
              <Text style={[styles.legendText, { fontSize: getFontSize(14) }]}>{t('upcoming')}</Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>

      {/* Event Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { fontSize: getFontSize(20) }]}>
                {selectedDateForModal ? formatDate(selectedDateForModal, 'long') : 'Events'}
              </Text>
              <TouchableOpacity 
                style={styles.modalCloseButton}
                onPress={() => setModalVisible(false)}
              >
                <Ionicons name="close" size={24} color={Theme.colors.text} />
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.modalEventsList} showsVerticalScrollIndicator={false}>
              {selectedDateEvents.length === 0 ? (
                <View style={styles.emptyModalState}>
                  <Text style={[styles.emptyModalText, { fontSize: getFontSize(16) }]}>{t('noEventsScheduled')}</Text>
                </View>
              ) : (
                selectedDateEvents.map((event, index) => (
                  <SwipeableEventItem key={`${event.id}-${index}`} event={event} />
                ))
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Month/Year Picker Modal */}
      <Modal
        visible={showMonthYearPicker}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowMonthYearPicker(false)}
      >
        <View style={styles.pickerOverlay}>
          <View style={styles.pickerContent}>
            <View style={styles.pickerHeader}>
              <Text style={styles.pickerTitle}>{t('selectMonthYear')}</Text>
              <TouchableOpacity 
                style={styles.pickerCloseButton}
                onPress={() => setShowMonthYearPicker(false)}
              >
                <Ionicons name="close" size={24} color={Theme.colors.text} />
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.pickerScroll} showsVerticalScrollIndicator={false}>
              <View style={styles.monthsGrid}>
                {monthNames.map((month, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.monthButton,
                      index === currentMonth && styles.monthButtonActive
                    ]}
                    onPress={() => handleMonthYearChange(index, currentYear)}
                  >
                    <Text style={[
                      styles.monthButtonText,
                      index === currentMonth && styles.monthButtonTextActive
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
                        year === currentYear && styles.yearButtonActive
                      ]}
                      onPress={() => handleMonthYearChange(currentMonth, year)}
                    >
                      <Text style={[
                        styles.yearButtonText,
                        year === currentYear && styles.yearButtonTextActive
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
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.lg,
    backgroundColor: Theme.colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.borderLight,
    alignItems: 'center',
  },
  headerTitle: {
    ...Theme.typography.h3,
    color: Theme.colors.text,
    fontWeight: '600',
    textAlign: 'center',
  },
  monthYearSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Theme.colors.background,
    paddingVertical: Theme.spacing.md,
    marginHorizontal: Theme.spacing.lg,
    marginTop: Theme.spacing.md,
    borderRadius: Theme.borderRadius.md,
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
  },
  monthYearText: {
    ...Theme.typography.h4,
    color: Theme.colors.text,
    marginRight: Theme.spacing.sm,
    fontWeight: '600',
  },
  weekdayHeaders: {
    flexDirection: 'row',
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
    backgroundColor: Theme.colors.background,
    marginTop: Theme.spacing.sm,
  },
  weekdayText: {
    flex: 1,
    textAlign: 'center',
    ...Theme.typography.caption,
    color: Theme.colors.textSecondary,
    fontWeight: '600',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Theme.spacing.lg,
    backgroundColor: Theme.colors.background,
    paddingBottom: Theme.spacing.lg,
  },
  emptyDay: {
    width: '14.28%',
    aspectRatio: 1,
  },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    marginVertical: Theme.spacing.xs,
  },
  dayCellSelected: {
    backgroundColor: Theme.colors.primary,
    borderRadius: 20, // Pill shape
    marginHorizontal: 4,
  },
  dayCellToday: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: 20, // Pill shape
    borderWidth: 2,
    borderColor: Theme.colors.primary,
    marginHorizontal: 4,
  },
  dayText: {
    fontSize: 18,
    fontWeight: '600',
    color: Theme.colors.text,
  },
  dayTextSelected: {
    color: Theme.colors.white,
    fontWeight: '700',
  },
  dayTextToday: {
    color: Theme.colors.primary,
    fontWeight: '700',
  },
  statusDotsContainer: {
    position: 'absolute',
    bottom: 2,
    left: '50%',
    transform: [{ translateX: -4 }],
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusDotCompleted: {
    backgroundColor: Theme.colors.primary, // Green
  },
  statusDotMissed: {
    backgroundColor: Theme.colors.error, // Red
  },
  statusDotUpcoming: {
    backgroundColor: Theme.colors.warning, // Yellow
  },
  statusIndicator: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusCompleted: {
    backgroundColor: Theme.colors.calendarCompleted,
  },
  statusMissed: {
    backgroundColor: Theme.colors.calendarMissed,
  },
  statusUpcoming: {
    backgroundColor: Theme.colors.calendarUpcoming,
  },
  upcomingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Theme.colors.white,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.lg,
    backgroundColor: Theme.colors.background,
    marginTop: Theme.spacing.sm,
    marginBottom: 100, // Space for bottom navigation
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: Theme.spacing.sm,
  },
  legendText: {
    fontSize: 14,
    fontWeight: '600',
    color: Theme.colors.textSecondary,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Theme.colors.background,
    borderTopLeftRadius: Theme.borderRadius.xl,
    borderTopRightRadius: Theme.borderRadius.xl,
    maxHeight: '70%',
    paddingBottom: 100, // Space for bottom navigation
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.borderLight,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Theme.colors.text,
  },
  modalCloseButton: {
    padding: Theme.spacing.sm,
  },
  modalEventsList: {
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
  },
  emptyModalState: {
    padding: Theme.spacing.xl,
    alignItems: 'center',
  },
  emptyModalText: {
    fontSize: 16,
    color: Theme.colors.textSecondary,
    textAlign: 'center',
  },
  // Event Item Styles
  swipeContainer: {
    position: 'relative',
    marginBottom: Theme.spacing.md,
  },
  eventItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  eventIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
  },
  eventDetails: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: 4,
  },
  eventSubtitle: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    marginBottom: 8,
  },
  eventStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventStatusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: Theme.spacing.sm,
  },
  eventStatusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  statusTextCompleted: {
    color: Theme.colors.primary,
  },
  statusTextMissed: {
    color: Theme.colors.error,
  },
  statusTextUpcoming: {
    color: Theme.colors.warning,
  },
  eventToggle: {
    padding: Theme.spacing.sm,
  },
  toggleButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Theme.colors.borderLight,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  toggleButtonCompleted: {
    backgroundColor: Theme.colors.primary,
    borderColor: Theme.colors.primary,
  },
  toggleButtonMissed: {
    backgroundColor: Theme.colors.error,
    borderColor: Theme.colors.error,
  },
  // Swipe Actions
  swipeAction: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 80,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: Theme.borderRadius.lg,
  },
  swipeComplete: {
    right: 0,
    backgroundColor: Theme.colors.primary,
  },
  swipeDelete: {
    left: 0,
    backgroundColor: Theme.colors.error,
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
    fontSize: 20,
    fontWeight: '600',
    color: Theme.colors.text,
  },
  pickerCloseButton: {
    padding: Theme.spacing.sm,
  },
  pickerScroll: {
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
  },
  monthsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: Theme.spacing.xl,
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
  },
  yearsTitle: {
    fontSize: 18,
    fontWeight: '600',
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
