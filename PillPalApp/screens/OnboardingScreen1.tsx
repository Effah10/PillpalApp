import { Theme } from '@/constants/Theme';
import { useFontSize } from '@/context/FontSizeContext';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface OnboardingScreen1Props {
  onNext: () => void;
}

export default function OnboardingScreen1({ onNext }: OnboardingScreen1Props) {
  const { getFontSize } = useFontSize();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Icon */}
        <View style={styles.iconContainer}>
          <Ionicons name="medical" size={120} color={Theme.colors.primary} />
        </View>

        {/* Title */}
        <Text style={[styles.title, { fontSize: getFontSize(32) }]}>
          Welcome to PillPal
        </Text>

        {/* Description */}
        <Text style={[styles.description, { fontSize: getFontSize(18) }]}>
          Your simple companion to keep track of medications and doctor's appointments.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.xl,
  },
  iconContainer: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: Theme.colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.spacing.xl,
    ...Theme.shadows.medium,
  },
  title: {
    fontWeight: 'bold',
    color: Theme.colors.text,
    textAlign: 'center',
    marginBottom: Theme.spacing.lg,
  },
  description: {
    color: Theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 28,
    maxWidth: 300,
  },
});
