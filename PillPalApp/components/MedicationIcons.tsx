import React from 'react';
import { StyleSheet, View } from 'react-native';

interface MedicationIconProps {
  size?: number;
  color?: string;
}

export function PillIcon({ size = 24, color = '#4A4A4A' }: MedicationIconProps) {
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <View style={[styles.solidCircle, { backgroundColor: '#FF6B6B' }]}>
        <View style={styles.pillShape} />
      </View>
    </View>
  );
}

export function CapsuleIcon({ size = 24, color = '#4A4A4A' }: MedicationIconProps) {
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <View style={[styles.solidCircle, { backgroundColor: '#4ECDC4' }]}>
        <View style={styles.capsuleShape} />
      </View>
    </View>
  );
}

export function SyrupIcon({ size = 24, color = '#4A4A4A' }: MedicationIconProps) {
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <View style={[styles.solidCircle, { backgroundColor: '#45B7D1' }]}>
        <View style={styles.dropletShape} />
      </View>
    </View>
  );
}

export function InjectionIcon({ size = 24, color = '#4A4A4A' }: MedicationIconProps) {
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <View style={[styles.solidCircle, { backgroundColor: '#96CEB4' }]}>
        <View style={styles.asteriskShape} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Solid circle base for all icons
  solidCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Pill shape - simple oval
  pillShape: {
    width: 14,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'white',
  },
  // Capsule shape - oval with line
  capsuleShape: {
    width: 14,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'white',
    position: 'relative',
  },
  // Droplet shape for syrup
  dropletShape: {
    width: 10,
    height: 12,
    backgroundColor: 'white',
    borderRadius: 5,
  },
  // Asterisk/star shape for injection
  asteriskShape: {
    width: 10,
    height: 10,
    backgroundColor: 'white',
    borderRadius: 2,
  },
});
