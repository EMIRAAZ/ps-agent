import React, { useState, useRef } from 'react';
import { View, Text, Animated, StyleSheet, ActivityIndicator } from 'react-native';
import { MultiSelect } from 'react-native-element-dropdown';
import { fonts } from '../../../styles/fonts';

/**
 * Enhanced Multi-Select with Floating Label
 * Features:
 * - Animated floating label (moves up when focused/has value)
 * - State-based border colors (error: red, success: green, focused: black, default: gray)
 * - Built-in search functionality
 * - Loading state support
 * - Matches FloatingLabelInput design
 */
const FloatingLabelMultiSelect = ({
    label,
    placeholder,
    data,
    value,
    onChange,
    error = '',
    showSuccess = false,
    loading = false,
    loadingText = 'Loading...',
    searchPlaceholder = 'Search...',
    style,
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const animatedLabel = useRef(new Animated.Value(value && value.length > 0 ? 1 : 0)).current;

    // Animate label when focused or has value
    React.useEffect(() => {
        Animated.timing(animatedLabel, {
            toValue: isFocused || (value && value.length > 0) ? 1 : 0,
            duration: 200,
            useNativeDriver: false,
        }).start();
    }, [isFocused, value, animatedLabel]);

    const handleFocus = () => setIsFocused(true);
    const handleBlur = () => setIsFocused(false);

    // Determine border color based on state
    const getBorderColor = () => {
        if (error) return '#ef4444'; // Red for errors
        if (showSuccess && value && value.length > 0 && !isFocused) return '#10b981'; // Green for valid
        if (isFocused) return '#000'; // Black when focused
        return '#ccc'; // Default gray
    };

    // Label position and size animation
    const labelStyle = {
        position: 'absolute',
        left: 12,
        top: animatedLabel.interpolate({
            inputRange: [0, 1],
            outputRange: [16, -10],
        }),
        fontSize: animatedLabel.interpolate({
            inputRange: [0, 1],
            outputRange: [14, 11],
        }),
        color: error ? '#ef4444' : isFocused ? '#000' : showSuccess && value && value.length > 0 ? '#10b981' : '#666',
        backgroundColor: '#fff',
        paddingHorizontal: 6,
        paddingVertical: 2,
        zIndex: 10,
        borderRadius: 4,
    };

    // Loading state
    if (loading) {
        return (
            <View style={[styles.container, style]}>
                {(isFocused || (value && value.length > 0)) && (
                    <View style={styles.labelBackdrop} />
                )}
                <Animated.Text style={labelStyle}>
                    {label || placeholder}
                </Animated.Text>
                <View style={[
                    styles.dropdown,
                    { borderColor: getBorderColor() },
                    error && styles.dropdownError,
                ]}>
                    <ActivityIndicator size="small" color="#000" />
                    <Text style={styles.loadingText}>{loadingText}</Text>
                </View>
            </View>
        );
    }

    return (
        <View style={[styles.container, style]}>
            {/* Label backdrop for better visibility */}
            {(isFocused || (value && value.length > 0)) && (
                <View style={styles.labelBackdrop} />
            )}

            <Animated.Text style={labelStyle}>
                {label || placeholder}
            </Animated.Text>

            <MultiSelect
                style={[
                    styles.dropdown,
                    { borderColor: getBorderColor() },
                    error && styles.dropdownError,
                    showSuccess && value && value.length > 0 && !error && styles.dropdownSuccess,
                    isFocused && styles.dropdownFocused,
                ]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={data}
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder={isFocused ? placeholder : ''}
                searchPlaceholder={searchPlaceholder}
                value={value}
                onFocus={handleFocus}
                onBlur={handleBlur}
                onChange={onChange}
                search
                selectedStyle={styles.selectedStyle}
                itemTextStyle={styles.itemTextStyle}
            />

            {/* Success indicator */}
            {showSuccess && value && value.length > 0 && !error && (
                <View style={styles.successIcon}>
                    <View style={styles.checkmark} />
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: 14,
        position: 'relative',
    },
    labelBackdrop: {
        position: 'absolute',
        left: 10,
        top: -12,
        height: 4,
        width: 80,
        backgroundColor: '#fff',
        zIndex: 5,
    },
    dropdown: {
        minHeight: 50,
        borderWidth: 1.5,
        borderRadius: 6,
        paddingHorizontal: 14,
        paddingVertical: 8,
        backgroundColor: '#fff',
        zIndex: 1,
    },
    dropdownFocused: {
        borderWidth: 2,
    },
    dropdownError: {
        borderColor: '#ef4444',
        borderWidth: 2,
    },
    dropdownSuccess: {
        borderColor: '#10b981',
        borderWidth: 1.5,
    },
    placeholderStyle: {
        fontSize: 14,
        color: '#999',
        fontFamily: fonts.PoppinsRegular,
    },
    selectedTextStyle: {
        fontSize: 14,
        color: '#000',
        fontFamily: fonts.PoppinsRegular,
    },
    inputSearchStyle: {
        height: 40,
        fontSize: 14,
        fontFamily: fonts.PoppinsRegular,
        borderRadius: 6,
    },
    iconStyle: {
        width: 20,
        height: 20,
    },
    selectedStyle: {
        borderRadius: 12,
        backgroundColor: '#e5e7eb',
        paddingHorizontal: 10,
        paddingVertical: 4,
        marginRight: 6,
        marginBottom: 4,
    },
    itemTextStyle: {
        fontFamily: fonts.PoppinsRegular,
        fontSize: 14,
    },
    loadingText: {
        marginLeft: 8,
        fontSize: 14,
        color: '#666',
        fontFamily: fonts.PoppinsRegular,
    },
    successIcon: {
        position: 'absolute',
        right: 40,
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

export default FloatingLabelMultiSelect;
