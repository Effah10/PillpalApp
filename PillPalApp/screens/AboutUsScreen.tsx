import { Theme } from '@/constants/Theme';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AboutUsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>About Us</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <View style={styles.logoContainer}>
            <View style={styles.logoIcon}>
              <Ionicons name="medical" size={48} color={Theme.colors.primary} />
            </View>
            <Text style={styles.appName}>PillPal</Text>
            <Text style={styles.version}>Version 1.0.0</Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.descriptionCard}>
            <Text style={styles.descriptionTitle}>About PillPal</Text>
            <Text style={styles.descriptionText}>
              PillPal is your personal medication and appointment reminder. Designed for simplicity, 
              accessibility, and offline use. Our goal is to help adults and elderly users manage 
              their health with ease.
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.featuresCard}>
            <Text style={styles.featuresTitle}>Key Features</Text>
            
            <View style={styles.featureItem}>
              <View style={styles.featureIconContainer}>
                <Ionicons name="medical-outline" size={20} color={Theme.colors.primary} />
              </View>
              <View style={styles.featureTextContainer}>
                <Text style={styles.featureTitle}>Medication Management</Text>
                <Text style={styles.featureDescription}>
                  Track your medications with easy-to-use reminders and schedules.
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.featureItem}>
              <View style={styles.featureIconContainer}>
                <Ionicons name="calendar-outline" size={20} color={Theme.colors.primary} />
              </View>
              <View style={styles.featureTextContainer}>
                <Text style={styles.featureTitle}>Appointment Tracking</Text>
                <Text style={styles.featureDescription}>
                  Never miss important medical appointments with timely reminders.
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.featureItem}>
              <View style={styles.featureIconContainer}>
                <Ionicons name="shield-checkmark-outline" size={20} color={Theme.colors.primary} />
              </View>
              <View style={styles.featureTextContainer}>
                <Text style={styles.featureTitle}>Privacy First</Text>
                <Text style={styles.featureDescription}>
                  All data is stored locally on your device. No cloud storage or data sharing.
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.featureItem}>
              <View style={styles.featureIconContainer}>
                <Ionicons name="accessibility-outline" size={20} color={Theme.colors.primary} />
              </View>
              <View style={styles.featureTextContainer}>
                <Text style={styles.featureTitle}>Accessibility</Text>
                <Text style={styles.featureDescription}>
                  Large fonts, high contrast, and simple navigation for all users.
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.contactCard}>
            <Text style={styles.contactTitle}>Contact & Support</Text>
            <Text style={styles.contactText}>
              For support, feedback, or questions about PillPal, please contact us through 
              the app store or visit our help documentation in future updates.
            </Text>
          </View>
        </View>
      </ScrollView>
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
  section: {
    marginTop: Theme.spacing.lg,
  },
  logoContainer: {
    alignItems: 'center',
    paddingVertical: Theme.spacing.xl,
  },
  logoIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Theme.colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
    borderWidth: 2,
    borderColor: Theme.colors.primary,
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.xs,
  },
  version: {
    fontSize: 16,
    color: Theme.colors.textSecondary,
  },
  descriptionCard: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    ...Theme.shadows.small,
  },
  descriptionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.md,
  },
  descriptionText: {
    fontSize: 16,
    color: Theme.colors.textSecondary,
    lineHeight: 24,
  },
  featuresCard: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    ...Theme.shadows.small,
  },
  featuresTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.md,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: Theme.spacing.md,
  },
  featureIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
    marginTop: 2,
  },
  featureTextContainer: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    lineHeight: 20,
  },
  divider: {
    height: 1,
    backgroundColor: Theme.colors.borderLight,
    marginLeft: 52,
  },
  contactCard: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    ...Theme.shadows.small,
    marginBottom: Theme.spacing.xl,
  },
  contactTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.md,
  },
  contactText: {
    fontSize: 16,
    color: Theme.colors.textSecondary,
    lineHeight: 24,
  },
});
