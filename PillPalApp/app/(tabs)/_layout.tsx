import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React, { useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { AddButtonPopup } from '@/components/AddButtonPopup';
import BiometricAuthWrapper from '@/components/BiometricAuthWrapper';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const [showAddPopup, setShowAddPopup] = useState(false);

  return (
    <BiometricAuthWrapper>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
          headerShown: false,
          tabBarStyle: [
            styles.tabBar,
            Platform.select({
              ios: {
                position: 'absolute',
              },
              default: {},
            }),
          ],
          tabBarItemStyle: styles.tabBarItem,
          tabBarLabelStyle: styles.tabBarLabel,
          // Enable swipe navigation
          swipeEnabled: true,
          animationEnabled: true,
        }}>
        <Tabs.Screen
          name="home"
          options={{
            title: '',
            tabBarIcon: ({ color, size, focused }) => (
              <View style={styles.iconContainer}>
                <Ionicons 
                  name="home" 
                  size={32} 
                  color={focused ? Colors[colorScheme ?? 'light'].tint : color} 
                />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="calendar"
          options={{
            title: '',
            tabBarIcon: ({ color, size, focused }) => (
              <View style={styles.iconContainer}>
                <Ionicons 
                  name="calendar" 
                  size={32} 
                  color={focused ? Colors[colorScheme ?? 'light'].tint : color} 
                />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="add"
          options={{
            title: '',
            tabBarIcon: ({ color, size }) => (
              <View style={styles.addButtonContainer}>
                <View style={styles.addButton}>
                  <Ionicons name="add" size={32} color="#FFFFFF" />
                </View>
              </View>
            ),
          }}
          listeners={{
            tabPress: (e) => {
              e.preventDefault();
              setShowAddPopup(true);
            },
          }}
        />
        <Tabs.Screen
          name="appointments"
          options={{
            title: '',
            tabBarIcon: ({ color, size, focused }) => (
              <View style={styles.iconContainer}>
                <Ionicons 
                  name="time" 
                  size={32} 
                  color={focused ? Colors[colorScheme ?? 'light'].tint : color} 
                />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: '',
            tabBarIcon: ({ color, size, focused }) => (
              <View style={styles.iconContainer}>
                <Ionicons 
                  name="cog" 
                  size={32} 
                  color={focused ? Colors[colorScheme ?? 'light'].tint : color} 
                />
              </View>
            ),
          }}
        />
      </Tabs>
      
      <AddButtonPopup
        visible={showAddPopup}
        onClose={() => setShowAddPopup(false)}
      />
    </BiometricAuthWrapper>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    height: 80,
    paddingBottom: 20,
    paddingTop: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  tabBarItem: {
    paddingVertical: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabBarLabel: {
    fontSize: 0, // Hide labels completely
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
    height: 40,
    width: 40,
  },
  addButtonContainer: {
    position: 'absolute',
    bottom: 15,
    alignSelf: 'center',
  },
  addButton: {
    width: 60,
    height: 60,
    backgroundColor: '#2E7D32',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#2E7D32',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 12,
    // Modern rounded design with subtle elevation
    borderRadius: 30,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
});
