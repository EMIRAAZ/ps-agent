import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { fonts } from '../../../styles/fonts';

/**
 * Password Requirements Hint
 * Displays password requirements in small, readable text
 */
const PasswordHint = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.hintText}>
                Password must be 8-30 characters with uppercase, lowercase, number, and special character
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: 4,
        marginBottom: 4,
    },
    hintText: {
        fontSize: 11,
        color: '#666',
        fontFamily: fonts.PoppinsRegular,
        lineHeight: 16,
    },
});

export default PasswordHint;
