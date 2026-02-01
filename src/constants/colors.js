// Color Constants for PS Agent App
// Centralized color management for consistent styling

export const colors = {
    // Primary Colors
    primary: '#1a1a2e',        // Dark blue - main brand color
    primaryLight: '#0f3460',   // Lighter blue
    primaryDark: '#16213e',    // Darker blue

    // Secondary/Accent Colors
    accent: '#e94560',         // Red/Pink accent
    accentLight: '#ff6b88',    // Lighter accent
    accentDark: '#d32f4f',     // Darker accent

    // Background Colors
    background: '#ffffff',     // White background
    backgroundDark: '#1a1a2e', // Dark background
    backgroundLight: '#f5f5f5', // Light gray background

    // Text Colors
    text: '#000000',           // Primary text (black)
    textLight: '#999999',      // Light gray text
    textDark: '#333333',       // Dark gray text
    textWhite: '#ffffff',      // White text

    // Neutral Colors
    white: '#ffffff',
    black: '#000000',
    gray: '#8b8b8b',
    grayLight: '#e0e0e0',
    grayDark: '#666666',

    // Status Colors
    success: '#4caf50',        // Green for success
    error: '#f44336',          // Red for errors
    warning: '#ff9800',        // Orange for warnings
    info: '#2196f3',           // Blue for info

    // Border Colors
    border: '#e0e0e0',         // Light gray border
    borderDark: '#cccccc',     // Darker border

    // Input Colors
    inputBackground: '#ffffff',
    inputBorder: '#e0e0e0',
    inputPlaceholder: '#999999',
    inputFocus: '#1a1a2e',

    // Button Colors
    buttonPrimary: '#000000',
    buttonSecondary: '#e94560',
    buttonDisabled: '#cccccc',

    // Overlay Colors
    overlay: 'rgba(0, 0, 0, 0.5)',
    overlayLight: 'rgba(255, 255, 255, 0.7)',

    // Shadow Colors
    shadow: '#000000',
    shadowLight: 'rgba(0, 0, 0, 0.1)',
    shadowMedium: 'rgba(0, 0, 0, 0.2)',
    shadowDark: 'rgba(0, 0, 0, 0.3)',

    // Transparent
    transparent: 'transparent',
};

// Export individual color groups for easier imports
export const primaryColors = {
    main: colors.primary,
    light: colors.primaryLight,
    dark: colors.primaryDark,
};

export const accentColors = {
    main: colors.accent,
    light: colors.accentLight,
    dark: colors.accentDark,
};

export const textColors = {
    primary: colors.text,
    secondary: colors.textLight,
    dark: colors.textDark,
    white: colors.textWhite,
};

export const statusColors = {
    success: colors.success,
    error: colors.error,
    warning: colors.warning,
    info: colors.info,
};

// Default export
export default colors;
