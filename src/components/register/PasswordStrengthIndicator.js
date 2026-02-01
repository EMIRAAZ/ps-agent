import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { calculatePasswordStrength, getPasswordStrengthInfo } from '../../utils/passwordStrength';

/**
 * Modern Password Strength Indicator with Animated Progress Bar
 * Features:
 * - Smooth animated progress bar with wave-like transitions
 * - Color-coded strength levels (red → amber → orange → green)
 * - Modern rounded design with sleek aesthetics
 * - Real-time strength calculation
 */
const PasswordStrengthIndicator = ({ password }) => {
    const animatedWidth = useRef(new Animated.Value(0)).current;
    const animatedOpacity = useRef(new Animated.Value(0)).current;

    // Calculate password strength (0-4)
    const strength = calculatePasswordStrength(password);
    const { label, color } = getPasswordStrengthInfo(strength);

    // Calculate progress percentage (0-100%)
    const progressPercentage = (strength / 4) * 100;

    // Animate progress bar width
    useEffect(() => {
        Animated.parallel([
            Animated.spring(animatedWidth, {
                toValue: progressPercentage,
                useNativeDriver: false,
                tension: 40,
                friction: 8,
            }),
            Animated.timing(animatedOpacity, {
                toValue: password ? 1 : 0,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start();
    }, [progressPercentage, password, animatedWidth, animatedOpacity]);

    // Don't show indicator if no password
    if (!password) return null;

    return (
        <Animated.View style={[styles.container, { opacity: animatedOpacity }]}>
            {/* Progress Bar Background */}
            <View style={styles.progressBarBackground}>
                {/* Animated Progress Fill */}
                <Animated.View
                    style={[
                        styles.progressBarFill,
                        {
                            width: animatedWidth.interpolate({
                                inputRange: [0, 100],
                                outputRange: ['0%', '100%'],
                            }),
                            backgroundColor: color,
                        },
                    ]}
                />
            </View>

            {/* Strength Label */}
            {label && (
                <Text style={[styles.strengthLabel, { color }]}>
                    {label.toLowerCase()}
                </Text>
            )}
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        marginBottom: 4,
    },
    progressBarBackground: {
        flex: 1,
        height: 6,
        backgroundColor: '#e5e7eb',
        borderRadius: 10,
        overflow: 'hidden',
        marginRight: 12,
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 10,
    },
    strengthLabel: {
        fontSize: 13,
        fontWeight: '600',
        minWidth: 55,
        textAlign: 'right',
    },
});

export default PasswordStrengthIndicator;
