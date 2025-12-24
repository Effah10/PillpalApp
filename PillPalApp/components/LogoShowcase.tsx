import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { LogoColors, LogoVariants, PillPalLogo } from './PillPalLogo';

export function LogoShowcase() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>PillPal Logo Showcase</Text>
      
      {/* Size variants */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Size Variants</Text>
        <View style={styles.row}>
          <View style={styles.logoContainer}>
            <PillPalLogo {...LogoVariants.small} />
            <Text style={styles.label}>Small (32px)</Text>
          </View>
          <View style={styles.logoContainer}>
            <PillPalLogo {...LogoVariants.medium} />
            <Text style={styles.label}>Medium (64px)</Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.logoContainer}>
            <PillPalLogo {...LogoVariants.large} />
            <Text style={styles.label}>Large (100px)</Text>
          </View>
          <View style={styles.logoContainer}>
            <PillPalLogo {...LogoVariants.xlarge} />
            <Text style={styles.label}>X-Large (150px)</Text>
          </View>
        </View>
      </View>

      {/* Color variants */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Color Variants</Text>
        <View style={styles.colorGrid}>
          {Object.entries(LogoColors).map(([name, color]) => (
            <View key={name} style={styles.colorItem}>
              <PillPalLogo size={60} color={color} />
              <Text style={styles.label}>{name}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Usage examples */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Usage Examples</Text>
        <View style={styles.exampleContainer}>
          <Text style={styles.exampleText}>
            {/* App header example */}
            <PillPalLogo size={40} color={LogoColors.primary} />
            <Text style={styles.appTitle}>PillPal</Text>
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#555',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  logoContainer: {
    alignItems: 'center',
    padding: 10,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  colorItem: {
    alignItems: 'center',
    margin: 10,
    padding: 10,
    backgroundColor: 'white',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
    color: '#666',
  },
  exampleContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  exampleText: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginLeft: 15,
    color: LogoColors.primary,
  },
});
