import React, { useState, useRef, useEffect } from 'react';
import { View, ActivityIndicator, Text, Animated, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { fonts } from '../../../styles/fonts';

/**
 * Enhanced Dropdown with Floating Label
 * Features:
 * - Animated floating label (moves up on focus/value)
 * - Clickable label to open dropdown
 * - State-based border colors (error: red, success: green, default: gray)
 * - Built-in search functionality
 * - Loading state support
 * - Matches FloatingLabelInput design
 */
const DropdownField = ({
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
    required = false,
    style,
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const animatedLabel = useRef(new Animated.Value(value ? 1 : 0)).current;
    const dropdownRef = useRef(null);

    // Animate label when focused or has value
    useEffect(() => {
        Animated.timing(animatedLabel, {
            toValue: isFocused || value ? 1 : 0,
            duration: 200,
            useNativeDriver: false,
        }).start();
    }, [isFocused, value, animatedLabel]);

    const handleFocus = () => setIsFocused(true);
    const handleBlur = () => setIsFocused(false);

    // Handle label press to open dropdown
    const handleLabelPress = () => {
        if (dropdownRef && dropdownRef.current) {
            dropdownRef.current.open();
        }
    };

    // Handle item selection with toggle logic
    const handleChange = (item) => {
        // If the user clicks the already selected item, unselect it
        if (value === item.value) {
            // Pass an object with null value to clear the selection in parent
            onChange({ value: null, label: null });
            setIsFocused(false); // Close dropdown logic often handles this, but good to ensure
        } else {
            // Otherwise select the item
            onChange(item);
        }
    };

    // Determine border color based on state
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

    // Loading state
    if (loading) {
        return (
            <View style={[styles.container, style]}>
                {(isFocused || value) && (
                    <View style={styles.labelBackdrop} />
                )}
                <TouchableOpacity
                    onPress={handleLabelPress}
                    activeOpacity={0.7}
                    style={styles.labelContainer}
                >
                    <Animated.Text style={labelStyle}>
                        {label || placeholder}
                        {required && <Text style={styles.asterisk}> *</Text>}
                    </Animated.Text>
                </TouchableOpacity>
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
                    {required && <Text style={styles.asterisk}> *</Text>}
                </Animated.Text>
            </TouchableOpacity>

            <Dropdown
                ref={dropdownRef}
                style={[
                    styles.dropdown,
                    { borderColor: getBorderColor() },
                    error && styles.dropdownError,
                    showSuccess && value && !error && styles.dropdownSuccess,
                    isFocused && styles.dropdownFocused,
                ]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                containerStyle={styles.dropdownListContainer}
                itemContainerStyle={styles.itemContainer}
                itemTextStyle={styles.itemText}
                activeColor="#F9FAFB"
                data={data}
                maxHeight={Dimensions.get('window').height > 480 ? 300 : 180} // Reduce height on landscape/small screens
                labelField="label"
                valueField="value"
                placeholder={isFocused ? placeholder : ''}
                searchPlaceholder={searchPlaceholder}
                value={value}
                onFocus={handleFocus}
                onBlur={handleBlur}
                onChange={handleChange}
                renderItem={(item, selected) => (
                    <View style={[
                        styles.itemContainer,
                        selected && { backgroundColor: '#F9FAFB' }
                    ]}>
                        <Text style={[
                            styles.itemText,
                            selected && { color: '#000', fontWeight: '600' }
                        ]}>
                            {item.label}
                        </Text>
                    </View>
                )}
                search
            />


        </View>
    );
};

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
    dropdown: {
        height: 55,
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 14,
        backgroundColor: '#fff',
        zIndex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },
    dropdownFocused: {
        borderWidth: 2,
    },
    dropdownError: {
        borderColor: '#ef4444',
        borderWidth: 2,
    },
    dropdownSuccess: {
        borderColor: '#000',
        borderWidth: 1.5,
    },
    placeholderStyle: {
        fontSize: 16,
        color: '#999',
        fontFamily: fonts.PoppinsRegular,
    },
    selectedTextStyle: {
        fontSize: 16,
        color: '#000',
        fontFamily: fonts.PoppinsRegular,
    },
    inputSearchStyle: {
        height: 46,
        fontSize: 14,
        fontFamily: fonts.PoppinsRegular,
        borderRadius: 8,
        backgroundColor: '#F3F4F6', // Premium light gray
        borderWidth: 0,
        paddingHorizontal: 8,
        marginTop: 8,
        marginBottom: 8,
    },
    iconStyle: {
        width: 20,
        height: 20,
    },
    itemTextStyle: {
        fontFamily: fonts.PoppinsRegular,
        fontSize: 14,
    },
    dropdownListContainer: {
        backgroundColor: '#fff',
        borderRadius: 12,
        marginTop: 4,
        paddingVertical: 0,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 8,
        borderWidth: 0,
    },
    itemContainer: {
        borderRadius: 0,
        marginVertical: 0,
        paddingVertical: 4,
        paddingHorizontal: 10,
        justifyContent: 'center',
    },
    itemText: {
        fontFamily: fonts.PoppinsRegular,
        fontSize: 14,
        fontWeight: "400",
        color: '#1F2937',
        includeFontPadding: false,
        textAlignVertical: 'center',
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
    asterisk: {
        color: '#ef4444',
        fontSize: 16,
    },
});

export default DropdownField;
