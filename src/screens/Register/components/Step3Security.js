import React, { useRef } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { FloatingLabelPasswordInput, PasswordHint, ErrorText } from '../../../components/common';

const { width } = Dimensions.get('window');

const Step3Security = ({
    formData, updateField, errors, onSubmit,
    isPasswordHidden, togglePasswordVisibility,
    isConfirmPasswordHidden, toggleConfirmPasswordVisibility
}) => {
    const confirmPasswordRef = useRef(null);

    return (
        <View style={styles.stepPage}>
            <FloatingLabelPasswordInput
                label="Password"
                placeholder="Enter password"
                value={formData.password}
                onChangeText={(value) => updateField('password', value)}
                isPasswordHidden={isPasswordHidden}
                onToggleVisibility={togglePasswordVisibility}
                required
                returnKeyType="next"
                onSubmitEditing={() => confirmPasswordRef.current?.focus()}
                blurOnSubmit={false}
                error={errors.password}
                showStrengthGlow={true}
            />
            <PasswordHint />
            <ErrorText message={errors.password} />

            <FloatingLabelPasswordInput
                ref={confirmPasswordRef}
                label="Confirm Password"
                placeholder="Re-enter password"
                value={formData.confirmPassword}
                onChangeText={(value) => updateField('confirmPassword', value)}
                isPasswordHidden={isConfirmPasswordHidden}
                onToggleVisibility={toggleConfirmPasswordVisibility}
                required
                returnKeyType="done"
                onSubmitEditing={onSubmit}
                blurOnSubmit={true}
                error={errors.confirmPassword}
                showStrengthGlow={false}
            />
            <ErrorText message={errors.confirmPassword} />
        </View>
    );
};

const styles = StyleSheet.create({
    stepPage: {
        width: width,
        paddingHorizontal: 12,
    },
});

export default Step3Security;
