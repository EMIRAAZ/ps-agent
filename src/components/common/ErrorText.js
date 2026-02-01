import React from 'react';
import { Text, StyleSheet } from 'react-native';

/**
 * Reusable error text component - Global
 * Used across all forms (Login, Register, Profile, etc.)
 */
const ErrorText = ({ message }) => {
    if (!message) return null;

    return <Text style={styles.error}>{message}</Text>;
};

const styles = StyleSheet.create({
    error: {
        color: 'red',
        fontSize: 12,
        marginTop: 6,
    },
});

export default ErrorText;
