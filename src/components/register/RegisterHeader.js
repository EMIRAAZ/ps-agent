import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { fonts } from '../../../styles/fonts';

/**
 * Reusable header component for registration screen
 */
const RegisterHeader = ({ onLoginPress }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Signup</Text>
            <Text style={styles.subtitle}>
                Please Enter the details to create an account
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 40,
    },
    title: {
        fontSize: 28,
        fontFamily: fonts.PoppinsSemiBold,
        alignSelf: 'center',
        marginBottom: 6,
    },
    subtitle: {
        fontSize: 14,
        color: '#666',
        fontFamily: fonts.PoppinsRegular,
        alignSelf: 'center',
        textAlign: 'center',
    },
});

export default RegisterHeader;
