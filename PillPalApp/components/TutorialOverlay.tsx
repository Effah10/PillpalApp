import { Theme } from '@/constants/Theme';
import { useFontSize } from '@/context/FontSizeContext';
import { useLanguage } from '@/context/LanguageContext';
import React from 'react';
import {
    Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';

interface TutorialOverlayProps {
  visible: boolean;
  currentStep: number;
  onNext: () => void;
  onSkip: () => void;
  targetElement?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

const TUTORIAL_STEPS = [
  { id: 'activity', description: 'Tap here to see all your activities and notifications.' },
  { id: 'add', description: 'Tap here to add your medication or appointment.' },
  { id: 'calendar', description: 'Check your calendar and scheduled reminders here.' },
  { id: 'appointments', description: 'Quick access to your doctor\'s appointments here.' },
  { id: 'settings', description: 'Manage your app preferences and security here.' },
];

// Curved Arrow Pointer Component
const CurvedArrowPointer = ({ 
  targetX, 
  targetY, 
  targetWidth, 
  targetHeight, 
  screenHeight,
  infoBoxY
}: { 
  targetX: number; 
  targetY: number; 
  targetWidth: number; 
  targetHeight: number; 
  screenHeight: number;
  infoBoxY: number;
}) => {
  // Calculate the exact gap between info box and target icon
  const infoBoxBottom = infoBoxY + 100; // Approximate info box height
  const targetIconTop = targetY;
  const gapHeight = targetIconTop - infoBoxBottom;
  
  // Make arrow shorter - only fill 70% of the gap to ensure it's clearly between elements
  const arrowHeight = Math.max(40, gapHeight * 0.7); // Minimum 40px, maximum 70% of gap
  
  // Calculate positions relative to the SVG viewBox
  const svgWidth = 30;
  const svgHeight = arrowHeight;
  const centerX = svgWidth / 2; // 15
  const startY = 5; // Start from top of SVG
  const endY = svgHeight - 5; // End near bottom of SVG
  const controlY = svgHeight * 0.3; // Control point for the curve
  
  // Create a curved path that points down to the target
  const pathData = `M ${centerX} ${startY} Q ${centerX} ${controlY} ${centerX} ${endY}`;
  
  // Arrow head at the bottom
  const arrowHeadSize = 5;
  const arrowHeadY = endY - 2;
  
  // Position the arrow exactly between the info box bottom and target icon top
  const arrowTop = infoBoxBottom + (gapHeight - arrowHeight) / 2;
  
  return (
    <View style={[styles.curvedPointerContainer, { 
      left: targetX + targetWidth / 2 - 15, 
      top: arrowTop,
      height: svgHeight,
      zIndex: 1001 // Above the info box but below the overlay
    }]}>
      <Svg width={svgWidth} height={svgHeight} viewBox={`0 0 ${svgWidth} ${svgHeight}`}>
        <Path
          d={pathData}
          stroke={Theme.colors.primary}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        {/* Arrow head */}
        <Path
          d={`M ${centerX - arrowHeadSize} ${arrowHeadY} L ${centerX} ${endY} L ${centerX + arrowHeadSize} ${arrowHeadY}`}
          stroke={Theme.colors.primary}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      </Svg>
    </View>
  );
};

export default function TutorialOverlay({
  visible,
  currentStep,
  onNext,
  onSkip,
  targetElement,
}: TutorialOverlayProps) {
  const { getFontSize } = useFontSize();
  const { t } = useLanguage();

  if (!visible || !targetElement) {
    return null;
  }

  const currentTutorialStep = TUTORIAL_STEPS[currentStep];
  const isLastStep = currentStep === TUTORIAL_STEPS.length - 1;

  // Calculate position for the info box
  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;
  
  // Position the info box above or below the target element
  // For tab bar icons (calendar, appointments, settings), position with appropriate spacing
  const isTabBarIcon = targetElement.y > screenHeight * 0.8; // Bottom 20% of screen
  const infoBoxY = targetElement.y > screenHeight / 2 
    ? targetElement.y - (isTabBarIcon ? 150 : 120) // Adjusted for moved up target positions
    : targetElement.y + targetElement.height + 20; // Below the target

  const infoBoxX = Math.max(20, Math.min(screenWidth - 280, targetElement.x + (targetElement.width / 2) - 140));

  return (
    <View style={styles.overlay}>
      {/* Dimmed background */}
      <View style={styles.dimmedBackground} />
      
      {/* Pointer - curved arrow for tab bar icons, dot for others */}
      {isTabBarIcon ? (
        <CurvedArrowPointer
          targetX={targetElement.x}
          targetY={targetElement.y}
          targetWidth={targetElement.width}
          targetHeight={targetElement.height}
          screenHeight={screenHeight}
          infoBoxY={infoBoxY}
        />
      ) : (
        <View
          style={[
            styles.pointer,
            {
              left: targetElement.x + targetElement.width / 2 - 10,
              top: targetElement.y > screenHeight / 2 
                ? targetElement.y - 25
                : targetElement.y + targetElement.height + 15,
            },
          ]}
        />
      )}
      
      {/* Info box */}
      <View
        style={[
          styles.infoBox,
          {
            left: infoBoxX,
            top: infoBoxY,
          },
        ]}
      >
        <Text style={[styles.infoText, { fontSize: getFontSize(18) }]}>
          {currentTutorialStep.description}
        </Text>
        
        {/* Action buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.skipButton}
            onPress={onSkip}
          >
            <Text style={[styles.skipButtonText, { fontSize: getFontSize(16) }]}>
              {t('skip')}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.nextButton}
            onPress={onNext}
          >
            <Text style={[styles.nextButtonText, { fontSize: getFontSize(16) }]}>
              {isLastStep ? t('finish') : t('next')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
  dimmedBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  pointer: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Theme.colors.primary,
    borderWidth: 4,
    borderColor: Theme.colors.white,
    shadowColor: Theme.colors.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.9,
    shadowRadius: 6,
    elevation: 10,
  },
  curvedPointerContainer: {
    position: 'absolute',
    width: 30,
    // height will be set dynamically
  },
  infoBox: {
    position: 'absolute',
    width: 280,
    backgroundColor: Theme.colors.white,
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 10,
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
    zIndex: 1000,
  },
  infoText: {
    color: Theme.colors.text,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  skipButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  skipButtonText: {
    color: Theme.colors.textSecondary,
    fontWeight: '600',
  },
  nextButton: {
    backgroundColor: Theme.colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    ...Theme.shadows.small,
  },
  nextButtonText: {
    color: Theme.colors.white,
    fontWeight: '700',
  },
});
