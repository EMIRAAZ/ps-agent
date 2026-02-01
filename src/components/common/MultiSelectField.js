import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    Animated,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    FlatList,
    ActivityIndicator,
    TouchableWithoutFeedback,
    Modal,
    Platform,
    Pressable
} from 'react-native';
import { fonts } from '../../../styles/fonts';

/**
 * Custom Enhanced Multi-Select with Floating Label
 * Replaces react-native-element-dropdown with a custom implementation
 * for fine-grained control over UI/UX.
 */
const MultiSelectField = ({
    label,
    placeholder,
    data = [],
    value = [], // Array of selected values
    onChange, // returns array of values
    error = '',
    showSuccess = false,
    loading = false,
    loadingText = 'Loading...',
    searchPlaceholder = 'Search...',
    required = false,
    style,
}) => {
    const [isVisible, setIsVisible] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [dropdownCoords, setDropdownCoords] = useState({ top: 0, left: 0, width: 0 });
    const triggerRef = useRef(null);

    // Animation refs
    const animatedLabel = useRef(new Animated.Value(value && value.length > 0 ? 1 : 0)).current;

    // Animate label
    useEffect(() => {
        Animated.timing(animatedLabel, {
            toValue: isVisible || (value && value.length > 0) ? 1 : 0,
            duration: 200,
            useNativeDriver: false,
        }).start();
    }, [isVisible, value, animatedLabel]);

    const openDropdown = () => {
        if (triggerRef.current) {
            triggerRef.current.measure((fx, fy, width, height, px, py) => {
                setDropdownCoords({
                    top: py + height + 4, // 4px gap
                    left: px,
                    width: width,
                });
                setIsVisible(true);
            });
        }
    };

    // Handle Item Selection
    const handleSelect = (item) => {
        const isSelected = value.includes(item.value);
        let newValue;
        if (isSelected) {
            newValue = value.filter(v => v !== item.value);
        } else {
            newValue = [...value, item.value];
        }
        onChange(newValue);
    };

    // Filter Data
    const filteredData = data.filter(item =>
        item.label.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Get border color
    const getBorderColor = () => {
        if (error) return '#ef4444';
        if (showSuccess && value.length > 0 && !isVisible) return '#000';
        if (isVisible) return '#007AFF';
        return '#E5E7EB';
    };

    // Label Animation Styles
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
        color: error ? '#ef4444' : isVisible ? '#007AFF' : showSuccess && value.length > 0 ? '#000' : '#666',
        backgroundColor: '#fff',
        paddingHorizontal: 6,
        paddingVertical: 2,
        zIndex: 10,
        borderRadius: 4,
    };

    return (
        <View style={[styles.container, style]}>
            {/* Label Backdrop */}
            {(isVisible || (value && value.length > 0)) && (
                <View style={styles.labelBackdrop} />
            )}

            {/* Main Trigger Button */}
            <TouchableOpacity
                ref={triggerRef}
                style={[
                    styles.dropdownTrigger,
                    { borderColor: getBorderColor() },
                    error && styles.dropdownError,
                    isVisible && styles.dropdownFocused,
                ]}
                activeOpacity={1}
                onPress={isVisible ? () => setIsVisible(false) : openDropdown}
            >
                {/* Floating Label */}
                <View style={styles.labelContainer} pointerEvents="none">
                    <Animated.Text style={labelStyle}>
                        {label || placeholder}
                        {required && <Text style={styles.asterisk}> *</Text>}
                    </Animated.Text>
                </View>

                {/* Content Area */}
                <View style={styles.contentContainer}>
                    {loading ? (
                        <View style={styles.loadingRow}>
                            <ActivityIndicator size="small" color="#000" />
                            <Text style={styles.loadingText}>{loadingText}</Text>
                        </View>
                    ) : (
                        // Always show Text Summary if there are values, or empty logic handles placeholder via Floating Label
                        <View style={styles.collapsedContent}>
                            {(value && value.length > 0) && (
                                <Text style={styles.staticValueText} numberOfLines={1}>
                                    {placeholder}
                                </Text>
                            )}
                        </View>
                    )}
                </View>
            </TouchableOpacity>

            {/* Modal for Dropdown List */}
            <Modal
                visible={isVisible && !loading}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setIsVisible(false)}
                supportedOrientations={['portrait', 'landscape']}
            >
                <Pressable
                    style={styles.modalOverlay}
                    onPress={() => setIsVisible(false)}
                >
                    <Pressable
                        style={[
                            styles.dropdownListContainer,
                            {
                                top: dropdownCoords.top,
                                left: dropdownCoords.left,
                                width: dropdownCoords.width
                            }
                        ]}
                        onPress={(e) => {
                            // Stop propagation to prevent closing
                            e.stopPropagation();
                        }}
                    >
                        {/* Search Input */}
                        <View style={styles.searchContainer}>
                            <TextInput
                                style={styles.inputSearchStyle}
                                placeholder={searchPlaceholder}
                                placeholderTextColor="#9CA3AF"
                                value={searchQuery}
                                onChangeText={setSearchQuery}
                                autoFocus={true}
                            />
                        </View>

                        {/* List */}
                        <FlatList
                            data={filteredData}
                            keyExtractor={(item, index) => index.toString()}
                            keyboardShouldPersistTaps="handled"
                            style={styles.list}
                            nestedScrollEnabled={true}
                            contentContainerStyle={styles.listContent}
                            renderItem={({ item }) => {
                                const isSelected = value.includes(item.value);
                                return (
                                    <TouchableOpacity
                                        style={[
                                            styles.itemContainer,
                                            isSelected && { backgroundColor: '#F9FAFB' }
                                        ]}
                                        onPress={() => handleSelect(item)}
                                    >
                                        <Text style={[
                                            styles.itemText,
                                            isSelected && { color: '#000', fontWeight: '600' }
                                        ]}>
                                            {item.label}
                                        </Text>
                                        {/* Optional Checkmark */}
                                        {isSelected && (
                                            <View style={styles.checkmarkIcon} />
                                        )}
                                    </TouchableOpacity>
                                );
                            }}
                            ListEmptyComponent={
                                <View style={styles.emptyContainer}>
                                    <Text style={styles.emptyText}>No items found</Text>
                                </View>
                            }
                        />
                    </Pressable>
                </Pressable>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: 14,
        position: 'relative',
        zIndex: 10, // Ensure container is above others
    },
    labelContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 20,
    },
    labelBackdrop: {
        position: 'absolute',
        left: 10,
        top: 2,
        height: 6,
        width: 80, // Approximate label width
        backgroundColor: 'transparent', // Changed from #fff to transparent
        zIndex: 15,
    },
    dropdownTrigger: {
        minHeight: 55,
        borderWidth: 1,
        borderRadius: 8,
        backgroundColor: '#fff',
        justifyContent: 'center',
        paddingHorizontal: 12,
        paddingVertical: 12,
    },
    dropdownFocused: {
        borderWidth: 2,
        borderColor: '#007AFF', // Fallback
    },
    dropdownError: {
        borderColor: '#ef4444',
        borderWidth: 2,
    },
    contentContainer: {
        flex: 1,
    },
    loadingRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    expandedContent: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 4,
    },
    collapsedContent: {
        height: 24,
    },
    chipsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
    },

    // Chips Styles matching DropdownField
    selectedStyle: {
        borderRadius: 8,
        backgroundColor: '#F3F4F6',
        paddingHorizontal: 12,
        paddingVertical: 6,
        marginRight: 6,
        marginBottom: 6,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    selectedTextStyle: {
        fontSize: 13,
        color: '#1F2937',
        fontFamily: fonts.PoppinsRegular,
    },

    // Text Summary Styles
    staticValueContainer: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        justifyContent: 'center',
        paddingHorizontal: 0,
    },
    staticValueText: {
        fontSize: 14,
        color: '#1F2937',
        fontFamily: fonts.PoppinsRegular,
        marginTop: 2,
    },

    // Modal Overlay
    modalOverlay: {
        flex: 1,
        // backgroundColor: 'rgba(0,0,0,0.1)', // Optional dimming
    },

    // Dropdown List Styles
    dropdownListContainer: {
        position: 'absolute',
        backgroundColor: '#fff',
        borderRadius: 12,
        paddingVertical: 8,
        maxHeight: 300,
        zIndex: 1000,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
    },
    searchContainer: {
        paddingHorizontal: 10,
        marginBottom: 0,
    },
    inputSearchStyle: {
        height: 46,
        fontSize: 14,
        fontFamily: fonts.PoppinsRegular,
        borderRadius: 8,
        backgroundColor: '#F3F4F6', // Premium light gray
        borderWidth: 0,
        paddingHorizontal: 8,
        // marginTop: 8,
        marginBottom: 8,
    },
    list: {
        maxHeight: 250,
    },
    listContent: {
        paddingBottom: 8,
    },
    itemContainer: {
        paddingVertical: 10,
        paddingHorizontal: 14,
        justifyContent: 'center',
    },
    itemText: {
        fontFamily: fonts.PoppinsRegular,
        fontSize: 14,
        fontWeight: "400",
        color: '#1F2937',
    },
    emptyContainer: {
        padding: 14,
        alignItems: 'center',
    },
    emptyText: {
        fontFamily: fonts.PoppinsRegular,
        fontSize: 14,
        color: '#9CA3AF',
    },
    loadingText: {
        marginLeft: 8,
        fontSize: 14,
        color: '#666',
        fontFamily: fonts.PoppinsRegular,
    },
    asterisk: {
        color: '#ef4444',
        fontSize: 16,
    },

    // Checkmark/Icon for items
    checkmarkIcon: {
        position: 'absolute',
        right: 14,
        width: 8,
        height: 14,
        borderBottomWidth: 2,
        borderRightWidth: 2,
        borderColor: '#000',
        transform: [{ rotate: '45deg' }],
    },
});

export default MultiSelectField;
