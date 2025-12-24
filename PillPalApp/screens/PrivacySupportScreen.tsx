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

export default function PrivacySupportScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy & Support</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <View style={styles.privacyCard}>
            <View style={styles.cardHeader}>
              <View style={styles.cardIconContainer}>
                <Ionicons name="shield-checkmark-outline" size={24} color={Theme.colors.primary} />
              </View>
              <Text style={styles.cardTitle}>Privacy Policy</Text>
            </View>
            <Text style={styles.cardText}>
              PillPal stores all data locally on your device. No information is uploaded or shared online. 
              We believe in complete privacy and data ownership. Your medication schedules, appointments, 
              and personal information remain secure on your device.
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.dataCard}>
            <View style={styles.cardHeader}>
              <View style={styles.cardIconContainer}>
                <Ionicons name="lock-closed-outline" size={24} color={Theme.colors.primary} />
              </View>
              <Text style={styles.cardTitle}>Data Storage</Text>
            </View>
            <Text style={styles.cardText}>
              All your data is stored locally using secure device storage. This includes:
            </Text>
            <View style={styles.dataList}>
              <View style={styles.dataItem}>
                <Ionicons name="checkmark-circle" size={16} color={Theme.colors.primary} />
                <Text style={styles.dataItemText}>Medication schedules and reminders</Text>
              </View>
              <View style={styles.dataItem}>
                <Ionicons name="checkmark-circle" size={16} color={Theme.colors.primary} />
                <Text style={styles.dataItemText}>Appointment information</Text>
              </View>
              <View style={styles.dataItem}>
                <Ionicons name="checkmark-circle" size={16} color={Theme.colors.primary} />
                <Text style={styles.dataItemText}>Personal preferences and settings</Text>
              </View>
              <View style={styles.dataItem}>
                <Ionicons name="checkmark-circle" size={16} color={Theme.colors.primary} />
                <Text style={styles.dataItemText}>Activity history and logs</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.securityCard}>
            <View style={styles.cardHeader}>
              <View style={styles.cardIconContainer}>
                <Ionicons name="eye-off-outline" size={24} color={Theme.colors.primary} />
              </View>
              <Text style={styles.cardTitle}>No Data Collection</Text>
            </View>
            <Text style={styles.cardText}>
              We do not collect, track, or share any personal information. PillPal operates completely 
              offline and does not require internet connectivity. Your privacy is our top priority, 
              and we have designed the app to respect your data sovereignty.
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.supportCard}>
            <View style={styles.cardHeader}>
              <View style={styles.cardIconContainer}>
                <Ionicons name="help-circle-outline" size={24} color={Theme.colors.primary} />
              </View>
              <Text style={styles.cardTitle}>Support</Text>
            </View>
            <Text style={styles.cardText}>
              For assistance, please contact our team or visit the Help section in future updates. 
              We are committed to providing excellent support for all users.
            </Text>
            <View style={styles.supportOptions}>
              <View style={styles.supportItem}>
                <Ionicons name="mail-outline" size={20} color={Theme.colors.primary} />
                <Text style={styles.supportItemText}>Contact us through the app store</Text>
              </View>
              <View style={styles.supportItem}>
                <Ionicons name="book-outline" size={20} color={Theme.colors.primary} />
                <Text style={styles.supportItemText}>Check our help documentation</Text>
              </View>
              <View style={styles.supportItem}>
                <Ionicons name="chatbubble-outline" size={20} color={Theme.colors.primary} />
                <Text style={styles.supportItemText}>Get help in future updates</Text>
              </View>
            </View>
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
  privacyCard: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    ...Theme.shadows.small,
  },
  dataCard: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    ...Theme.shadows.small,
  },
  securityCard: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    ...Theme.shadows.small,
  },
  supportCard: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    ...Theme.shadows.small,
    marginBottom: Theme.spacing.xl,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
  },
  cardIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Theme.colors.text,
  },
  cardText: {
    fontSize: 16,
    color: Theme.colors.textSecondary,
    lineHeight: 24,
  },
  dataList: {
    marginTop: Theme.spacing.md,
  },
  dataItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.sm,
  },
  dataItemText: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    marginLeft: Theme.spacing.sm,
    flex: 1,
  },
  supportOptions: {
    marginTop: Theme.spacing.md,
  },
  supportItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.sm,
  },
  supportItemText: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    marginLeft: Theme.spacing.sm,
    flex: 1,
  },
});
