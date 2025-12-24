import { Theme } from '@/constants/Theme';
import { useFontSize } from '@/context/FontSizeContext';
import { useLanguage } from '@/context/LanguageContext';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

interface PrivacySupportModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function PrivacySupportModal({ visible, onClose }: PrivacySupportModalProps) {
  const { getFontSize } = useFontSize();
  const { t } = useLanguage();

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { fontSize: getFontSize(20) }]}>{t('privacySupport')}</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color={Theme.colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          {/* Privacy Section */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <Ionicons name="shield-checkmark" size={24} color={Theme.colors.primary} />
              <Text style={[styles.sectionTitle, { fontSize: getFontSize(18) }]}>{t('privacyPolicy')}</Text>
            </View>
            <Text style={[styles.sectionText, { fontSize: getFontSize(16) }]}>
              {t('privacyDescription')}
            </Text>
          </View>

          {/* Support Section */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <Ionicons name="help-circle" size={24} color={Theme.colors.primary} />
              <Text style={[styles.sectionTitle, { fontSize: getFontSize(18) }]}>Support</Text>
            </View>
            <Text style={[styles.sectionText, { fontSize: getFontSize(16) }]}>
              For support, please contact our team (Information Systems and Technology Group 2).
            </Text>
          </View>

          {/* Close Button */}
          <TouchableOpacity style={styles.closeButtonBottom} onPress={onClose}>
            <Text style={[styles.closeButtonText, { fontSize: getFontSize(18) }]}>{t('close')}</Text>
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
  sectionCard: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    marginBottom: Theme.spacing.lg,
    ...Theme.shadows.small,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
  },
  sectionTitle: {
    fontWeight: '600',
    color: Theme.colors.primary,
    marginLeft: Theme.spacing.sm,
  },
  sectionText: {
    color: Theme.colors.text,
    lineHeight: 24,
  },
  closeButtonBottom: {
    backgroundColor: Theme.colors.primary,
    borderRadius: Theme.borderRadius.lg,
    paddingVertical: Theme.spacing.lg,
    marginTop: Theme.spacing.lg,
    ...Theme.shadows.medium,
  },
  closeButtonText: {
    fontWeight: '600',
    color: Theme.colors.white,
    textAlign: 'center',
  },
});
