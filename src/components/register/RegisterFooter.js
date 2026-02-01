import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { fonts } from '../../../styles/fonts';

/**
 * Reusable footer component with login link
 */
const RegisterFooter = ({ onLoginPress }) => {
    return (
        <View style={styles.loginText}>
            <Text style={styles.text}>Already Have An Account? </Text>
            <TouchableOpacity onPress={onLoginPress}>
                <Text style={styles.loginLink}>Login</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    loginText: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 22,
        marginTop: 10,
        fontFamily: fonts.PoppinsMedium,
    },
    text: {
        color: '#999',
    },
    loginLink: {
        fontFamily: fonts.PoppinsSemiBold,
        color: '#000',
    },
});

export default RegisterFooter;
