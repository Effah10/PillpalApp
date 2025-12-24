import { Ionicons } from '@expo/vector-icons';
import { Audio } from 'expo-av';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { Theme } from '@/constants/Theme';
import { SOUNDS } from '@/utils/sounds';

interface SoundPreviewProps {
  selectedKey: string | null;
  onSelect: (key: string) => void;
}

export default function SoundPreview({ selectedKey, onSelect }: SoundPreviewProps) {
  const [playingSound, setPlayingSound] = useState<string | null>(null);
  const [loadingSound, setLoadingSound] = useState<string | null>(null);

  // Configure audio session when component mounts
  useEffect(() => {
    const configureAudio = async () => {
      try {
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: false,
          staysActiveInBackground: false,
          playsInSilentModeIOS: true, // This is crucial for iOS
          shouldDuckAndroid: true,
          playThroughEarpieceAndroid: false,
        });
        console.log('✅ Audio session configured for sound preview');
      } catch (error) {
        console.error('❌ Failed to configure audio session:', error);
      }
    };

    configureAudio();
  }, []);

  const handlePlaySound = async (soundKey: string, requirePath: any) => {
    // Prevent multiple simultaneous plays
    if (playingSound || loadingSound) {
      return;
    }

    setLoadingSound(soundKey);
    console.log(`🔊 Playing sound: ${soundKey}`);

    try {
      // Create new Audio.Sound instance with proper configuration
      const { sound } = await Audio.Sound.createAsync(
        requirePath,
        {
          shouldPlay: false, // Don't auto-play, we'll control it
          isLooping: false,
          volume: 1.0, // Full volume
        }
      );
      
      setLoadingSound(null);
      setPlayingSound(soundKey);

      // Play the sound
      await sound.playAsync();
      console.log(`✅ Sound started playing: ${soundKey}`);

      // Wait for playback to finish
      await new Promise<void>((resolve) => {
        const subscription = sound.setOnPlaybackStatusUpdate((status) => {
          if (status.isLoaded) {
            if (status.didJustFinish) {
              console.log(`✅ Sound finished playing: ${soundKey}`);
              subscription?.remove();
              resolve();
            }
          } else if (status.error) {
            console.error(`❌ Sound playback error: ${status.error}`);
            subscription?.remove();
            resolve();
          }
        });
      });

      // Clean up
      await sound.unloadAsync();
      setPlayingSound(null);

    } catch (error) {
      console.error('❌ Sound preview failed:', error);
      setLoadingSound(null);
      setPlayingSound(null);
    }
  };

  const renderSoundItem = (sound: typeof SOUNDS[0]) => {
    const isSelected = selectedKey === sound.key;
    const isPlaying = playingSound === sound.key;
    const isLoading = loadingSound === sound.key;
    const isDisabled = playingSound !== null || loadingSound !== null;

    return (
      <View key={sound.key} style={styles.soundItem}>
        {/* Sound Icon */}
        <View style={styles.iconContainer}>
          <Ionicons 
            name="musical-notes" 
            size={20} 
            color={isSelected ? Theme.colors.primary : Theme.colors.textSecondary} 
          />
        </View>

        {/* Sound Label */}
        <View style={styles.labelContainer}>
          <Text style={[
            styles.soundLabel,
            { color: isSelected ? Theme.colors.primary : Theme.colors.text }
          ]}>
            {sound.label}
          </Text>
        </View>

        {/* Play Button */}
        <TouchableOpacity
          style={[
            styles.playButton,
            isDisabled && styles.playButtonDisabled
          ]}
          onPress={() => handlePlaySound(sound.key, sound.requirePath)}
          disabled={isDisabled}
          activeOpacity={0.7}
          accessibilityLabel={`Play ${sound.label} sound preview`}
          accessibilityRole="button"
        >
          {isLoading ? (
            <ActivityIndicator size="small" color={Theme.colors.primary} />
          ) : (
            <Ionicons 
              name={isPlaying ? "stop" : "play"} 
              size={16} 
              color={isDisabled ? Theme.colors.textSecondary : Theme.colors.primary} 
            />
          )}
        </TouchableOpacity>

        {/* Select Button */}
        <TouchableOpacity
          style={[
            styles.selectButton,
            isSelected && styles.selectButtonSelected
          ]}
          onPress={() => onSelect(sound.key)}
          activeOpacity={0.7}
          accessibilityLabel={`Select ${sound.label} sound`}
          accessibilityRole="radio"
          accessibilityState={{ checked: isSelected }}
        >
          {isSelected && (
            <Ionicons 
              name="checkmark" 
              size={16} 
              color={Theme.colors.white} 
            />
          )}
        </TouchableOpacity>
      </View>
    );
  };

  // Show message if no sounds are available
  if (SOUNDS.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Reminder Tone</Text>
        <View style={styles.noSoundsContainer}>
          <Ionicons name="musical-notes-outline" size={24} color={Theme.colors.textSecondary} />
          <Text style={styles.noSoundsText}>
            No tones found — add .mp3/.wav files to /assets/sounds
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reminder Tone</Text>
      <Text style={styles.subtitle}>Tap play to preview sounds • Custom sounds require standalone builds for notifications</Text>
      {/* Note: Custom notification sounds require standalone builds */}
      <View style={styles.soundsList}>
        {SOUNDS.map(renderSoundItem)}
      </View>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: Theme.spacing.md,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.xs,
  },
  subtitle: {
    fontSize: 12,
    color: Theme.colors.textSecondary,
    marginBottom: Theme.spacing.sm,
    fontStyle: 'italic',
  },
  soundsList: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.sm,
    ...Theme.shadows.small,
  },
  soundItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Theme.spacing.md,
    paddingHorizontal: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.md,
    marginBottom: Theme.spacing.xs,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
  },
  labelContainer: {
    flex: 1,
    marginRight: Theme.spacing.md,
  },
  soundLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: Theme.colors.text,
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Theme.colors.primary,
  },
  playButtonDisabled: {
    borderColor: Theme.colors.borderLight,
    backgroundColor: Theme.colors.surfaceLight,
  },
  selectButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Theme.colors.borderLight,
  },
  selectButtonSelected: {
    backgroundColor: Theme.colors.primary,
    borderColor: Theme.colors.primary,
  },
  noSoundsContainer: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...Theme.shadows.small,
  },
  noSoundsText: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: Theme.spacing.sm,
    lineHeight: 20,
  },
});
