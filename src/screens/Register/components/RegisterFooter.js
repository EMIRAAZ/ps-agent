import React, { useRef } from 'react';
import { View, Text, TouchableWithoutFeedback, Animated, StyleSheet, ActivityIndicator } from 'react-native';
import { fonts } from '../../../../styles/fonts';
import BackIcon from '../../../assets/svg/svgicons/others/BackIcon';

// Reusable Animated Scale Button
const ScaleButton = ({ onPress, style, children, disabled }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
        Animated.spring(scaleAnim, {
            toValue: 0.92,
            useNativeDriver: true,
            speed: 50,
            bounciness: 4,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleAnim, {
            toValue: 1,
            useNativeDriver: true,
            speed: 50,
            bounciness: 4,
        }).start();
    };

    return (
        <TouchableWithoutFeedback
            onPressIn={!disabled ? handlePressIn : undefined}
            onPressOut={!disabled ? handlePressOut : undefined}
            onPress={!disabled ? onPress : undefined}
        >
            <Animated.View style={[style, { transform: [{ scale: scaleAnim }] }]}>
                {children}
            </Animated.View>
        </TouchableWithoutFeedback>
    );
};

const RegisterFooter = ({
    currentStep,
    totalSteps,
    handleBack,
    handleNext,
    isLoading,
    disabled = false
}) => {
    return (
        <View style={styles.footer}>
            {currentStep > 0 ? (
                <ScaleButton onPress={handleBack} style={styles.backButton}>
                    <BackIcon width={34} height={34} color="#000" />
                </ScaleButton>
            ) : (
                null
            )}

            <ScaleButton
                onPress={disabled ? undefined : handleNext}
                style={[
                    styles.continueButton,
                    disabled ? styles.buttonDisabledState : null,
                    isLoading && styles.buttonDisabled,
                ]}
                disabled={isLoading || disabled}
            >
                {isLoading ? (
                    <ActivityIndicator color="#fff" size="small" />
                ) : (
                    <Text style={[
                        styles.continueButtonText,
                        disabled ? styles.continueButtonTextDisabled : null
                    ]}>
                        {currentStep === totalSteps - 1 ? 'Create Account' : 'Continue'}
                    </Text>
                )}
            </ScaleButton>
        </View>
    );
};

const styles = StyleSheet.create({
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        // paddingTop: 10,
        paddingBottom: 40,
        gap: 12,
    },
    backButton: {
        width: 55,
        height: 55,
        borderRadius: 30,
        backgroundColor: '#e5e6e8ff', // Premium light gray
        alignItems: 'center',
        justifyContent: 'center',
    },
    backArrow: {
        fontSize: 24,
        color: '#333',
        marginTop: -4,
        includeFontPadding: false,
    },
    continueButton: {
        flex: 1,
        backgroundColor: '#000',
        borderRadius: 30,
        height: 55,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    buttonDisabled: {
        opacity: 0.7,
    },
    buttonDisabledState: {
        backgroundColor: '#E5E7EB', // Light gray
        shadowOpacity: 0,
        elevation: 0,
    },
    continueButtonText: {
        fontFamily: fonts.PoppinsSemiBold,
        fontSize: 16,
        color: '#fff',
        letterSpacing: 0.5,
    },
    continueButtonTextDisabled: {
        color: '#9CA3AF', // Gray text
    },
});

export default RegisterFooter;
