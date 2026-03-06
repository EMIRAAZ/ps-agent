import React, { useRef } from 'react';
import { View, StyleSheet, Dimensions, Text, TouchableOpacity } from 'react-native';
import { FloatingLabelPasswordInput, PasswordHint, ErrorText } from '../../../components/common';

const { width } = Dimensions.get('window');

const Step3Security = ({
    formData, updateField, errors, onSubmit,
    isPasswordHidden, togglePasswordVisibility,
    isConfirmPasswordHidden, toggleConfirmPasswordVisibility,
    termsAccepted, setTermsAccepted, termsError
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

            {/* Terms and Conditions Checkbox */}
            <View style={styles.termsWrapper}>
                <View style={styles.termsContainer}>
                    <TouchableOpacity
                        style={[
                            styles.checkbox,
                            termsAccepted && styles.checkboxActive,
                            termsError && styles.checkboxError
                        ]}
                        onPress={() => setTermsAccepted(!termsAccepted)}
                        activeOpacity={0.7}
                    >
                        {termsAccepted && <View style={styles.checkboxInner} />}
                    </TouchableOpacity>
                    <Text style={styles.termsText} onPress={() => setTermsAccepted(!termsAccepted)}>
                        I agree to the <Text style={styles.termsLink}>Terms & Conditions</Text>
                    </Text>
                </View>
                {termsError && (
                    <Text style={styles.validationError}>
                        Please accept the Terms & Conditions to continue
                    </Text>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    stepPage: {
        width: width,
        paddingHorizontal: 12,
    },
    termsWrapper: {
        marginTop: 20,
        marginBottom: 10,
    },
    termsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        // marginTop removed as it is now on wrapper
    },
    checkbox: {
        width: 20,
        height: 20,
        borderWidth: 2,
        borderColor: '#000',
        borderRadius: 4,
        marginRight: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxActive: {
        backgroundColor: '#000',
        borderColor: '#000',
    },
    checkboxError: {
        borderColor: '#DC2626', // Red border for error
    },
    checkboxInner: {
        width: 10,
        height: 10,
        backgroundColor: '#fff',
        borderRadius: 2,
    },
    termsText: {
        fontFamily: 'Poppins-Regular',
        fontSize: 14,
        color: '#666',
        flex: 1,
    },
    termsLink: {
        fontFamily: 'Poppins-SemiBold',
        color: '#000',
        textDecorationLine: 'underline',
    },
    validationError: {
        color: '#DC2626',
        fontSize: 12,
        marginTop: 4,
        fontFamily: 'Poppins-Regular',
        marginLeft: 2, // Align slightly with box or text
    },
});

export default Step3Security;
