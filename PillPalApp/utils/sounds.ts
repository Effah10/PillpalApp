/**
 * Sound Assets Utility
 * 
 * This file exports a list of available sound assets for previewing and selection.
 * Sound files should be placed in the /assets/sounds/ folder as .mp3 or .wav files.
 * 
 * Usage:
 * import { SOUNDS } from '@/utils/sounds';
 * 
 * The SOUNDS array contains objects with:
 * - key: Safe identifier for the sound
 * - label: Human-readable name for display
 * - requirePath: React Native require() path for the sound file
 */

// Sound asset definitions
export const SOUNDS = [
  {
    key: 'alarm-327234',
    label: 'Classic Alarm',
    requirePath: require('../assets/sounds/alarm-327234.mp3')
  },
  {
    key: 'alarm-clock-90867',
    label: 'Alarm Clock',
    requirePath: require('../assets/sounds/alarm-clock-90867.mp3')
  },
  {
    key: 'funny-alarm-317531',
    label: 'Funny Alarm',
    requirePath: require('../assets/sounds/funny-alarm-317531.mp3')
  },
  {
    key: 'new-notification-024-370048',
    label: 'New Notification',
    requirePath: require('../assets/sounds/new-notification-024-370048.mp3')
  }
];

// Helper function to get sound by key
export const getSoundByKey = (key: string) => {
  return SOUNDS.find(sound => sound.key === key);
};

// Helper function to get all sound keys
export const getSoundKeys = () => {
  return SOUNDS.map(sound => sound.key);
};

// Helper function to get all sound labels
export const getSoundLabels = () => {
  return SOUNDS.map(sound => sound.label);
};

// Type definition for sound objects
export interface SoundAsset {
  key: string;
  label: string;
  requirePath: any; // React Native require() returns any
}
