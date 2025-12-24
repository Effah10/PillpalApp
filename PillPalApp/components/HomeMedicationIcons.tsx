import { Theme } from '@/constants/Theme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, View } from 'react-native';

interface HomeMedicationIconProps {
  type: 'Pill' | 'Capsule' | 'Syrup' | 'Injection';
  size?: number;
}

export function HomeMedicationIcon({ type, size = 24 }: HomeMedicationIconProps) {
  const iconSize = size;
  
  switch (type) {
    case 'Pill':
      return (
        <View style={[styles.medicationIcon, { width: iconSize, height: iconSize }]}>
          <View style={[styles.roundPill, { width: iconSize * 0.8, height: iconSize * 0.5 }]}>
            <View style={[styles.pillGloss, { width: iconSize * 0.6, height: iconSize * 0.3 }]} />
          </View>
        </View>
      );
    case 'Capsule':
      return (
        <View style={[styles.medicationIcon, { width: iconSize, height: iconSize }]}>
          <View style={[styles.bicoloredCapsule, { width: iconSize * 0.8, height: iconSize * 0.5 }]}>
            <View style={[styles.capsuleTopHalf, { width: iconSize * 0.8, height: iconSize * 0.25 }]} />
            <View style={[styles.capsuleBottomHalf, { width: iconSize * 0.8, height: iconSize * 0.25 }]} />
          </View>
        </View>
      );
    case 'Syrup':
      return (
        <View style={[styles.medicationIcon, { width: iconSize, height: iconSize }]}>
          <View style={[styles.syrupBottle, { width: iconSize * 0.4, height: iconSize * 0.8 }]}>
            <View style={[styles.bottleNeck, { width: iconSize * 0.3, height: iconSize * 0.2 }]} />
            <View style={[styles.bottleBody, { width: iconSize * 0.4, height: iconSize * 0.6 }]} />
          </View>
        </View>
      );
    case 'Injection':
      return (
        <View style={[styles.medicationIcon, { width: iconSize, height: iconSize }]}>
          <Ionicons name="medical" size={iconSize} color={Theme.colors.primary} />
        </View>
      );
    default:
      return (
        <View style={[styles.medicationIcon, { width: iconSize, height: iconSize }]}>
          <Ionicons name="medical" size={iconSize} color={Theme.colors.primary} />
        </View>
      );
  }
}

const styles = StyleSheet.create({
  medicationIcon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Pill styles
  roundPill: {
    backgroundColor: Theme.colors.primary,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  pillGloss: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 10,
    position: 'absolute',
  },
  // Capsule styles
  bicoloredCapsule: {
    position: 'relative',
  },
  capsuleTopHalf: {
    backgroundColor: Theme.colors.primary,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    position: 'absolute',
    top: 0,
  },
  capsuleBottomHalf: {
    backgroundColor: Theme.colors.secondary,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    position: 'absolute',
    bottom: 0,
  },
  // Syrup bottle styles
  syrupBottle: {
    position: 'relative',
  },
  bottleNeck: {
    backgroundColor: Theme.colors.primary,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    position: 'absolute',
    top: 0,
    left: '50%',
    marginLeft: -6,
  },
  bottleBody: {
    backgroundColor: Theme.colors.primary,
    borderRadius: 4,
    position: 'absolute',
    bottom: 0,
  },
});
