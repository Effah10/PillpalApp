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

interface AboutUsModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function AboutUsModal({ visible, onClose }: AboutUsModalProps) {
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
          <Text style={[styles.headerTitle, { fontSize: getFontSize(20) }]}>{t('aboutPillPal')}</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color={Theme.colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          {/* App Logo/Icon */}
          <View style={styles.logoContainer}>
            <View style={styles.logoIcon}>
              <Ionicons name="medical" size={48} color={Theme.colors.primary} />
            </View>
            <Text style={[styles.appName, { fontSize: getFontSize(28) }]}>PillPal</Text>
          </View>

          {/* Description */}
          <View style={styles.descriptionCard}>
            <Text style={[styles.descriptionText, { fontSize: getFontSize(16) }]}>
              {t('pillPalDescription')}
            </Text>
          </View>

          {/* Version */}
          <View style={styles.versionCard}>
            <Text style={[styles.versionLabel, { fontSize: getFontSize(14) }]}>{t('version')}</Text>
            <Text style={[styles.versionNumber, { fontSize: getFontSize(18) }]}>1.0.0</Text>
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
    paddingTop: Theme.spacing.xl,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: Theme.spacing.xl,
  },
  logoIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Theme.colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
    ...Theme.shadows.medium,
  },
  appName: {
    fontWeight: '700',
    color: Theme.colors.primary,
    textAlign: 'center',
  },
  descriptionCard: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    marginBottom: Theme.spacing.lg,
    ...Theme.shadows.small,
  },
  descriptionText: {
    color: Theme.colors.text,
    lineHeight: 24,
    textAlign: 'center',
  },
  versionCard: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    marginBottom: Theme.spacing.xl,
    alignItems: 'center',
    ...Theme.shadows.small,
  },
  versionLabel: {
    color: Theme.colors.textSecondary,
    marginBottom: Theme.spacing.sm,
  },
  versionNumber: {
    fontWeight: '600',
    color: Theme.colors.primary,
  },
  closeButtonBottom: {
    backgroundColor: Theme.colors.primary,
    borderRadius: Theme.borderRadius.lg,
    paddingVertical: Theme.spacing.lg,
    ...Theme.shadows.medium,
  },
  closeButtonText: {
    fontWeight: '600',
    color: Theme.colors.white,
    textAlign: 'center',
  },
});
