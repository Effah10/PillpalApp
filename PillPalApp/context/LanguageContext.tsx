import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export interface LanguageOption {
  id: string;
  name: string;
  nativeName: string;
  flag: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { id: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { id: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
  { id: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  { id: 'tw', name: 'Twi', nativeName: 'Twi', flag: '🇬🇭' },
  { id: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' },
  { id: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
  { id: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇵🇹' },
  { id: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
];

// Translation files
const translations = {
  en: {
    // Common
    ok: 'OK',
    cancel: 'Cancel',
    save: 'Save',
    edit: 'Edit',
    delete: 'Delete',
    back: 'Back',
    close: 'Close',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    
    // Tutorial
    showTutorial: 'Show Tutorial',
    learnHowToUseApp: 'Learn how to use the app',
    next: 'Next',
    skip: 'Skip',
    finish: 'Finish',
    tutorialComplete: 'Tutorial Complete!',
    tutorialCompleteMessage: 'You\'re all set! You can always access this tutorial again from Settings.',
    
    // Navigation
    home: 'Home',
    calendar: 'Calendar',
    appointments: 'Appointments',
    settings: 'Settings',
    activity: 'Activity',
    
    // Home Screen
    hello: 'Hello',
    today: 'Today',
    toTake: 'Today\'s Medications',
    upcomingAppointments: 'Upcoming Appointments',
    todaysAppointments: 'Today\'s Appointments',
    timeToRestock: 'Time to Restock',
    all: 'All',
    medicines: 'Medicines',
    appointments: 'Appointments',
    
    // Settings
    setting: 'Setting',
    profile: 'Profile',
    remindersAlarm: 'Reminders & Alarm',
    general: 'General',
    security: 'Security',
    aboutUs: 'About Us',
    editProfile: 'Edit Profile',
    manageAccountDetails: 'Manage your Account Details',
    notificationSettings: 'Notification Settings',
    enableDisableNotifications: 'Enable or disable various app notifications.',
    reminderPreferences: 'Reminder Preferences',
    chooseAlertSound: 'Choose the alert sound for medication reminders.',
    appearance: 'Appearance',
    selectPreferredTheme: 'Select the preferred zoom for the app.',
    fontSize: 'Font Size',
    selectFontSize: 'Select your preferred font size for better readability.',
    language: 'Language',
    selectLanguage: 'Select your preferred app language.',
    appLock: 'App Lock (Face ID / Fingerprint)',
    manageSecurity: 'Manage app passwords and security.',
    learnMore: 'Learn more about the app and its version details.',
    privacySupport: 'Privacy & Support',
    dataStoredLocally: 'Your data is stored locally on your device.',
    
    // Font Size
    small: 'Small',
    medium: 'Medium',
    large: 'Large',
    smallDescription: 'Compact text for more content',
    mediumDescription: 'Standard text size (default)',
    largeDescription: 'Larger text for better readability',
    preview: 'Preview',
    previewText: 'This is how your text will look with the selected font size.',
    saveFontSize: 'Save Font Size',
    
    // Language
    saveLanguage: 'Save Language',
    
    // Profile
    profilePhoto: 'Profile Photo',
    name: 'Name',
    enterYourName: 'Enter your name',
    tapToChangePhoto: 'Tap to change photo',
    saveChanges: 'Save Changes',
    pleaseEnterName: 'Please enter your name',
    profileUpdated: 'Profile updated successfully!',
    failedToSave: 'Failed to save profile. Please try again.',
    
    // Security
    appProtection: 'App Protection',
    protectWithBiometric: 'Protect your app with biometric authentication',
    biometricNotAvailable: 'Biometric authentication not available on this device',
    
    // About Us
    version: 'Version',
    aboutPillPal: 'About PillPal',
    pillPalDescription: 'PillPal is your personal medication and appointment reminder. Designed for simplicity, accessibility, and offline use. Our goal is to help adults and elderly users manage their health with ease.',
    
    // Privacy & Support
    privacyPolicy: 'Privacy Policy',
    privacyDescription: 'PillPal stores all data locally on your device. No information is uploaded or shared online. We believe in complete privacy and data ownership. Your medication schedules, appointments, and personal information remain secure on your device.',
    
    // Calendar Screen
    medicationAppointmentSchedule: 'Medication & Appointment Schedule',
    selectMonthYear: 'Select Month & Year',
    completed: 'Completed',
    missed: 'Missed',
    upcoming: 'Upcoming',
    noEventsScheduled: 'No events scheduled for this date',
    deleteMedication: 'Delete Medication',
    deleteAppointment: 'Delete Appointment',
    areYouSureDeleteMedication: 'Are you sure you want to delete',
    areYouSureDeleteAppointment: 'Are you sure you want to delete',
    thisActionCannotBeUndone: 'This action cannot be undone.',
    
    // Month Names
    january: 'January',
    february: 'February',
    march: 'March',
    april: 'April',
    may: 'May',
    june: 'June',
    july: 'July',
    august: 'August',
    september: 'September',
    october: 'October',
    november: 'November',
    december: 'December',
    
    // Week Days
    sunday: 'S',
    monday: 'M',
    tuesday: 'T',
    wednesday: 'W',
    thursday: 'T',
    friday: 'F',
    saturday: 'S',
    
    // Appointments Screen
    noAppointments: 'No Appointments',
    tapToAddFirstAppointment: 'Tap the + button to add your first appointment',
    today: 'Today',
    tomorrow: 'Tomorrow',
    thisWeek: 'This Week',
    later: 'Later',
    sortFilter: 'Sort & Filter',
    sortOrder: 'Sort Order',
    newestOldest: 'Newest → Oldest',
    oldestNewest: 'Oldest → Newest',
    filterByStatus: 'Filter by Status',
    allAppointments: 'All Appointments',
    upcomingOnly: 'Upcoming Only',
    completedOnly: 'Completed Only',
    missedOnly: 'Missed Only',
    
    // Activity Screen
    noRecentActivity: 'No Recent Activity',
    activityDescription: 'Your medication reminders and appointment notifications will appear here.',
    sortFilter: 'Sort & Filter',
    filterByType: 'Filter by Type',
    allActivities: 'All Activities',
    medicationsOnly: 'Medications Only',
    appointmentsOnly: 'Appointments Only',
    justNow: 'Just now',
    hoursAgo: 'h ago',
    daysAgo: 'd ago',
    yesterday: 'Yesterday',
    earlierThisWeek: 'Earlier this week',
    medication: 'Medication',
    appointment: 'Appointment',
    notification: 'Notification',
    
    // Settings Screen
    manageAccountProfile: 'Manage your Account Profile',
    testNotification: 'Test Notification',
    previewNotification: 'Preview notification in 3 seconds',
    notSupported: 'Not Supported',
    notificationsNotSupported: 'Notifications are not supported on this device.',
    permissionsRequired: 'Permissions Required',
    pleaseEnableNotificationPermissions: 'Please enable notification permissions first.',
    enable: 'Enable',
    testNotificationScheduled: 'Test Notification Scheduled',
    testNotificationDescription: 'A test notification will appear in 3 seconds. Check your device notifications.',
    failedToScheduleTestNotification: 'Failed to schedule test notification. Please try again.',
    error: 'Error',
    failedToSelectPhoto: 'Failed to select photo. Please try again.',
    
    // Reset Data
    resetData: 'Reset Data',
    resetDataDescription: 'Clear all app data and start fresh',
    areYouSureResetData: 'Are you sure you want to reset all data?',
    thisWillDeleteAllData: 'This will delete all medications, appointments, and settings. This action cannot be undone.',
    reset: 'Reset',
    dataResetSuccessfully: 'Data reset successfully!',
    failedToResetData: 'Failed to reset data. Please try again.',
    
    // Biometric
    enableBiometric: 'Enable Biometric',
    biometricDescription: 'Use your fingerprint or face to unlock the app',
    biometricEnabled: 'Biometric lock enabled',
    biometricDisabled: 'Biometric lock disabled',
    
    // Time formats
    am: 'AM',
    pm: 'PM',
  },
  fr: {
    // Common
    ok: 'OK',
    cancel: 'Annuler',
    save: 'Enregistrer',
    edit: 'Modifier',
    delete: 'Supprimer',
    back: 'Retour',
    close: 'Fermer',
    loading: 'Chargement...',
    error: 'Erreur',
    success: 'Succès',
    
    // Tutorial
    showTutorial: 'Afficher le tutoriel',
    learnHowToUseApp: 'Apprenez à utiliser l\'application',
    next: 'Suivant',
    skip: 'Passer',
    finish: 'Terminer',
    tutorialComplete: 'Tutoriel terminé !',
    tutorialCompleteMessage: 'Vous êtes prêt ! Vous pouvez toujours accéder à ce tutoriel depuis les Paramètres.',
    
    // Navigation
    home: 'Accueil',
    calendar: 'Calendrier',
    appointments: 'Rendez-vous',
    settings: 'Paramètres',
    activity: 'Activité',
    
    // Home Screen
    hello: 'Bonjour',
    today: "Aujourd'hui",
    toTake: 'Médicaments d\'aujourd\'hui',
    upcomingAppointments: 'Rendez-vous à venir',
    todaysAppointments: 'Rendez-vous d\'aujourd\'hui',
    timeToRestock: 'Temps de réapprovisionner',
    all: 'Tous',
    medicines: 'Médicaments',
    appointments: 'Rendez-vous',
    
    // Settings
    setting: 'Paramètre',
    profile: 'Profil',
    remindersAlarm: 'Rappels et alarme',
    general: 'Général',
    security: 'Sécurité',
    aboutUs: 'À propos',
    editProfile: 'Modifier le profil',
    manageAccountDetails: 'Gérez les détails de votre compte',
    notificationSettings: 'Paramètres de notification',
    enableDisableNotifications: 'Activez ou désactivez les notifications de l\'application.',
    reminderPreferences: 'Préférences de rappel',
    chooseAlertSound: 'Choisissez le son d\'alerte pour les rappels de médicaments.',
    appearance: 'Apparence',
    selectPreferredTheme: 'Sélectionnez le zoom préféré pour l\'application.',
    fontSize: 'Taille de police',
    selectFontSize: 'Sélectionnez votre taille de police préférée pour une meilleure lisibilité.',
    language: 'Langue',
    selectLanguage: 'Sélectionnez votre langue d\'application préférée.',
    appLock: 'Verrouillage d\'application (Face ID / Empreinte)',
    manageSecurity: 'Gérez les mots de passe et la sécurité de l\'application.',
    learnMore: 'En savoir plus sur l\'application et ses détails de version.',
    privacySupport: 'Confidentialité et support',
    dataStoredLocally: 'Vos données sont stockées localement sur votre appareil.',
    
    // Font Size
    small: 'Petit',
    medium: 'Moyen',
    large: 'Grand',
    smallDescription: 'Texte compact pour plus de contenu',
    mediumDescription: 'Taille de texte standard (par défaut)',
    largeDescription: 'Texte plus grand pour une meilleure lisibilité',
    preview: 'Aperçu',
    previewText: 'Voici à quoi ressemblera votre texte avec la taille de police sélectionnée.',
    saveFontSize: 'Enregistrer la taille de police',
    
    // Language
    saveLanguage: 'Enregistrer la langue',
    
    // Profile
    profilePhoto: 'Photo de profil',
    name: 'Nom',
    enterYourName: 'Entrez votre nom',
    tapToChangePhoto: 'Appuyez pour changer la photo',
    saveChanges: 'Enregistrer les modifications',
    pleaseEnterName: 'Veuillez entrer votre nom',
    profileUpdated: 'Profil mis à jour avec succès !',
    failedToSave: 'Échec de l\'enregistrement du profil. Veuillez réessayer.',
    
    // Security
    appProtection: 'Protection de l\'application',
    protectWithBiometric: 'Protégez votre application avec l\'authentification biométrique',
    biometricNotAvailable: 'L\'authentification biométrique n\'est pas disponible sur cet appareil',
    
    // About Us
    version: 'Version',
    aboutPillPal: 'À propos de PillPal',
    pillPalDescription: 'PillPal est votre rappel personnel de médicaments et de rendez-vous. Conçu pour la simplicité, l\'accessibilité et l\'utilisation hors ligne. Notre objectif est d\'aider les adultes et les utilisateurs âgés à gérer leur santé avec facilité.',
    
    // Privacy & Support
    privacyPolicy: 'Politique de confidentialité',
    privacyDescription: 'PillPal stocke toutes les données localement sur votre appareil. Aucune information n\'est téléchargée ou partagée en ligne. Nous croyons en la confidentialité complète et la propriété des données. Vos horaires de médicaments, rendez-vous et informations personnelles restent sécurisés sur votre appareil.',
    
    // Calendar Screen
    medicationAppointmentSchedule: 'Horaire des médicaments et rendez-vous',
    selectMonthYear: 'Sélectionner le mois et l\'année',
    completed: 'Terminé',
    missed: 'Manqué',
    upcoming: 'À venir',
    noEventsScheduled: 'Aucun événement programmé pour cette date',
    deleteMedication: 'Supprimer le médicament',
    deleteAppointment: 'Supprimer le rendez-vous',
    areYouSureDeleteMedication: 'Êtes-vous sûr de vouloir supprimer',
    areYouSureDeleteAppointment: 'Êtes-vous sûr de vouloir supprimer',
    thisActionCannotBeUndone: 'Cette action ne peut pas être annulée.',
    
    // Month Names
    january: 'Janvier',
    february: 'Février',
    march: 'Mars',
    april: 'Avril',
    may: 'Mai',
    june: 'Juin',
    july: 'Juillet',
    august: 'Août',
    september: 'Septembre',
    october: 'Octobre',
    november: 'Novembre',
    december: 'Décembre',
    
    // Week Days
    sunday: 'D',
    monday: 'L',
    tuesday: 'M',
    wednesday: 'M',
    thursday: 'J',
    friday: 'V',
    saturday: 'S',
    
    // Appointments Screen
    noAppointments: 'Aucun rendez-vous',
    tapToAddFirstAppointment: 'Appuyez sur le bouton + pour ajouter votre premier rendez-vous',
    today: 'Aujourd\'hui',
    tomorrow: 'Demain',
    thisWeek: 'Cette semaine',
    later: 'Plus tard',
    sortFilter: 'Trier et filtrer',
    sortOrder: 'Ordre de tri',
    newestOldest: 'Plus récent → Plus ancien',
    oldestNewest: 'Plus ancien → Plus récent',
    filterByStatus: 'Filtrer par statut',
    allAppointments: 'Tous les rendez-vous',
    upcomingOnly: 'À venir seulement',
    completedOnly: 'Terminés seulement',
    missedOnly: 'Manqués seulement',
    
    // Activity Screen
    noRecentActivity: 'Aucune activité récente',
    activityDescription: 'Vos rappels de médicaments et notifications de rendez-vous apparaîtront ici.',
    sortFilter: 'Trier et filtrer',
    filterByType: 'Filtrer par type',
    allActivities: 'Toutes les activités',
    medicationsOnly: 'Médicaments seulement',
    appointmentsOnly: 'Rendez-vous seulement',
    justNow: 'À l\'instant',
    hoursAgo: 'h il y a',
    daysAgo: 'j il y a',
    yesterday: 'Hier',
    earlierThisWeek: 'Plus tôt cette semaine',
    medication: 'Médicament',
    appointment: 'Rendez-vous',
    notification: 'Notification',
    
    // Settings Screen
    manageAccountProfile: 'Gérez votre profil de compte',
    testNotification: 'Test de notification',
    previewNotification: 'Aperçu de la notification dans 3 secondes',
    notSupported: 'Non supporté',
    notificationsNotSupported: 'Les notifications ne sont pas supportées sur cet appareil.',
    permissionsRequired: 'Permissions requises',
    pleaseEnableNotificationPermissions: 'Veuillez d\'abord activer les permissions de notification.',
    enable: 'Activer',
    testNotificationScheduled: 'Test de notification programmé',
    testNotificationDescription: 'Une notification de test apparaîtra dans 3 secondes. Vérifiez les notifications de votre appareil.',
    failedToScheduleTestNotification: 'Échec de la programmation de la notification de test. Veuillez réessayer.',
    error: 'Erreur',
    failedToSelectPhoto: 'Échec de la sélection de la photo. Veuillez réessayer.',
    
    // Reset Data
    resetData: 'Réinitialiser les données',
    resetDataDescription: 'Effacer toutes les données de l\'app et recommencer',
    areYouSureResetData: 'Êtes-vous sûr de vouloir réinitialiser toutes les données ?',
    thisWillDeleteAllData: 'Cela supprimera tous les médicaments, rendez-vous et paramètres. Cette action ne peut pas être annulée.',
    reset: 'Réinitialiser',
    dataResetSuccessfully: 'Données réinitialisées avec succès !',
    failedToResetData: 'Échec de la réinitialisation des données. Veuillez réessayer.',
    
    // Biometric
    enableBiometric: 'Activer la biométrie',
    biometricDescription: 'Utilisez votre empreinte digitale ou votre visage pour déverrouiller l\'app',
    biometricEnabled: 'Verrouillage biométrique activé',
    biometricDisabled: 'Verrouillage biométrique désactivé',
    
    // Time formats
    am: 'AM',
    pm: 'PM',
  },
  es: {
    // Common
    ok: 'OK',
    cancel: 'Cancelar',
    save: 'Guardar',
    edit: 'Editar',
    delete: 'Eliminar',
    back: 'Atrás',
    close: 'Cerrar',
    loading: 'Cargando...',
    error: 'Error',
    success: 'Éxito',
    
    // Tutorial
    showTutorial: 'Mostrar Tutorial',
    learnHowToUseApp: 'Aprende a usar la aplicación',
    next: 'Siguiente',
    skip: 'Omitir',
    finish: 'Finalizar',
    tutorialComplete: '¡Tutorial Completado!',
    tutorialCompleteMessage: '¡Estás listo! Siempre puedes acceder a este tutorial desde Configuración.',
    
    // Navigation
    home: 'Inicio',
    calendar: 'Calendario',
    appointments: 'Citas',
    settings: 'Configuración',
    activity: 'Actividad',
    
    // Home Screen
    hello: 'Hola',
    today: 'Hoy',
    toTake: 'Medicamentos de hoy',
    upcomingAppointments: 'Próximas citas',
    todaysAppointments: 'Citas de hoy',
    timeToRestock: 'Hora de reabastecer',
    all: 'Todos',
    medicines: 'Medicamentos',
    appointments: 'Citas',
    
    // Settings
    setting: 'Configuración',
    profile: 'Perfil',
    remindersAlarm: 'Recordatorios y alarma',
    general: 'General',
    security: 'Seguridad',
    aboutUs: 'Acerca de',
    editProfile: 'Editar perfil',
    manageAccountDetails: 'Gestiona los detalles de tu cuenta',
    notificationSettings: 'Configuración de notificaciones',
    enableDisableNotifications: 'Habilita o deshabilita las notificaciones de la aplicación.',
    reminderPreferences: 'Preferencias de recordatorio',
    chooseAlertSound: 'Elige el sonido de alerta para los recordatorios de medicamentos.',
    appearance: 'Apariencia',
    selectPreferredTheme: 'Selecciona el zoom preferido para la aplicación.',
    fontSize: 'Tamaño de fuente',
    selectFontSize: 'Selecciona tu tamaño de fuente preferido para mejor legibilidad.',
    language: 'Idioma',
    selectLanguage: 'Selecciona tu idioma de aplicación preferido.',
    appLock: 'Bloqueo de aplicación (Face ID / Huella)',
    manageSecurity: 'Gestiona las contraseñas y seguridad de la aplicación.',
    learnMore: 'Aprende más sobre la aplicación y sus detalles de versión.',
    privacySupport: 'Privacidad y soporte',
    dataStoredLocally: 'Tus datos se almacenan localmente en tu dispositivo.',
    
    // Font Size
    small: 'Pequeño',
    medium: 'Mediano',
    large: 'Grande',
    smallDescription: 'Texto compacto para más contenido',
    mediumDescription: 'Tamaño de texto estándar (predeterminado)',
    largeDescription: 'Texto más grande para mejor legibilidad',
    preview: 'Vista previa',
    previewText: 'Así es como se verá tu texto con el tamaño de fuente seleccionado.',
    saveFontSize: 'Guardar tamaño de fuente',
    
    // Language
    saveLanguage: 'Guardar idioma',
    
    // Profile
    profilePhoto: 'Foto de perfil',
    name: 'Nombre',
    enterYourName: 'Ingresa tu nombre',
    tapToChangePhoto: 'Toca para cambiar la foto',
    saveChanges: 'Guardar cambios',
    pleaseEnterName: 'Por favor ingresa tu nombre',
    profileUpdated: '¡Perfil actualizado exitosamente!',
    failedToSave: 'Error al guardar el perfil. Por favor intenta de nuevo.',
    
    // Security
    appProtection: 'Protección de aplicación',
    protectWithBiometric: 'Protege tu aplicación con autenticación biométrica',
    biometricNotAvailable: 'La autenticación biométrica no está disponible en este dispositivo',
    
    // About Us
    version: 'Versión',
    aboutPillPal: 'Acerca de PillPal',
    pillPalDescription: 'PillPal es tu recordatorio personal de medicamentos y citas. Diseñado para simplicidad, accesibilidad y uso sin conexión. Nuestro objetivo es ayudar a adultos y usuarios mayores a gestionar su salud con facilidad.',
    
    // Privacy & Support
    privacyPolicy: 'Política de privacidad',
    privacyDescription: 'PillPal almacena todos los datos localmente en tu dispositivo. No se sube ni comparte información en línea. Creemos en la privacidad completa y la propiedad de datos. Tus horarios de medicamentos, citas e información personal permanecen seguros en tu dispositivo.',
    
    // Calendar Screen
    medicationAppointmentSchedule: 'Horario de medicamentos y citas',
    selectMonthYear: 'Seleccionar mes y año',
    completed: 'Completado',
    missed: 'Perdido',
    upcoming: 'Próximo',
    noEventsScheduled: 'No hay eventos programados para esta fecha',
    deleteMedication: 'Eliminar medicamento',
    deleteAppointment: 'Eliminar cita',
    areYouSureDeleteMedication: '¿Estás seguro de que quieres eliminar',
    areYouSureDeleteAppointment: '¿Estás seguro de que quieres eliminar',
    thisActionCannotBeUndone: 'Esta acción no se puede deshacer.',
    
    // Month Names
    january: 'Enero',
    february: 'Febrero',
    march: 'Marzo',
    april: 'Abril',
    may: 'Mayo',
    june: 'Junio',
    july: 'Julio',
    august: 'Agosto',
    september: 'Septiembre',
    october: 'Octubre',
    november: 'Noviembre',
    december: 'Diciembre',
    
    // Week Days
    sunday: 'D',
    monday: 'L',
    tuesday: 'M',
    wednesday: 'M',
    thursday: 'J',
    friday: 'V',
    saturday: 'S',
    
    // Appointments Screen
    noAppointments: 'Sin citas',
    tapToAddFirstAppointment: 'Toca el botón + para agregar tu primera cita',
    today: 'Hoy',
    tomorrow: 'Mañana',
    thisWeek: 'Esta semana',
    later: 'Más tarde',
    sortFilter: 'Ordenar y filtrar',
    sortOrder: 'Orden de clasificación',
    newestOldest: 'Más reciente → Más antiguo',
    oldestNewest: 'Más antiguo → Más reciente',
    filterByStatus: 'Filtrar por estado',
    allAppointments: 'Todas las citas',
    upcomingOnly: 'Solo próximas',
    completedOnly: 'Solo completadas',
    missedOnly: 'Solo perdidas',
    
    // Activity Screen
    noRecentActivity: 'Sin actividad reciente',
    activityDescription: 'Tus recordatorios de medicamentos y notificaciones de citas aparecerán aquí.',
    sortFilter: 'Ordenar y filtrar',
    filterByType: 'Filtrar por tipo',
    allActivities: 'Todas las actividades',
    medicationsOnly: 'Solo medicamentos',
    appointmentsOnly: 'Solo citas',
    justNow: 'Ahora mismo',
    hoursAgo: 'h hace',
    daysAgo: 'd hace',
    yesterday: 'Ayer',
    earlierThisWeek: 'Antes esta semana',
    medication: 'Medicamento',
    appointment: 'Cita',
    notification: 'Notificación',
    
    // Settings Screen
    manageAccountProfile: 'Gestiona tu perfil de cuenta',
    testNotification: 'Notificación de prueba',
    previewNotification: 'Vista previa de notificación en 3 segundos',
    notSupported: 'No soportado',
    notificationsNotSupported: 'Las notificaciones no son compatibles con este dispositivo.',
    permissionsRequired: 'Permisos requeridos',
    pleaseEnableNotificationPermissions: 'Por favor habilita los permisos de notificación primero.',
    enable: 'Habilitar',
    testNotificationScheduled: 'Notificación de prueba programada',
    testNotificationDescription: 'Una notificación de prueba aparecerá en 3 segundos. Revisa las notificaciones de tu dispositivo.',
    failedToScheduleTestNotification: 'Error al programar la notificación de prueba. Por favor intenta de nuevo.',
    error: 'Error',
    failedToSelectPhoto: 'Error al seleccionar la foto. Por favor intenta de nuevo.',
    
    // Reset Data
    resetData: 'Restablecer datos',
    resetDataDescription: 'Borrar todos los datos de la app y empezar de nuevo',
    areYouSureResetData: '¿Estás seguro de que quieres restablecer todos los datos?',
    thisWillDeleteAllData: 'Esto eliminará todos los medicamentos, citas y configuraciones. Esta acción no se puede deshacer.',
    reset: 'Restablecer',
    dataResetSuccessfully: '¡Datos restablecidos exitosamente!',
    failedToResetData: 'Error al restablecer los datos. Por favor intenta de nuevo.',
    
    // Biometric
    enableBiometric: 'Habilitar biométrico',
    biometricDescription: 'Usa tu huella dactilar o rostro para desbloquear la app',
    biometricEnabled: 'Bloqueo biométrico habilitado',
    biometricDisabled: 'Bloqueo biométrico deshabilitado',
    
    // Time formats
    am: 'AM',
    pm: 'PM',
  },
  tw: {
    // Common
    ok: 'OK',
    cancel: 'Sian',
    save: 'Sie',
    edit: 'Sesa',
    delete: 'Tew',
    back: 'San kɔ',
    close: 'Bue',
    loading: 'Rekɔ...',
    error: 'Mfomso',
    success: 'Nkɔso',
    
    // Tutorial
    showTutorial: 'Kyerɛ Tutorial',
    learnHowToUseApp: 'Sua sɛn na wɔde app yi di dwuma',
    next: 'Akyiri',
    skip: 'Fa',
    finish: 'Wie',
    tutorialComplete: 'Tutorial Awie!',
    tutorialCompleteMessage: 'Woyɛ! Wobetumi akɔ tutorial yi bio fi Nsesae mu daa.',
    
    // Navigation
    home: 'Fie',
    calendar: 'Dapɛn',
    appointments: 'Nhyiamu',
    settings: 'Nsesae',
    activity: 'Nnwuma',
    
    // Home Screen
    hello: 'Akye',
    today: 'Nnɛ',
    toTake: 'Nnɛ Mmoa',
    upcomingAppointments: 'Nhyiamu a ɛreba',
    todaysAppointments: 'Nnɛ Nhyiamu',
    timeToRestock: 'Sɛn kɔto',
    all: 'Nyinaa',
    medicines: 'Mmoa',
    appointments: 'Nhyiamu',
    
    // Settings
    setting: 'Nsesae',
    profile: 'Nkɔmhyɛn',
    remindersAlarm: 'Akae ne Nkɔmhyɛn',
    general: 'Titire',
    security: 'Ahoɔden',
    aboutUs: 'Ho asɛm',
    editProfile: 'Sesa Nkɔmhyɛn',
    manageAccountDetails: 'Hwɛ wo akɔnt no ho nsɛm',
    notificationSettings: 'Nkɔmhyɛn Nsesae',
    enableDisableNotifications: 'Ma anaa ma nkɔmhyɛn no nni hɔ.',
    reminderPreferences: 'Akae Mfitiase',
    chooseAlertSound: 'Paw nkɔmhyɛn no mu nteaseɛ.',
    appearance: 'Nhwɛso',
    selectPreferredTheme: 'Paw wo pɛ so zoom no.',
    fontSize: 'Nkrataa Kɛse',
    selectFontSize: 'Paw wo pɛ so nkrataa kɛse no.',
    language: 'Kasa',
    selectLanguage: 'Paw wo pɛ so app kasa no.',
    appLock: 'App Lock (Face ID / Nsoromma)',
    manageSecurity: 'Hwɛ app password ne ahoɔden.',
    learnMore: 'Sua app ho asɛm ne ne version nsɛm.',
    privacySupport: 'Asɛmti ne Mmoa',
    dataStoredLocally: 'Wo data no wɔ wo device so.',
    
    // Font Size
    small: 'Kakra',
    medium: 'Mfinimfini',
    large: 'Kɛse',
    smallDescription: 'Nkrataa kakra ma nsɛm pii',
    mediumDescription: 'Nkrataa kɛse titire (default)',
    largeDescription: 'Nkrataa kɛse ma anigye kɛse',
    preview: 'Hwɛ',
    previewText: 'Saa na wo nkrataa no bɛyɛ wɔ selected font size no so.',
    saveFontSize: 'Sie Font Size',
    
    // Language
    saveLanguage: 'Sie Kasa',
    
    // Profile
    profilePhoto: 'Nkɔmhyɛn Foto',
    name: 'Edin',
    enterYourName: 'Fa wo edin no',
    tapToChangePhoto: 'Tia na sesa foto',
    saveChanges: 'Sie Nsesae',
    pleaseEnterName: 'Yɛ srɛ wo fa wo edin no',
    profileUpdated: 'Nkɔmhyɛn no ayɛ yiye!',
    failedToSave: 'Nkɔmhyɛn no nni hɔ. Yɛ srɛ wo san yɛ.',
    
    // Security
    appProtection: 'App Ahoɔden',
    protectWithBiometric: 'Hwɛ wo app no wɔ biometric authentication so',
    biometricNotAvailable: 'Biometric authentication nni hɔ wɔ device yi so',
    
    // About Us
    version: 'Version',
    aboutPillPal: 'PillPal Ho Asɛm',
    pillPalDescription: 'PillPal yɛ wo mmoa ne nhyiamu akae. Wɔayɛ no ma ɛyɛ mmerɛ, accessibility, ne offline use. Yɛn adwene ne sɛ yɛbɛboa adults ne elderly users ma wɔhwɛ wɔn ahoɔden so.',
    
    // Privacy & Support
    privacyPolicy: 'Asɛmti Policy',
    privacyDescription: 'PillPal sie data nyinaa wɔ wo device so. Nsɛm biara nni hɔ wɔ online. Yɛgye di sɛ asɛmti nyinaa ne data ownership. Wo mmoa akwankyerɛ, nhyiamu, ne wo ho nsɛm no wɔ hɔ wɔ wo device so.',
    
    // Calendar Screen
    medicationAppointmentSchedule: 'Mmoa ne Nhyiamu Nhyehyɛeɛ',
    selectMonthYear: 'Paw Bosome ne Afe',
    completed: 'Awie',
    missed: 'Awiee',
    upcoming: 'Reba',
    noEventsScheduled: 'Nni hɔ nhyiamu biara wɔ saa da no so',
    deleteMedication: 'Tew Mmoa',
    deleteAppointment: 'Tew Nhyiamu',
    areYouSureDeleteMedication: 'Wo hwɛ sɛ wo pɛ sɛ wotew',
    areYouSureDeleteAppointment: 'Wo hwɛ sɛ wo pɛ sɛ wotew',
    thisActionCannotBeUndone: 'Wɔrentumi nnye saa adeɛ no ayɛ.',
    
    // Month Names
    january: 'Sanda-Ɔpɛpɔn',
    february: 'Kwakwar-Ɔgyefuo',
    march: 'Ebɔw-Ɔbenem',
    april: 'Ebɔbira-Oforisuo',
    may: 'Esusow Aketseaba-Kɔtɔnimba',
    june: 'Obirade-Ayɛwohomumu',
    july: 'Ayɛwoho-Kitawonsa',
    august: 'Ɔdeɛmankani-Dwowaa',
    september: 'Ɔdeɛmankani-Dwowaa',
    october: 'Ɔdeɛmankani-Dwowaa',
    november: 'Ɔdeɛmankani-Dwowaa',
    december: 'Ɔdeɛmankani-Dwowaa',
    
    // Week Days
    sunday: 'K',
    monday: 'D',
    tuesday: 'B',
    wednesday: 'Y',
    thursday: 'F',
    friday: 'M',
    saturday: 'K',
    
    // Appointments Screen
    noAppointments: 'Nni Hɔ Nhyiamu',
    tapToAddFirstAppointment: 'Twe + no sɛ wode wo nhyiamu a ɛdi kan no bɛka ho',
    today: 'Nnɛ',
    tomorrow: 'Ɔkyena',
    thisWeek: 'Saa Dapɛn Yi',
    later: 'Akyiri',
    sortFilter: 'Siesie ne Hwɛ',
    sortOrder: 'Siesie Nhyehyɛeɛ',
    newestOldest: 'Foforo → Tete',
    oldestNewest: 'Tete → Foforo',
    filterByStatus: 'Hwɛ wɔ Status so',
    allAppointments: 'Nhyiamu Nyinaa',
    upcomingOnly: 'Reba Nkutoo',
    completedOnly: 'Awie Nkutoo',
    missedOnly: 'Awiee Nkutoo',
    
    // Activity Screen
    noRecentActivity: 'Nni Hɔ Nnwuma Akyiri',
    activityDescription: 'Wo mmoa kae ne nhyiamu notification no bɛda hɔ.',
    sortFilter: 'Siesie ne Hwɛ',
    filterByType: 'Hwɛ wɔ Type so',
    allActivities: 'Nnwuma Nyinaa',
    medicationsOnly: 'Mmoa Nkutoo',
    appointmentsOnly: 'Nhyiamu Nkutoo',
    justNow: 'Sɛɛn',
    hoursAgo: 'h akyiri',
    daysAgo: 'd akyiri',
    yesterday: 'Ɔkyena',
    earlierThisWeek: 'Akan Saa Dapɛn Yi',
    medication: 'Mmoa',
    appointment: 'Nhyiamu',
    notification: 'Notification',
    
    // Settings Screen
    manageAccountProfile: 'Hwɛ wo Account Profile',
    testNotification: 'Notification Test',
    previewNotification: 'Hwɛ notification wɔ nkɔntɔn 3 mu',
    notSupported: 'Wɔnnye Nkɔmmɔ',
    notificationsNotSupported: 'Notification no nni hɔ wɔ saa device yi so.',
    permissionsRequired: 'Permission Hia',
    pleaseEnableNotificationPermissions: 'Yɛ srɛ wo sɛ wo ma notification permissions no ayɛ.',
    enable: 'Ma Ayɛ',
    testNotificationScheduled: 'Notification Test Ahyɛ',
    testNotificationDescription: 'Notification test bi bɛda hɔ wɔ nkɔntɔn 3 mu. Hwɛ wo device notifications.',
    failedToScheduleTestNotification: 'Wɔnnye notification test no nkɔ. Yɛ srɛ wo sɛ wo san ayɛ.',
    error: 'Mfomsoɔ',
    failedToSelectPhoto: 'Wɔnnye photo no nkɔ. Yɛ srɛ wo sɛ wo san ayɛ.',
    
    // Reset Data
    resetData: 'San Siesie Data',
    resetDataDescription: 'Tew app data nyinaa na wo fi ase',
    areYouSureResetData: 'Wo hwɛ sɛ wo pɛ sɛ wosan siesie data nyinaa?',
    thisWillDeleteAllData: 'Eyi bɛtwe mmoa, nhyiamu, ne settings nyinaa. Wɔrentumi nnye saa adeɛ no ayɛ.',
    reset: 'San Siesie',
    dataResetSuccessfully: 'Data no asiesie yiye!',
    failedToResetData: 'Wɔnnye data reset no nkɔ. Yɛ srɛ wo sɛ wo san ayɛ.',
    
    // Biometric
    enableBiometric: 'Ma Biometric Ayɛ',
    biometricDescription: 'Fa wo nsow ne wo anim no sɛ wotwa app no mu',
    biometricEnabled: 'Biometric lock ayɛ',
    biometricDisabled: 'Biometric lock anyɛ',
    
    // Time formats
    am: 'AM',
    pm: 'PM',
  },
  ar: {
    // Common
    ok: 'موافق',
    cancel: 'إلغاء',
    save: 'حفظ',
    edit: 'تعديل',
    delete: 'حذف',
    back: 'رجوع',
    close: 'إغلاق',
    loading: 'جاري التحميل...',
    error: 'خطأ',
    success: 'نجح',
    
    // Tutorial
    showTutorial: 'إظهار البرنامج التعليمي',
    learnHowToUseApp: 'تعلم كيفية استخدام التطبيق',
    next: 'التالي',
    skip: 'تخطي',
    finish: 'إنهاء',
    tutorialComplete: 'تم إكمال البرنامج التعليمي!',
    tutorialCompleteMessage: 'أنت جاهز! يمكنك دائماً الوصول إلى هذا البرنامج التعليمي من الإعدادات.',
    
    // Navigation
    home: 'الرئيسية',
    calendar: 'التقويم',
    appointments: 'المواعيد',
    settings: 'الإعدادات',
    activity: 'النشاط',
    
    // Home Screen
    hello: 'مرحبا',
    today: 'اليوم',
    toTake: 'أدوية اليوم',
    upcomingAppointments: 'المواعيد القادمة',
    todaysAppointments: 'مواعيد اليوم',
    timeToRestock: 'حان وقت إعادة التموين',
    all: 'الكل',
    medicines: 'الأدوية',
    appointments: 'المواعيد',
    
    // Settings
    setting: 'الإعداد',
    profile: 'الملف الشخصي',
    remindersAlarm: 'التذكيرات والتنبيهات',
    general: 'عام',
    security: 'الأمان',
    aboutUs: 'معلومات عنا',
    editProfile: 'تعديل الملف الشخصي',
    manageAccountDetails: 'إدارة تفاصيل حسابك',
    notificationSettings: 'إعدادات الإشعارات',
    enableDisableNotifications: 'تفعيل أو إلغاء إشعارات التطبيق المختلفة.',
    reminderPreferences: 'تفضيلات التذكير',
    chooseAlertSound: 'اختر صوت التنبيه لتذكيرات الأدوية.',
    appearance: 'المظهر',
    selectPreferredTheme: 'اختر التكبير المفضل للتطبيق.',
    fontSize: 'حجم الخط',
    selectFontSize: 'اختر حجم الخط المفضل لقراءة أفضل.',
    language: 'اللغة',
    selectLanguage: 'اختر لغة التطبيق المفضلة.',
    appLock: 'قفل التطبيق (Face ID / البصمة)',
    manageSecurity: 'إدارة كلمات المرور وأمان التطبيق.',
    learnMore: 'تعلم المزيد عن التطبيق وتفاصيل إصداره.',
    privacySupport: 'الخصوصية والدعم',
    dataStoredLocally: 'بياناتك محفوظة محلياً على جهازك.',
    
    // Font Size
    small: 'صغير',
    medium: 'متوسط',
    large: 'كبير',
    smallDescription: 'نص مضغوط لمزيد من المحتوى',
    mediumDescription: 'حجم نص قياسي (افتراضي)',
    largeDescription: 'نص أكبر لقراءة أفضل',
    preview: 'معاينة',
    previewText: 'هكذا سيبدو نصك مع حجم الخط المحدد.',
    saveFontSize: 'حفظ حجم الخط',
    
    // Language
    saveLanguage: 'حفظ اللغة',
    
    // Profile
    profilePhoto: 'صورة الملف الشخصي',
    name: 'الاسم',
    enterYourName: 'أدخل اسمك',
    tapToChangePhoto: 'اضغط لتغيير الصورة',
    saveChanges: 'حفظ التغييرات',
    pleaseEnterName: 'يرجى إدخال اسمك',
    profileUpdated: 'تم تحديث الملف الشخصي بنجاح!',
    failedToSave: 'فشل في حفظ الملف الشخصي. يرجى المحاولة مرة أخرى.',
    
    // Security
    appProtection: 'حماية التطبيق',
    protectWithBiometric: 'احم تطبيقك بالمصادقة البيومترية',
    biometricNotAvailable: 'المصادقة البيومترية غير متاحة على هذا الجهاز',
    
    // About Us
    version: 'الإصدار',
    aboutPillPal: 'حول PillPal',
    pillPalDescription: 'PillPal هو تذكيرك الشخصي للأدوية والمواعيد. مصمم للبساطة وإمكانية الوصول والاستخدام دون اتصال. هدفنا هو مساعدة البالغين وكبار السن على إدارة صحتهم بسهولة.',
    
    // Privacy & Support
    privacyPolicy: 'سياسة الخصوصية',
    privacyDescription: 'PillPal يحفظ جميع البيانات محلياً على جهازك. لا يتم رفع أو مشاركة أي معلومات عبر الإنترنت. نؤمن بالخصوصية الكاملة وملكية البيانات. جداول أدويتك ومواعيدك ومعلوماتك الشخصية تبقى آمنة على جهازك.',
    
    // Calendar Screen
    medicationAppointmentSchedule: 'جدول الأدوية والمواعيد',
    selectMonthYear: 'اختر الشهر والسنة',
    completed: 'مكتمل',
    missed: 'مفقود',
    upcoming: 'قادم',
    noEventsScheduled: 'لا توجد أحداث مجدولة لهذا التاريخ',
    deleteMedication: 'حذف الدواء',
    deleteAppointment: 'حذف الموعد',
    areYouSureDeleteMedication: 'هل أنت متأكد من أنك تريد حذف',
    areYouSureDeleteAppointment: 'هل أنت متأكد من أنك تريد حذف',
    thisActionCannotBeUndone: 'لا يمكن التراجع عن هذا الإجراء.',
    
    // Month Names
    january: 'يناير',
    february: 'فبراير',
    march: 'مارس',
    april: 'أبريل',
    may: 'مايو',
    june: 'يونيو',
    july: 'يوليو',
    august: 'أغسطس',
    september: 'سبتمبر',
    october: 'أكتوبر',
    november: 'نوفمبر',
    december: 'ديسمبر',
    
    // Week Days
    sunday: 'ح',
    monday: 'ن',
    tuesday: 'ث',
    wednesday: 'ر',
    thursday: 'خ',
    friday: 'ج',
    saturday: 'س',
    
    // Appointments Screen
    noAppointments: 'لا توجد مواعيد',
    tapToAddFirstAppointment: 'اضغط على الزر + لإضافة موعدك الأول',
    today: 'اليوم',
    tomorrow: 'غداً',
    thisWeek: 'هذا الأسبوع',
    later: 'لاحقاً',
    sortFilter: 'ترتيب وتصفية',
    sortOrder: 'ترتيب',
    newestOldest: 'الأحدث → الأقدم',
    oldestNewest: 'الأقدم → الأحدث',
    filterByStatus: 'تصفية حسب الحالة',
    allAppointments: 'جميع المواعيد',
    upcomingOnly: 'القادمة فقط',
    completedOnly: 'المكتملة فقط',
    missedOnly: 'المفقودة فقط',
    
    // Activity Screen
    noRecentActivity: 'لا توجد نشاطات حديثة',
    activityDescription: 'تذكيرات الأدوية وإشعارات المواعيد ستظهر هنا.',
    sortFilter: 'ترتيب وتصفية',
    filterByType: 'تصفية حسب النوع',
    allActivities: 'جميع النشاطات',
    medicationsOnly: 'الأدوية فقط',
    appointmentsOnly: 'المواعيد فقط',
    justNow: 'الآن',
    hoursAgo: 'ساعة مضت',
    daysAgo: 'يوم مضى',
    yesterday: 'أمس',
    earlierThisWeek: 'أوائل هذا الأسبوع',
    medication: 'دواء',
    appointment: 'موعد',
    notification: 'إشعار',
    
    // Settings Screen
    manageAccountProfile: 'إدارة ملفك الشخصي',
    testNotification: 'اختبار الإشعار',
    previewNotification: 'معاينة الإشعار خلال 3 ثوانٍ',
    notSupported: 'غير مدعوم',
    notificationsNotSupported: 'الإشعارات غير مدعومة على هذا الجهاز.',
    permissionsRequired: 'الأذونات مطلوبة',
    pleaseEnableNotificationPermissions: 'يرجى تمكين أذونات الإشعارات أولاً.',
    enable: 'تمكين',
    testNotificationScheduled: 'تم جدولة اختبار الإشعار',
    testNotificationDescription: 'ستظهر إشعار اختبار خلال 3 ثوانٍ. تحقق من إشعارات جهازك.',
    failedToScheduleTestNotification: 'فشل في جدولة اختبار الإشعار. يرجى المحاولة مرة أخرى.',
    error: 'خطأ',
    failedToSelectPhoto: 'فشل في اختيار الصورة. يرجى المحاولة مرة أخرى.',
    
    // Reset Data
    resetData: 'إعادة تعيين البيانات',
    resetDataDescription: 'مسح جميع بيانات التطبيق والبدء من جديد',
    areYouSureResetData: 'هل أنت متأكد من أنك تريد إعادة تعيين جميع البيانات؟',
    thisWillDeleteAllData: 'سيؤدي هذا إلى حذف جميع الأدوية والمواعيد والإعدادات. لا يمكن التراجع عن هذا الإجراء.',
    reset: 'إعادة تعيين',
    dataResetSuccessfully: 'تم إعادة تعيين البيانات بنجاح!',
    failedToResetData: 'فشل في إعادة تعيين البيانات. يرجى المحاولة مرة أخرى.',
    
    // Biometric
    enableBiometric: 'تمكين القياسات الحيوية',
    biometricDescription: 'استخدم بصمة إصبعك أو وجهك لفتح التطبيق',
    biometricEnabled: 'تم تمكين القفل الحيوي',
    biometricDisabled: 'تم تعطيل القفل الحيوي',
    
    // Time formats
    am: 'ص',
    pm: 'م',
  },
  zh: {
    // Common
    ok: '确定',
    cancel: '取消',
    save: '保存',
    edit: '编辑',
    delete: '删除',
    back: '返回',
    close: '关闭',
    loading: '加载中...',
    error: '错误',
    success: '成功',
    
    // Tutorial
    showTutorial: '显示教程',
    learnHowToUseApp: '学习如何使用应用',
    next: '下一步',
    skip: '跳过',
    finish: '完成',
    tutorialComplete: '教程完成！',
    tutorialCompleteMessage: '您已准备就绪！您随时可以从设置中访问此教程。',
    
    // Navigation
    home: '首页',
    calendar: '日历',
    appointments: '预约',
    settings: '设置',
    activity: '活动',
    
    // Home Screen
    hello: '你好',
    today: '今天',
    toTake: '今日药物',
    upcomingAppointments: '即将到来的预约',
    todaysAppointments: '今日预约',
    timeToRestock: '补充时间',
    all: '全部',
    medicines: '药物',
    appointments: '预约',
    
    // Settings
    setting: '设置',
    profile: '个人资料',
    remindersAlarm: '提醒和闹钟',
    general: '常规',
    security: '安全',
    aboutUs: '关于我们',
    editProfile: '编辑个人资料',
    manageAccountDetails: '管理您的账户详情',
    notificationSettings: '通知设置',
    enableDisableNotifications: '启用或禁用各种应用通知。',
    reminderPreferences: '提醒偏好',
    chooseAlertSound: '选择药物提醒的警报声音。',
    appearance: '外观',
    selectPreferredTheme: '选择应用的首选缩放。',
    fontSize: '字体大小',
    selectFontSize: '选择您喜欢的字体大小以获得更好的可读性。',
    language: '语言',
    selectLanguage: '选择您喜欢的应用语言。',
    appLock: '应用锁定（Face ID / 指纹）',
    manageSecurity: '管理应用密码和安全。',
    learnMore: '了解更多关于应用及其版本详情。',
    privacySupport: '隐私和支持',
    dataStoredLocally: '您的数据本地存储在您的设备上。',
    
    // Font Size
    small: '小',
    medium: '中',
    large: '大',
    smallDescription: '紧凑文本显示更多内容',
    mediumDescription: '标准文本大小（默认）',
    largeDescription: '更大文本以获得更好的可读性',
    preview: '预览',
    previewText: '这是您选择的字体大小下文本的显示效果。',
    saveFontSize: '保存字体大小',
    
    // Language
    saveLanguage: '保存语言',
    
    // Profile
    profilePhoto: '个人资料照片',
    name: '姓名',
    enterYourName: '输入您的姓名',
    tapToChangePhoto: '点击更改照片',
    saveChanges: '保存更改',
    pleaseEnterName: '请输入您的姓名',
    profileUpdated: '个人资料更新成功！',
    failedToSave: '保存个人资料失败。请重试。',
    
    // Security
    appProtection: '应用保护',
    protectWithBiometric: '使用生物识别认证保护您的应用',
    biometricNotAvailable: '此设备不支持生物识别认证',
    
    // About Us
    version: '版本',
    aboutPillPal: '关于PillPal',
    pillPalDescription: 'PillPal是您的个人药物和预约提醒。专为简洁、可访问性和离线使用而设计。我们的目标是帮助成人和老年用户轻松管理他们的健康。',
    
    // Privacy & Support
    privacyPolicy: '隐私政策',
    privacyDescription: 'PillPal将所有数据本地存储在您的设备上。不会上传或在线共享任何信息。我们相信完全的隐私和数据所有权。您的药物时间表、预约和个人信息在您的设备上保持安全。',
    
    // Calendar Screen
    medicationAppointmentSchedule: '药物和预约时间表',
    selectMonthYear: '选择月份和年份',
    completed: '已完成',
    missed: '已错过',
    upcoming: '即将到来',
    noEventsScheduled: '此日期没有安排事件',
    deleteMedication: '删除药物',
    deleteAppointment: '删除预约',
    areYouSureDeleteMedication: '您确定要删除',
    areYouSureDeleteAppointment: '您确定要删除',
    thisActionCannotBeUndone: '此操作无法撤销。',
    
    // Month Names
    january: '一月',
    february: '二月',
    march: '三月',
    april: '四月',
    may: '五月',
    june: '六月',
    july: '七月',
    august: '八月',
    september: '九月',
    october: '十月',
    november: '十一月',
    december: '十二月',
    
    // Week Days
    sunday: '日',
    monday: '一',
    tuesday: '二',
    wednesday: '三',
    thursday: '四',
    friday: '五',
    saturday: '六',
    
    // Appointments Screen
    noAppointments: '没有预约',
    tapToAddFirstAppointment: '点击 + 按钮添加您的第一个预约',
    today: '今天',
    tomorrow: '明天',
    thisWeek: '本周',
    later: '稍后',
    sortFilter: '排序和筛选',
    sortOrder: '排序顺序',
    newestOldest: '最新 → 最旧',
    oldestNewest: '最旧 → 最新',
    filterByStatus: '按状态筛选',
    allAppointments: '所有预约',
    upcomingOnly: '仅即将到来',
    completedOnly: '仅已完成',
    missedOnly: '仅已错过',
    
    // Activity Screen
    noRecentActivity: '没有最近活动',
    activityDescription: '您的药物提醒和预约通知将显示在这里。',
    sortFilter: '排序和筛选',
    filterByType: '按类型筛选',
    allActivities: '所有活动',
    medicationsOnly: '仅药物',
    appointmentsOnly: '仅预约',
    justNow: '刚刚',
    hoursAgo: '小时前',
    daysAgo: '天前',
    yesterday: '昨天',
    earlierThisWeek: '本周早些时候',
    medication: '药物',
    appointment: '预约',
    notification: '通知',
    
    // Settings Screen
    manageAccountProfile: '管理您的账户资料',
    testNotification: '测试通知',
    previewNotification: '3秒后预览通知',
    notSupported: '不支持',
    notificationsNotSupported: '此设备不支持通知。',
    permissionsRequired: '需要权限',
    pleaseEnableNotificationPermissions: '请先启用通知权限。',
    enable: '启用',
    testNotificationScheduled: '测试通知已安排',
    testNotificationDescription: '测试通知将在3秒后出现。请检查您的设备通知。',
    failedToScheduleTestNotification: '安排测试通知失败。请重试。',
    error: '错误',
    failedToSelectPhoto: '选择照片失败。请重试。',
    
    // Reset Data
    resetData: '重置数据',
    resetDataDescription: '清除所有应用数据并重新开始',
    areYouSureResetData: '您确定要重置所有数据吗？',
    thisWillDeleteAllData: '这将删除所有药物、预约和设置。此操作无法撤销。',
    reset: '重置',
    dataResetSuccessfully: '数据重置成功！',
    failedToResetData: '重置数据失败。请重试。',
    
    // Biometric
    enableBiometric: '启用生物识别',
    biometricDescription: '使用您的指纹或面部解锁应用',
    biometricEnabled: '生物识别锁定已启用',
    biometricDisabled: '生物识别锁定已禁用',
    
    // Time formats
    am: '上午',
    pm: '下午',
  },
  pt: {
    // Common
    ok: 'OK',
    cancel: 'Cancelar',
    save: 'Salvar',
    edit: 'Editar',
    delete: 'Excluir',
    back: 'Voltar',
    close: 'Fechar',
    loading: 'Carregando...',
    error: 'Erro',
    success: 'Sucesso',
    
    // Tutorial
    showTutorial: 'Mostrar Tutorial',
    learnHowToUseApp: 'Aprenda como usar o aplicativo',
    next: 'Próximo',
    skip: 'Pular',
    finish: 'Finalizar',
    tutorialComplete: 'Tutorial Concluído!',
    tutorialCompleteMessage: 'Você está pronto! Você sempre pode acessar este tutorial nas Configurações.',
    
    // Navigation
    home: 'Início',
    calendar: 'Calendário',
    appointments: 'Compromissos',
    settings: 'Configurações',
    activity: 'Atividade',
    
    // Home Screen
    hello: 'Olá',
    today: 'Hoje',
    toTake: 'Medicamentos de hoje',
    upcomingAppointments: 'Próximos compromissos',
    todaysAppointments: 'Compromissos de hoje',
    timeToRestock: 'Hora de reabastecer',
    all: 'Todos',
    medicines: 'Medicamentos',
    appointments: 'Compromissos',
    
    // Settings
    setting: 'Configuração',
    profile: 'Perfil',
    remindersAlarm: 'Lembretes e alarme',
    general: 'Geral',
    security: 'Segurança',
    aboutUs: 'Sobre nós',
    editProfile: 'Editar perfil',
    manageAccountDetails: 'Gerencie os detalhes da sua conta',
    notificationSettings: 'Configurações de notificação',
    enableDisableNotifications: 'Ative ou desative várias notificações do aplicativo.',
    reminderPreferences: 'Preferências de lembrete',
    chooseAlertSound: 'Escolha o som de alerta para lembretes de medicamentos.',
    appearance: 'Aparência',
    selectPreferredTheme: 'Selecione o zoom preferido para o aplicativo.',
    fontSize: 'Tamanho da fonte',
    selectFontSize: 'Selecione seu tamanho de fonte preferido para melhor legibilidade.',
    language: 'Idioma',
    selectLanguage: 'Selecione seu idioma de aplicativo preferido.',
    appLock: 'Bloqueio do aplicativo (Face ID / Impressão digital)',
    manageSecurity: 'Gerencie senhas e segurança do aplicativo.',
    learnMore: 'Saiba mais sobre o aplicativo e seus detalhes de versão.',
    privacySupport: 'Privacidade e suporte',
    dataStoredLocally: 'Seus dados são armazenados localmente no seu dispositivo.',
    
    // Font Size
    small: 'Pequeno',
    medium: 'Médio',
    large: 'Grande',
    smallDescription: 'Texto compacto para mais conteúdo',
    mediumDescription: 'Tamanho de texto padrão (padrão)',
    largeDescription: 'Texto maior para melhor legibilidade',
    preview: 'Visualizar',
    previewText: 'É assim que seu texto ficará com o tamanho de fonte selecionado.',
    saveFontSize: 'Salvar tamanho da fonte',
    
    // Language
    saveLanguage: 'Salvar idioma',
    
    // Profile
    profilePhoto: 'Foto do perfil',
    name: 'Nome',
    enterYourName: 'Digite seu nome',
    tapToChangePhoto: 'Toque para alterar a foto',
    saveChanges: 'Salvar alterações',
    pleaseEnterName: 'Por favor, digite seu nome',
    profileUpdated: 'Perfil atualizado com sucesso!',
    failedToSave: 'Falha ao salvar perfil. Tente novamente.',
    
    // Security
    appProtection: 'Proteção do aplicativo',
    protectWithBiometric: 'Proteja seu aplicativo com autenticação biométrica',
    biometricNotAvailable: 'Autenticação biométrica não está disponível neste dispositivo',
    
    // About Us
    version: 'Versão',
    aboutPillPal: 'Sobre o PillPal',
    pillPalDescription: 'PillPal é seu lembrete pessoal de medicamentos e compromissos. Projetado para simplicidade, acessibilidade e uso offline. Nosso objetivo é ajudar adultos e usuários idosos a gerenciar sua saúde com facilidade.',
    
    // Privacy & Support
    privacyPolicy: 'Política de privacidade',
    privacyDescription: 'PillPal armazena todos os dados localmente no seu dispositivo. Nenhuma informação é carregada ou compartilhada online. Acreditamos na privacidade completa e propriedade de dados. Seus horários de medicamentos, compromissos e informações pessoais permanecem seguros no seu dispositivo.',
    
    // Calendar Screen
    medicationAppointmentSchedule: 'Cronograma de medicamentos e compromissos',
    selectMonthYear: 'Selecionar mês e ano',
    completed: 'Concluído',
    missed: 'Perdido',
    upcoming: 'Próximo',
    noEventsScheduled: 'Nenhum evento agendado para esta data',
    deleteMedication: 'Excluir medicamento',
    deleteAppointment: 'Excluir compromisso',
    areYouSureDeleteMedication: 'Tem certeza de que deseja excluir',
    areYouSureDeleteAppointment: 'Tem certeza de que deseja excluir',
    thisActionCannotBeUndone: 'Esta ação não pode ser desfeita.',
    
    // Month Names
    january: 'Janeiro',
    february: 'Fevereiro',
    march: 'Março',
    april: 'Abril',
    may: 'Maio',
    june: 'Junho',
    july: 'Julho',
    august: 'Agosto',
    september: 'Setembro',
    october: 'Outubro',
    november: 'Novembro',
    december: 'Dezembro',
    
    // Week Days
    sunday: 'D',
    monday: 'S',
    tuesday: 'T',
    wednesday: 'Q',
    thursday: 'Q',
    friday: 'S',
    saturday: 'S',
    
    // Appointments Screen
    noAppointments: 'Nenhum compromisso',
    tapToAddFirstAppointment: 'Toque no botão + para adicionar seu primeiro compromisso',
    today: 'Hoje',
    tomorrow: 'Amanhã',
    thisWeek: 'Esta semana',
    later: 'Mais tarde',
    sortFilter: 'Ordenar e filtrar',
    sortOrder: 'Ordem de classificação',
    newestOldest: 'Mais recente → Mais antigo',
    oldestNewest: 'Mais antigo → Mais recente',
    filterByStatus: 'Filtrar por status',
    allAppointments: 'Todos os compromissos',
    upcomingOnly: 'Apenas próximos',
    completedOnly: 'Apenas concluídos',
    missedOnly: 'Apenas perdidos',
    
    // Activity Screen
    noRecentActivity: 'Nenhuma atividade recente',
    activityDescription: 'Seus lembretes de medicamentos e notificações de compromissos aparecerão aqui.',
    sortFilter: 'Ordenar e filtrar',
    filterByType: 'Filtrar por tipo',
    allActivities: 'Todas as atividades',
    medicationsOnly: 'Apenas medicamentos',
    appointmentsOnly: 'Apenas compromissos',
    justNow: 'Agora mesmo',
    hoursAgo: 'h atrás',
    daysAgo: 'd atrás',
    yesterday: 'Ontem',
    earlierThisWeek: 'Mais cedo esta semana',
    medication: 'Medicamento',
    appointment: 'Compromisso',
    notification: 'Notificação',
    
    // Settings Screen
    manageAccountProfile: 'Gerencie seu perfil de conta',
    testNotification: 'Notificação de teste',
    previewNotification: 'Visualizar notificação em 3 segundos',
    notSupported: 'Não suportado',
    notificationsNotSupported: 'Notificações não são suportadas neste dispositivo.',
    permissionsRequired: 'Permissões necessárias',
    pleaseEnableNotificationPermissions: 'Por favor, habilite as permissões de notificação primeiro.',
    enable: 'Habilitar',
    testNotificationScheduled: 'Notificação de teste agendada',
    testNotificationDescription: 'Uma notificação de teste aparecerá em 3 segundos. Verifique as notificações do seu dispositivo.',
    failedToScheduleTestNotification: 'Falha ao agendar notificação de teste. Tente novamente.',
    error: 'Erro',
    failedToSelectPhoto: 'Falha ao selecionar foto. Tente novamente.',
    
    // Reset Data
    resetData: 'Redefinir dados',
    resetDataDescription: 'Limpar todos os dados do aplicativo e começar do zero',
    areYouSureResetData: 'Tem certeza de que deseja redefinir todos os dados?',
    thisWillDeleteAllData: 'Isso excluirá todos os medicamentos, compromissos e configurações. Esta ação não pode ser desfeita.',
    reset: 'Redefinir',
    dataResetSuccessfully: 'Dados redefinidos com sucesso!',
    failedToResetData: 'Falha ao redefinir dados. Tente novamente.',
    
    // Biometric
    enableBiometric: 'Habilitar biométrico',
    biometricDescription: 'Use sua impressão digital ou rosto para desbloquear o aplicativo',
    biometricEnabled: 'Bloqueio biométrico habilitado',
    biometricDisabled: 'Bloqueio biométrico desabilitado',
    
    // Time formats
    am: 'AM',
    pm: 'PM',
  },
  de: {
    // Common
    ok: 'OK',
    cancel: 'Abbrechen',
    save: 'Speichern',
    edit: 'Bearbeiten',
    delete: 'Löschen',
    back: 'Zurück',
    close: 'Schließen',
    loading: 'Laden...',
    error: 'Fehler',
    success: 'Erfolg',
    
    // Tutorial
    showTutorial: 'Tutorial anzeigen',
    learnHowToUseApp: 'Lernen Sie, wie Sie die App verwenden',
    next: 'Weiter',
    skip: 'Überspringen',
    finish: 'Beenden',
    tutorialComplete: 'Tutorial abgeschlossen!',
    tutorialCompleteMessage: 'Sie sind bereit! Sie können dieses Tutorial jederzeit in den Einstellungen aufrufen.',
    
    // Navigation
    home: 'Startseite',
    calendar: 'Kalender',
    appointments: 'Termine',
    settings: 'Einstellungen',
    activity: 'Aktivität',
    
    // Home Screen
    hello: 'Hallo',
    today: 'Heute',
    toTake: 'Heutige Medikamente',
    upcomingAppointments: 'Bevorstehende Termine',
    todaysAppointments: 'Heutige Termine',
    timeToRestock: 'Zeit zum Nachfüllen',
    all: 'Alle',
    medicines: 'Medikamente',
    appointments: 'Termine',
    
    // Settings
    setting: 'Einstellung',
    profile: 'Profil',
    remindersAlarm: 'Erinnerungen und Alarm',
    general: 'Allgemein',
    security: 'Sicherheit',
    aboutUs: 'Über uns',
    editProfile: 'Profil bearbeiten',
    manageAccountDetails: 'Verwalten Sie Ihre Kontodetails',
    notificationSettings: 'Benachrichtigungseinstellungen',
    enableDisableNotifications: 'Aktivieren oder deaktivieren Sie verschiedene App-Benachrichtigungen.',
    reminderPreferences: 'Erinnerungseinstellungen',
    chooseAlertSound: 'Wählen Sie den Alarmsound für Medikamentenerinnerungen.',
    appearance: 'Erscheinungsbild',
    selectPreferredTheme: 'Wählen Sie das bevorzugte Zoom für die App.',
    fontSize: 'Schriftgröße',
    selectFontSize: 'Wählen Sie Ihre bevorzugte Schriftgröße für bessere Lesbarkeit.',
    language: 'Sprache',
    selectLanguage: 'Wählen Sie Ihre bevorzugte App-Sprache.',
    appLock: 'App-Sperre (Face ID / Fingerabdruck)',
    manageSecurity: 'Verwalten Sie App-Passwörter und Sicherheit.',
    learnMore: 'Erfahren Sie mehr über die App und ihre Versionsdetails.',
    privacySupport: 'Datenschutz und Support',
    dataStoredLocally: 'Ihre Daten werden lokal auf Ihrem Gerät gespeichert.',
    
    // Font Size
    small: 'Klein',
    medium: 'Mittel',
    large: 'Groß',
    smallDescription: 'Kompakter Text für mehr Inhalt',
    mediumDescription: 'Standard-Textgröße (Standard)',
    largeDescription: 'Größerer Text für bessere Lesbarkeit',
    preview: 'Vorschau',
    previewText: 'So wird Ihr Text mit der ausgewählten Schriftgröße aussehen.',
    saveFontSize: 'Schriftgröße speichern',
    
    // Language
    saveLanguage: 'Sprache speichern',
    
    // Profile
    profilePhoto: 'Profilfoto',
    name: 'Name',
    enterYourName: 'Geben Sie Ihren Namen ein',
    tapToChangePhoto: 'Tippen Sie, um das Foto zu ändern',
    saveChanges: 'Änderungen speichern',
    pleaseEnterName: 'Bitte geben Sie Ihren Namen ein',
    profileUpdated: 'Profil erfolgreich aktualisiert!',
    failedToSave: 'Profil konnte nicht gespeichert werden. Bitte versuchen Sie es erneut.',
    
    // Security
    appProtection: 'App-Schutz',
    protectWithBiometric: 'Schützen Sie Ihre App mit biometrischer Authentifizierung',
    biometricNotAvailable: 'Biometrische Authentifizierung ist auf diesem Gerät nicht verfügbar',
    
    // About Us
    version: 'Version',
    aboutPillPal: 'Über PillPal',
    pillPalDescription: 'PillPal ist Ihr persönlicher Medikamenten- und Terminerinnerer. Entwickelt für Einfachheit, Barrierefreiheit und Offline-Nutzung. Unser Ziel ist es, Erwachsenen und älteren Benutzern zu helfen, ihre Gesundheit einfach zu verwalten.',
    
    // Privacy & Support
    privacyPolicy: 'Datenschutzrichtlinie',
    privacyDescription: 'PillPal speichert alle Daten lokal auf Ihrem Gerät. Keine Informationen werden online hochgeladen oder geteilt. Wir glauben an vollständige Privatsphäre und Dateneigentum. Ihre Medikamentenpläne, Termine und persönlichen Informationen bleiben sicher auf Ihrem Gerät.',
    
    // Calendar Screen
    medicationAppointmentSchedule: 'Medikamenten- und Terminplan',
    selectMonthYear: 'Monat und Jahr auswählen',
    completed: 'Abgeschlossen',
    missed: 'Verpasst',
    upcoming: 'Bevorstehend',
    noEventsScheduled: 'Keine Ereignisse für dieses Datum geplant',
    deleteMedication: 'Medikament löschen',
    deleteAppointment: 'Termin löschen',
    areYouSureDeleteMedication: 'Sind Sie sicher, dass Sie löschen möchten',
    areYouSureDeleteAppointment: 'Sind Sie sicher, dass Sie löschen möchten',
    thisActionCannotBeUndone: 'Diese Aktion kann nicht rückgängig gemacht werden.',
    
    // Month Names
    january: 'Januar',
    february: 'Februar',
    march: 'März',
    april: 'April',
    may: 'Mai',
    june: 'Juni',
    july: 'Juli',
    august: 'August',
    september: 'September',
    october: 'Oktober',
    november: 'November',
    december: 'Dezember',
    
    // Week Days
    sunday: 'S',
    monday: 'M',
    tuesday: 'D',
    wednesday: 'M',
    thursday: 'D',
    friday: 'F',
    saturday: 'S',
    
    // Appointments Screen
    noAppointments: 'Keine Termine',
    tapToAddFirstAppointment: 'Tippen Sie auf die + Schaltfläche, um Ihren ersten Termin hinzuzufügen',
    today: 'Heute',
    tomorrow: 'Morgen',
    thisWeek: 'Diese Woche',
    later: 'Später',
    sortFilter: 'Sortieren und filtern',
    sortOrder: 'Sortierreihenfolge',
    newestOldest: 'Neueste → Älteste',
    oldestNewest: 'Älteste → Neueste',
    filterByStatus: 'Nach Status filtern',
    allAppointments: 'Alle Termine',
    upcomingOnly: 'Nur bevorstehende',
    completedOnly: 'Nur abgeschlossene',
    missedOnly: 'Nur verpasste',
    
    // Activity Screen
    noRecentActivity: 'Keine kürzlichen Aktivitäten',
    activityDescription: 'Ihre Medikamentenerinnerungen und Terminbenachrichtigungen werden hier angezeigt.',
    sortFilter: 'Sortieren und filtern',
    filterByType: 'Nach Typ filtern',
    allActivities: 'Alle Aktivitäten',
    medicationsOnly: 'Nur Medikamente',
    appointmentsOnly: 'Nur Termine',
    justNow: 'Gerade eben',
    hoursAgo: 'h her',
    daysAgo: 'T her',
    yesterday: 'Gestern',
    earlierThisWeek: 'Früher diese Woche',
    medication: 'Medikament',
    appointment: 'Termin',
    notification: 'Benachrichtigung',
    
    // Settings Screen
    manageAccountProfile: 'Verwalten Sie Ihr Kontoprofil',
    testNotification: 'Testbenachrichtigung',
    previewNotification: 'Benachrichtigung in 3 Sekunden anzeigen',
    notSupported: 'Nicht unterstützt',
    notificationsNotSupported: 'Benachrichtigungen werden auf diesem Gerät nicht unterstützt.',
    permissionsRequired: 'Berechtigungen erforderlich',
    pleaseEnableNotificationPermissions: 'Bitte aktivieren Sie zuerst die Benachrichtigungsberechtigungen.',
    enable: 'Aktivieren',
    testNotificationScheduled: 'Testbenachrichtigung geplant',
    testNotificationDescription: 'Eine Testbenachrichtigung wird in 3 Sekunden angezeigt. Überprüfen Sie Ihre Gerätebenachrichtigungen.',
    failedToScheduleTestNotification: 'Fehler beim Planen der Testbenachrichtigung. Bitte versuchen Sie es erneut.',
    error: 'Fehler',
    failedToSelectPhoto: 'Fehler beim Auswählen des Fotos. Bitte versuchen Sie es erneut.',
    
    // Reset Data
    resetData: 'Daten zurücksetzen',
    resetDataDescription: 'Alle App-Daten löschen und neu beginnen',
    areYouSureResetData: 'Sind Sie sicher, dass Sie alle Daten zurücksetzen möchten?',
    thisWillDeleteAllData: 'Dies löscht alle Medikamente, Termine und Einstellungen. Diese Aktion kann nicht rückgängig gemacht werden.',
    reset: 'Zurücksetzen',
    dataResetSuccessfully: 'Daten erfolgreich zurückgesetzt!',
    failedToResetData: 'Fehler beim Zurücksetzen der Daten. Bitte versuchen Sie es erneut.',
    
    // Biometric
    enableBiometric: 'Biometrie aktivieren',
    biometricDescription: 'Verwenden Sie Ihren Fingerabdruck oder Ihr Gesicht, um die App zu entsperren',
    biometricEnabled: 'Biometrische Sperre aktiviert',
    biometricDisabled: 'Biometrische Sperre deaktiviert',
    
    // Time formats
    am: 'AM',
    pm: 'PM',
  },
};

interface LanguageContextType {
  currentLanguage: LanguageOption;
  setLanguage: (languageId: string) => Promise<void>;
  t: (key: string) => string;
  isLoading: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [currentLanguage, setCurrentLanguage] = useState<LanguageOption>(LANGUAGE_OPTIONS[0]); // Default to English
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadLanguage();
  }, []);

  const loadLanguage = async () => {
    try {
      const savedLanguage = await AsyncStorage.getItem('language');
      if (savedLanguage) {
        const languageOption = LANGUAGE_OPTIONS.find(option => option.id === savedLanguage);
        if (languageOption) {
          setCurrentLanguage(languageOption);
        }
      }
    } catch (error) {
      console.error('Error loading language:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const setLanguage = async (languageId: string) => {
    try {
      const languageOption = LANGUAGE_OPTIONS.find(option => option.id === languageId);
      if (languageOption) {
        setCurrentLanguage(languageOption);
        await AsyncStorage.setItem('language', languageId);
      }
    } catch (error) {
      console.error('Error saving language:', error);
    }
  };

  const t = (key: string): string => {
    const currentTranslations = translations[currentLanguage.id as keyof typeof translations];
    return currentTranslations[key as keyof typeof currentTranslations] || key;
  };

  const value: LanguageContextType = {
    currentLanguage,
    setLanguage,
    t,
    isLoading,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
