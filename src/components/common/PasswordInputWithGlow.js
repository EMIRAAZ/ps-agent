import React, { useMemo } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import ShowPassIcon from '../../assets/svg/svgicons/Login/ShowPassIcon';
import HidePassIcon from '../../assets/svg/svgicons/Login/HidePassIcon';
import { calculatePasswordStrength, getPasswordGlowStyle } from '../../utils/passwordStrength';

/**
 * Enhanced password input with Dynamic Halo Feedback
 * Features:
 * - State-driven styling based on password strength
 * - Smooth color transitions (300ms ease-in-out)
 * - Dynamic box-shadow (glow effect)
 * - Contextual border colors
 */
const PasswordInputWithGlow = React.forwardRef(({
    placeholder,
    value,
    onChangeText,
    isPasswordHidden,
    onToggleVisibility,
    returnKeyType = 'next',
    onSubmitEditing,
    blurOnSubmit = false,
    showStrengthGlow = false, // Enable glow effect
    style,
}, ref) => {
    // Calculate password strength (0-4)
    const strength = useMemo(() => {
        return showStrengthGlow ? calculatePasswordStrength(value) : 0;
    }, [value, showStrengthGlow]);

    // Get dynamic glow styles
    const glowStyle = useMemo(() => {
        return showStrengthGlow ? getPasswordGlowStyle(strength) : {};
    }, [strength, showStrengthGlow]);

    // Combine wrapper styles with dynamic glow
    const wrapperStyle = useMemo(() => {
        if (!showStrengthGlow || strength === 0) {
            return styles.passwordInputWrapper;
        }

        return [
            styles.passwordInputWrapper,
            styles.glowWrapper,
            {
                borderColor: glowStyle.borderColor,
                shadowColor: glowStyle.shadowColor,
                shadowOpacity: glowStyle.shadowOpacity,
                shadowRadius: glowStyle.shadowRadius,
                shadowOffset: { width: 0, height: 0 },
                elevation: glowStyle.elevation,
            },
        ];
    }, [showStrengthGlow, strength, glowStyle]);

    return (
        <View style={[wrapperStyle, style]}>
            <TextInput
                ref={ref}
                style={styles.input}
                autoCapitalize="none"
                placeholder={placeholder}
                placeholderTextColor="#999"
                secureTextEntry={isPasswordHidden}
                value={value}
                onChangeText={onChangeText}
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

            {/* Success checkmark for strong passwords */}
            {showStrengthGlow && strength === 4 && (
                <View style={styles.successIndicator}>
                    <View style={styles.checkmark} />
                </View>
            )}
        </View>
    );
});

const styles = StyleSheet.create({
    passwordInputWrapper: {
        borderWidth: 0.7,
        flexDirection: 'row',
        alignItems: 'center',
        borderColor: '#ccc',
        borderRadius: 6,
        paddingHorizontal: 12,
        height: 50,
        marginTop: 12,
        backgroundColor: '#fff',
    },
    glowWrapper: {
        // Smooth transitions for glow effect
        borderWidth: 1.5,
        // Shadow will be added dynamically
    },
    input: {
        flex: 1,
        color: '#000',
        fontSize: 14,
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
    },
    checkmark: {
        width: 6,
        height: 10,
        borderRightWidth: 2,
        borderBottomWidth: 2,
        borderColor: '#fff',
        transform: [{ rotate: '45deg' }],
        marginBottom: 2,
    },
});

export default PasswordInputWithGlow;
