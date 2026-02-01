import React, { useRef } from 'react';
import { View, StyleSheet, Dimensions, Text } from 'react-native';
import { FloatingLabelInput, ErrorText } from '../../../components/common';
import { fonts } from '../../../../styles/fonts';

const { width } = Dimensions.get('window');

const Step2Contact = ({ formData, updateField, errors }) => {
    const emailRef = useRef(null);
    const mobileRef = useRef(null);

    return (
        <View style={styles.stepPage}>
            <FloatingLabelInput
                ref={emailRef}
                label="Email"
                placeholder="Enter your email"
                value={formData.email}
                onChangeText={(value) => updateField('email', value.toLowerCase())}
                keyboardType="email-address"
                autoCapitalize="none"
                required
                returnKeyType="next"
                onSubmitEditing={() => mobileRef.current?.focus()}
                blurOnSubmit={false}
                error={errors.email}
                showSuccess={!errors.email && formData.email.includes('@')}
            />
            {!errors.email && <Text style={styles.helperText}>e.g., name@example.com</Text>}
            <ErrorText message={errors.email} />

            <FloatingLabelInput
                ref={mobileRef}
                label="Mobile Number"
                placeholder="Enter mobile number"
                value={formData.number}
                onChangeText={(value) => updateField('number', value)}
                keyboardType="phone-pad"
                required
                maxLength={15}
                returnKeyType="done"
                blurOnSubmit={true}
                error={errors.number}
                showSuccess={!errors.number && formData.number.length >= 10}
            />
            {!errors.number && <Text style={styles.helperText}>Max 15 digits (International format)</Text>}
            <ErrorText message={errors.number} />
        </View>
    );
};

const styles = StyleSheet.create({
    stepPage: {
        width: width,
        paddingHorizontal: 12,
    },
    helperText: {
        fontFamily: fonts.PoppinsRegular,
        fontSize: 12,
        color: '#666',
        marginTop: 4,
        marginLeft: 4,
    },
});

export default Step2Contact;
