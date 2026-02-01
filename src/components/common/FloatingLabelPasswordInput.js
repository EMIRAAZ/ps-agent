import React, { useState, useRef, useEffect, useMemo } from 'react';
import { View, TextInput, Animated, TouchableOpacity, StyleSheet, Text } from 'react-native';
import ShowPassIcon from '../../assets/svg/svgicons/Login/ShowPassIcon';
import HidePassIcon from '../../assets/svg/svgicons/Login/HidePassIcon';
import { calculatePasswordStrength, getPasswordGlowStyle } from '../../utils/passwordStrength';

/**
 * Enhanced Password Input with:
 * - Floating animated label
 * - Clickable label to focus input
 * - Dynamic halo glow based on password strength
 * - State-based border colors (error: red, strong: green)
 * - Smooth transitions
 */
const FloatingLabelPasswordInput = React.forwardRef(({
    label,
    placeholder,
    value,
    required = false,
    onChangeText,
    isPasswordHidden,
    onToggleVisibility,
    returnKeyType = 'next',
    onSubmitEditing,
    blurOnSubmit = false,
    error = '',
    showStrengthGlow = false,
    showSuccess = false, // Show green border when valid (e.g., passwords match)
    style,
}, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const animatedLabel = useRef(new Animated.Value(value ? 1 : 0)).current;
    const inputRef = useRef(null);

    // Use forwarded ref or internal ref
    const actualRef = ref || inputRef;

    // Calculate password strength
    const strength = useMemo(() => {
        return showStrengthGlow ? calculatePasswordStrength(value) : 0;
    }, [value, showStrengthGlow]);

    // Get glow style
    const glowStyle = useMemo(() => {
        return showStrengthGlow ? getPasswordGlowStyle(strength) : {};
    }, [strength, showStrengthGlow]);

    // Animate label
    useEffect(() => {
        Animated.timing(animatedLabel, {
            toValue: isFocused || value ? 1 : 0,
            duration: 200,
            useNativeDriver: false,
        }).start();
    }, [isFocused, value, animatedLabel]);

    const handleFocus = () => setIsFocused(true);
    const handleBlur = () => setIsFocused(false);

    // Handle label press to focus input
    const handleLabelPress = () => {
        if (actualRef && actualRef.current) {
            actualRef.current.focus();
        }
    };

    // Label animation
    const labelStyle = {
        position: 'absolute',
        left: 12,
        top: animatedLabel.interpolate({
            inputRange: [0, 1],
            outputRange: [14, -10],
        }),
        fontSize: animatedLabel.interpolate({
            inputRange: [0, 1],
            outputRange: [14, 11],
        }),
        color: error ? '#ef4444' : isFocused ? '#007AFF' : showSuccess && value ? '#000' : '#666',
        backgroundColor: '#fff',
        paddingHorizontal: 6,
        paddingVertical: 2,
        zIndex: 10,
        borderRadius: 4,
    };

    // Dynamic wrapper style with glow
    const wrapperStyle = useMemo(() => {
        // Determine border color inline
        let borderColor = '#E5E7EB'; // Default gray
        if (error) borderColor = '#ef4444'; // Red for errors
        else if (value && !error && !isFocused) borderColor = '#000'; // Black for filled/valid
        else if (showStrengthGlow && strength > 0) borderColor = glowStyle.borderColor; // Strength-based color
        else if (isFocused) borderColor = '#007AFF'; // Blue when focused

        const baseStyle = [
            styles.inputWrapper,
            { borderColor },
            error && styles.inputError,
            showSuccess && value && !error && styles.inputSuccess,
            isFocused && styles.inputFocused,
        ];

        if (showStrengthGlow && strength > 0 && !error) {
            return [
                ...baseStyle,
                {
                    shadowColor: glowStyle.shadowColor,
                    shadowOpacity: glowStyle.shadowOpacity * 0.2, // Reduced by half
                    shadowRadius: glowStyle.shadowRadius * 0.6, // Reduced by 40%
                    shadowOffset: { width: 0, height: 0 },
                    elevation: glowStyle.elevation * 0.5, // Reduced by half
                    borderWidth: 1.5,
                },
            ];
        }

        return baseStyle;
    }, [showStrengthGlow, strength, glowStyle, error, isFocused, showSuccess, value]);

    return (
        <View style={[styles.container, style]}>
            {/* Label backdrop for better visibility */}
            {(isFocused || value) && (
                <View style={styles.labelBackdrop} />
            )}

            {/* Clickable label */}
            <TouchableOpacity
                onPress={handleLabelPress}
                activeOpacity={0.7}
                style={styles.labelContainer}
            >
                <Animated.Text style={labelStyle}>
                    {label || placeholder}
                    {required && <Text style={{ color: '#ef4444', fontSize: 16 }}> *</Text>}
                </Animated.Text>
            </TouchableOpacity>

            <View style={wrapperStyle}>
                <TextInput
                    ref={actualRef}
                    style={styles.input}
                    autoCapitalize="none"
                    placeholder={isFocused ? placeholder : ''}
                    placeholderTextColor="#999"
                    secureTextEntry={isPasswordHidden}
                    value={value}
                    onChangeText={onChangeText}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    returnKeyType={returnKeyType}
                    onSubmitEditing={onSubmitEditing}
                    blurOnSubmit={blurOnSubmit}
                />

                <TouchableOpacity onPress={onToggleVisibility} style={styles.iconButton}>
                    {isPasswordHidden ? (
                        <ShowPassIcon width={24} height={24} />
                    ) : (
                        <HidePassIcon width={24} height={24} />
                    )}
                </TouchableOpacity>

                {/* Success checkmark for strong passwords OR matching passwords */}
                {((showStrengthGlow && strength === 4 && !error) || (showSuccess && value && !error)) && (
                    <View style={styles.successIndicator}>
                        <View style={styles.checkmark} />
                    </View>
                )}
            </View>
        </View>
    );
});

const styles = StyleSheet.create({
    container: {
        marginTop: 14,
        position: 'relative',
    },
    labelContainer: {
        position: 'absolute',
        zIndex: 11,
    },
    labelBackdrop: {
        position: 'absolute',
        left: 10,
        top: 2,
        height: 4,
        width: 80,
        backgroundColor: '#fff',
        zIndex: 5,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 14,
        height: 55,
        backgroundColor: '#fff',
        zIndex: 1,
    },
    inputFocused: {
        borderWidth: 2,
    },
    inputError: {
        borderColor: '#ef4444',
        borderWidth: 2,
    },
    inputSuccess: {
        borderColor: '#000',
        borderWidth: 1.5,
    },
    input: {
        flex: 1,
        fontSize: 14,
        color: '#000',
        fontWeight: "500"
    },
    iconButton: {
        padding: 4,
        marginLeft: 8,
    },
    successIndicator: {
        marginLeft: 8,
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: '#10b981',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
    },
    checkmark: {
        width: 5,
        height: 10,
        borderRightWidth: 2,
        borderBottomWidth: 2,
        borderColor: '#fff',
        transform: [{ rotate: '45deg' }],
        marginBottom: 2,
    },
});

export default FloatingLabelPasswordInput;
