import React, { useState, useRef, useEffect } from 'react';
import { View, TextInput, Animated, StyleSheet, TouchableOpacity, Text } from 'react-native';

/**
 * Enhanced FormInput with Floating Label and State-Based Styling
 * Features:
 * - Animated floating label (moves up on focus/value)
 * - Clickable label to focus input
 * - State-based border colors (error: red, success: green, default: gray)
 * - Smooth 300ms transitions
 * - Validation state indicators
 */
const FloatingLabelInput = React.forwardRef(({
    label,
    placeholder,
    value,
    onChangeText,
    required = false,
    keyboardType = 'default',
    returnKeyType = 'next',
    onSubmitEditing,
    blurOnSubmit = false,
    error = '',
    showSuccess = false, // Show green border when valid
    style,
    ...props
}, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const animatedLabel = useRef(new Animated.Value(value ? 1 : 0)).current;
    const inputRef = useRef(null);

    // Use forwarded ref or internal ref
    const actualRef = ref || inputRef;

    // Animate label on focus or when value exists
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

    // Determine border color based on state
    const getBorderColor = () => {
        if (error) return '#ef4444'; // Red for errors
        if (showSuccess && value && !isFocused) return '#000'; // Black for filled/valid
        if (isFocused) return '#007AFF'; // Blue when focused
        return '#E5E7EB'; // Light gray
    };

    // Label position and size animation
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

            <TextInput
                ref={actualRef}
                style={[
                    styles.input,
                    { borderColor: getBorderColor() },
                    error && styles.inputError,
                    showSuccess && value && !error && styles.inputSuccess,
                    isFocused && styles.inputFocused,
                ]}
                placeholder={isFocused ? placeholder : ''}
                placeholderTextColor="#999"
                value={value}
                onChangeText={onChangeText}
                onFocus={handleFocus}
                onBlur={handleBlur}
                keyboardType={keyboardType}
                returnKeyType={returnKeyType}
                onSubmitEditing={onSubmitEditing}
                blurOnSubmit={blurOnSubmit}
                {...props}
            />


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
        width: 60,
        backgroundColor: '#fff',
        zIndex: 5,
    },
    dropdown: {
        height: 45,
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 14,
        fontSize: 16,
        color: '#000',
    },
    input: {
        height: 55,
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 14,
        fontSize: 16,
        color: '#000',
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
    successIcon: {
        position: 'absolute',
        right: 12,
        top: 15,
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

export default FloatingLabelInput;
