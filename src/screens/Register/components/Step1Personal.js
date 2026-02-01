import React, { useRef } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Dimensions } from 'react-native';
import { FloatingLabelInput, ErrorText } from '../../../components/common';
import { fonts } from '../../../../styles/fonts';

const { width } = Dimensions.get('window');

const Step1Personal = ({ formData, updateField, errors, onLoginPress }) => {
    const usernameRef = useRef(null);

    return (
        <View style={styles.stepPage}>
            <FloatingLabelInput
                label="Name"
                placeholder="Enter your name"
                value={formData.name}
                onChangeText={(value) => updateField('name', value)}
                required
                returnKeyType="next"
                onSubmitEditing={() => usernameRef.current?.focus()}
                blurOnSubmit={false}
                error={errors.name}
                showSuccess={!errors.name && formData.name.length > 0}
            />
            {!errors.name && <Text style={styles.helperText}>Enter your full name (e.g., John Smith)</Text>}
            <ErrorText message={errors.name} />

            <FloatingLabelInput
                ref={usernameRef}
                label="Username"
                placeholder="Choose a username"
                value={formData.username}
                onChangeText={(value) => updateField('username', value)}
                required
                returnKeyType="done"
                blurOnSubmit={true}
                error={errors.username}
                showSuccess={!errors.username && formData.username.length >= 4}
            />
            {!errors.username && <Text style={styles.helperText}>Must be unique, no spaces (e.g., john_smith23)</Text>}
            <ErrorText message={errors.username} />



            <TouchableOpacity onPress={onLoginPress} style={styles.loginLinkContainer}>
                <Text style={styles.loginText}>Already have an account? <Text style={styles.loginLink}>Log in →</Text></Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    stepPage: {
        width: '100%',
        paddingHorizontal: 12,
        flex: 1,
    },
    helperText: {
        fontFamily: fonts.PoppinsRegular,
        fontSize: 12,
        color: '#666',
        marginTop: 4,
        marginLeft: 4,
    },
    loginLinkContainer: {
        alignItems: 'center',
        marginTop: 'auto',
        marginBottom: 0,
        paddingVertical: 0,
    },
    loginText: {
        fontFamily: fonts.PoppinsRegular,
        fontSize: 14, // Increased size
        color: '#666',
    },
    loginLink: {
        fontFamily: fonts.PoppinsSemiBold,
        color: '#000', // Primary color
        fontSize: 15,
        fontWeight: "700"
    },
});

export default Step1Personal;
