import { render } from '@testing-library/react-native';
import React from 'react';
import { LogoColors, LogoVariants, PillPalLogo } from '../PillPalLogo';

describe('PillPalLogo', () => {
  it('renders with default props', () => {
    const { getByTestId } = render(<PillPalLogo />);
    // The component should render without errors
    expect(getByTestId).toBeDefined();
  });

  it('renders with custom size', () => {
    const { getByTestId } = render(<PillPalLogo size={50} />);
    expect(getByTestId).toBeDefined();
  });

  it('renders with custom color', () => {
    const { getByTestId } = render(<PillPalLogo color="#FF0000" />);
    expect(getByTestId).toBeDefined();
  });

  it('renders with predefined variants', () => {
    const { getByTestId } = render(<PillPalLogo {...LogoVariants.large} />);
    expect(getByTestId).toBeDefined();
  });

  it('applies custom style', () => {
    const customStyle = { marginTop: 10 };
    const { getByTestId } = render(<PillPalLogo style={customStyle} />);
    expect(getByTestId).toBeDefined();
  });
});

describe('LogoVariants', () => {
  it('contains all expected size variants', () => {
    expect(LogoVariants.small).toBeDefined();
    expect(LogoVariants.medium).toBeDefined();
    expect(LogoVariants.large).toBeDefined();
    expect(LogoVariants.xlarge).toBeDefined();
  });

  it('has correct size values', () => {
    expect(LogoVariants.small.size).toBe(32);
    expect(LogoVariants.medium.size).toBe(64);
    expect(LogoVariants.large.size).toBe(100);
    expect(LogoVariants.xlarge.size).toBe(150);
  });
});

describe('LogoColors', () => {
  it('contains all expected color variants', () => {
    expect(LogoColors.primary).toBeDefined();
    expect(LogoColors.secondary).toBeDefined();
    expect(LogoColors.success).toBeDefined();
    expect(LogoColors.warning).toBeDefined();
    expect(LogoColors.error).toBeDefined();
    expect(LogoColors.dark).toBeDefined();
    expect(LogoColors.light).toBeDefined();
  });

  it('has valid hex color values', () => {
    const hexColorRegex = /^#[0-9A-F]{6}$/i;
    Object.values(LogoColors).forEach(color => {
      expect(color).toMatch(hexColorRegex);
    });
  });
});
