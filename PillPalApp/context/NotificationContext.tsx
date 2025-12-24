import { notificationsService } from '@/services/NotificationsService';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { useData } from './DataContext';

interface NotificationContextType {
  isInitialized: boolean;
  requestPermissions: () => Promise<boolean>;
  getPermissionStatus: () => Promise<{ granted: boolean; canAskAgain: boolean; status: string }>;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [isInitialized, setIsInitialized] = useState(false);
  const { updateNotificationPermissions } = useData();

  useEffect(() => {
    initializeNotifications();
  }, []);

  const initializeNotifications = async () => {
    try {
      // Check if notifications are supported
      if (!notificationsService.isSupported()) {
        console.log('Notifications not supported on this device');
        updateNotificationPermissions(false, false, 'unsupported');
        setIsInitialized(true);
        return;
      }

      // Get current permission status without requesting
      const currentStatus = await notificationsService.getPermissionStatus();
      updateNotificationPermissions(
        currentStatus.granted,
        currentStatus.canAskAgain,
        currentStatus.status
      );

      // If permissions are already granted, we're good to go
      if (currentStatus.granted) {
        console.log('Notification permissions already granted');
        setIsInitialized(true);
        return;
      }

      // If permissions are denied and we can't ask again, don't request
      if (!currentStatus.canAskAgain) {
        console.log('Notification permissions denied and cannot ask again');
        setIsInitialized(true);
        return;
      }

      // Request permissions (this will show the system permission dialog)
      const permissionResult = await notificationsService.requestPermissions();
      updateNotificationPermissions(
        permissionResult.granted,
        permissionResult.canAskAgain,
        permissionResult.status
      );

      if (permissionResult.granted) {
        console.log('Notification permissions granted successfully');
      } else {
        console.log('Notification permissions denied by user');
      }

      setIsInitialized(true);
    } catch (error) {
      console.error('Failed to initialize notifications:', error);
      updateNotificationPermissions(false, false, 'error');
      setIsInitialized(true);
    }
  };

  const requestPermissions = async (): Promise<boolean> => {
    try {
      if (!notificationsService.isSupported()) {
        return false;
      }

      const result = await notificationsService.requestPermissions();
      updateNotificationPermissions(
        result.granted,
        result.canAskAgain,
        result.status
      );
      return result.granted;
    } catch (error) {
      console.error('Failed to request notification permissions:', error);
      return false;
    }
  };

  const getPermissionStatus = async () => {
    try {
      if (!notificationsService.isSupported()) {
        return { granted: false, canAskAgain: false, status: 'unsupported' };
      }

      return await notificationsService.getPermissionStatus();
    } catch (error) {
      console.error('Failed to get notification permission status:', error);
      return { granted: false, canAskAgain: false, status: 'error' };
    }
  };

  const value: NotificationContextType = {
    isInitialized,
    requestPermissions,
    getPermissionStatus,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}
