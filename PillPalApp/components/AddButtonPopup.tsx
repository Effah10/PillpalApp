import { Theme } from '@/constants/Theme';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Animated,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from 'react-native';

interface AddButtonPopupProps {
  visible: boolean;
  onClose: () => void;
}

export function AddButtonPopup({ visible, onClose }: AddButtonPopupProps) {
  const router = useRouter();
  const [scaleAnim] = useState(new Animated.Value(0));

  React.useEffect(() => {
    if (visible) {
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }).start();
    } else {
      Animated.timing(scaleAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, scaleAnim]);

  const handleOptionPress = (screen: string) => {
    onClose();
    router.push(screen as any);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <Animated.View
              style={[
                styles.popupContainer,
                {
                  transform: [{ scale: scaleAnim }],
                },
              ]}
            >
              <View style={styles.popupContent}>
                <Text style={styles.popupTitle}>Add New</Text>
                
                <TouchableOpacity
                  style={styles.optionButton}
                  onPress={() => handleOptionPress('/add-medication')}
                >
                  <View style={styles.optionIconContainer}>
                    <Ionicons name="medical" size={24} color={Theme.colors.primary} />
                  </View>
                  <View style={styles.optionTextContainer}>
                    <Text style={styles.optionTitle}>Add Medication</Text>
                    <Text style={styles.optionSubtitle}>Track your medications</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color={Theme.colors.textSecondary} />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.optionButton}
                  onPress={() => handleOptionPress('/add-appointment')}
                >
                  <View style={styles.optionIconContainer}>
                    <Ionicons name="calendar" size={24} color={Theme.colors.primary} />
                  </View>
                  <View style={styles.optionTextContainer}>
                    <Text style={styles.optionTitle}>Add Appointment</Text>
                    <Text style={styles.optionSubtitle}>Schedule your appointments</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color={Theme.colors.textSecondary} />
                </TouchableOpacity>
              </View>
            </Animated.View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  popupContainer: {
    backgroundColor: Theme.colors.white,
    borderRadius: Theme.borderRadius.xl,
    marginHorizontal: Theme.spacing.lg,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 20,
  },
  popupContent: {
    padding: Theme.spacing.lg,
    minWidth: 280,
  },
  popupTitle: {
    fontSize: Theme.typography.h3.fontSize,
    fontWeight: Theme.typography.h3.fontWeight,
    color: Theme.colors.text,
    textAlign: 'center',
    marginBottom: Theme.spacing.lg,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Theme.spacing.md,
    paddingHorizontal: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.lg,
    marginBottom: Theme.spacing.sm,
  },
  optionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Theme.colors.backgroundWarm,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: Theme.typography.bodyLarge.fontSize,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: 2,
  },
  optionSubtitle: {
    fontSize: Theme.typography.caption.fontSize,
    color: Theme.colors.textSecondary,
  },
});
