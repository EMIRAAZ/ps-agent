import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { fonts } from '../../../styles/fonts';

/**
 * Reusable submit button component - Global
 * Used across all forms (Login, Register, Profile, etc.)
 */
const SubmitButton = ({ onPress, loading, disabled, text = 'Submit' }) => {
    return (
        <TouchableOpacity
            style={[styles.button, (loading || disabled) && styles.buttonDisabled]}
            onPress={onPress}
            disabled={loading || disabled}
        >
            {loading ? (
                <ActivityIndicator size="small" color="#fff" />
            ) : (
                <Text style={styles.buttonText}>{text}</Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        backgroundColor: '#000',
        paddingVertical: 14,
        borderRadius: 6,
        alignItems: 'center',
    },
    buttonDisabled: {
        backgroundColor: '#666',
    },
    buttonText: {
        color: '#fff',
        fontFamily: fonts.PoppinsSemiBold,
        fontSize: 16,
    },
});

export default SubmitButton;
