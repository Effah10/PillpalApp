import { Theme } from '@/constants/Theme';
import { useData } from '@/context/DataContext';
import { useFontSize } from '@/context/FontSizeContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface OnboardingScreen4Props {
  onFinish: (userName: string) => void;
}

export default function OnboardingScreen4({ onFinish }: OnboardingScreen4Props) {
  const { getFontSize } = useFontSize();
  const { updateUsername } = useData();
  const [userName, setUserName] = useState('');

  const handleFinish = () => {
    if (!userName.trim()) {
      Alert.alert('Please enter your username', 'We need your username to personalize your experience.');
      return;
    }

    // Update the username in DataContext (this will also save to AsyncStorage)
    updateUsername(userName.trim());
    onFinish(userName.trim());
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Icon */}
        <View style={styles.iconContainer}>
          <Ionicons name="person-add" size={120} color={Theme.colors.primary} />
        </View>

        {/* Title */}
        <Text style={[styles.title, { fontSize: getFontSize(32) }]}>
          Let's Personalize
        </Text>

        {/* Description */}
        <Text style={[styles.description, { fontSize: getFontSize(18) }]}>
          What should we call you?
        </Text>

        {/* Username Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={[styles.textInput, { fontSize: getFontSize(20) }]}
            value={userName}
            onChangeText={setUserName}
            placeholder="Enter your username"
            placeholderTextColor={Theme.colors.textSecondary}
            autoCapitalize="words"
            autoFocus
            maxLength={50}
          />
        </View>

        {/* Finish Button */}
        <TouchableOpacity style={styles.finishButton} onPress={handleFinish}>
          <Text style={[styles.finishButtonText, { fontSize: getFontSize(18) }]}>
            Finish & Go to Home
          </Text>
          <Ionicons name="arrow-forward" size={24} color={Theme.colors.white} />
        </TouchableOpacity>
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
    marginBottom: Theme.spacing.xl,
    maxWidth: 300,
  },
  inputContainer: {
    width: '100%',
    marginBottom: Theme.spacing.xl,
  },
  textInput: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
    color: Theme.colors.text,
    textAlign: 'center',
    borderWidth: 2,
    borderColor: Theme.colors.borderLight,
    ...Theme.shadows.small,
  },
  finishButton: {
    backgroundColor: Theme.colors.primary,
    borderRadius: Theme.borderRadius.lg,
    paddingHorizontal: Theme.spacing.xl,
    paddingVertical: Theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    ...Theme.shadows.medium,
  },
  finishButtonText: {
    color: Theme.colors.white,
    fontWeight: 'bold',
    marginRight: Theme.spacing.sm,
  },
});
