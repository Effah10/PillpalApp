import React from 'react';
import { View, ViewStyle } from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';

export interface PillPalLogoProps {
  size?: number;
  color?: string;
  style?: ViewStyle;
}

export function PillPalLogo({ 
  size = 100, 
  color = '#4A90E2', 
  style 
}: PillPalLogoProps) {
  const scale = size / 100;
  const clockSize = size * 0.3;
  const clockCenterX = size * 0.5;
  const clockCenterY = size * 0.5;

  return (
    <View style={[{ width: size, height: size }, style]}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Heart-shaped pill capsule - left half */}
        <Path
          d={`M ${size * 0.15} ${size * 0.4} 
              C ${size * 0.15} ${size * 0.25} ${size * 0.25} ${size * 0.15} ${size * 0.4} ${size * 0.15}
              C ${size * 0.5} ${size * 0.15} ${size * 0.5} ${size * 0.35} ${size * 0.5} ${size * 0.5}
              C ${size * 0.5} ${size * 0.65} ${size * 0.5} ${size * 0.85} ${size * 0.4} ${size * 0.85}
              C ${size * 0.25} ${size * 0.85} ${size * 0.15} ${size * 0.75} ${size * 0.15} ${size * 0.6}
              Z`}
          fill={color}
          stroke={color}
          strokeWidth={2}
        />
        
        {/* Heart-shaped pill capsule - right half */}
        <Path
          d={`M ${size * 0.85} ${size * 0.4} 
              C ${size * 0.85} ${size * 0.25} ${size * 0.75} ${size * 0.15} ${size * 0.6} ${size * 0.15}
              C ${size * 0.5} ${size * 0.15} ${size * 0.5} ${size * 0.35} ${size * 0.5} ${size * 0.5}
              C ${size * 0.5} ${size * 0.65} ${size * 0.5} ${size * 0.85} ${size * 0.6} ${size * 0.85}
              C ${size * 0.75} ${size * 0.85} ${size * 0.85} ${size * 0.75} ${size * 0.85} ${size * 0.6}
              Z`}
          fill={color}
          stroke={color}
          strokeWidth={2}
        />
        
        {/* Clock face - subtle and clean */}
        <Circle
          cx={clockCenterX}
          cy={clockCenterY}
          r={clockSize / 2}
          fill="white"
          stroke={color}
          strokeWidth={2}
        />
        
        {/* Clock hands - simple and readable */}
        {/* Hour hand */}
        <Line
          x1={clockCenterX}
          y1={clockCenterY}
          x2={clockCenterX}
          y2={clockCenterY - clockSize * 0.25}
          stroke={color}
          strokeWidth={3}
          strokeLinecap="round"
        />
        
        {/* Minute hand */}
        <Line
          x1={clockCenterX}
          y1={clockCenterY}
          x2={clockCenterX + clockSize * 0.3}
          y2={clockCenterY}
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
        />
        
        {/* Clock center dot */}
        <Circle
          cx={clockCenterX}
          cy={clockCenterY}
          r={2}
          fill={color}
        />
        
        {/* Clock hour markers - simple dots for elderly-friendly design */}
        <Circle cx={clockCenterX} cy={clockCenterY - clockSize * 0.4} r={1.5} fill={color} />
        <Circle cx={clockCenterX + clockSize * 0.4} cy={clockCenterY} r={1.5} fill={color} />
        <Circle cx={clockCenterX} cy={clockCenterY + clockSize * 0.4} r={1.5} fill={color} />
        <Circle cx={clockCenterX - clockSize * 0.4} cy={clockCenterY} r={1.5} fill={color} />
      </Svg>
    </View>
  );
}

// Predefined size variants for different use cases
export const LogoVariants = {
  small: { size: 32, color: '#4A90E2' },
  medium: { size: 64, color: '#4A90E2' },
  large: { size: 100, color: '#4A90E2' },
  xlarge: { size: 150, color: '#4A90E2' },
} as const;

// Color variants for different themes
export const LogoColors = {
  primary: '#4A90E2',
  secondary: '#7B68EE',
  success: '#50C878',
  warning: '#FFB347',
  error: '#FF6B6B',
  dark: '#2C3E50',
  light: '#87CEEB',
} as const;
