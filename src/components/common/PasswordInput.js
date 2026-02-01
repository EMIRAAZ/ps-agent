import React from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import ShowPassIcon from '../../assets/svg/svgicons/Login/ShowPassIcon';
import HidePassIcon from '../../assets/svg/svgicons/Login/HidePassIcon';

/**
 * Reusable password input component with show/hide toggle - Global
 * Used across Login, Register, and other authentication forms
 * Supports keyboard navigation with refs
 */
const PasswordInput = React.forwardRef(({
    placeholder,
    value,
    onChangeText,
    isPasswordHidden,
    onToggleVisibility,
    returnKeyType = 'next',
    onSubmitEditing,
    blurOnSubmit = false,
    style,
}, ref) => {
    return (
        <View style={[styles.passwordInputWrapper, style]}>
            <TextInput
                ref={ref}
                style={styles.input}
                autoCapitalize="none"
                placeholder={placeholder}
                placeholderTextColor="#999"
                secureTextEntry={isPasswordHidden}
                value={value}
                onChangeText={onChangeText}
                returnKeyType={returnKeyType}
                onSubmitEditing={onSubmitEditing}
                blurOnSubmit={blurOnSubmit}
            />
            <TouchableOpacity onPress={onToggleVisibility}>
                {isPasswordHidden ? (
                    <ShowPassIcon width={24} height={24} />
                ) : (
                    <HidePassIcon width={24} height={24} />
                )}
            </TouchableOpacity>
        </View>
    );
});

const styles = StyleSheet.create({
    passwordInputWrapper: {
        borderWidth: 0.7,
        flexDirection: 'row',
        alignItems: 'center',
        borderColor: '#ccc',
        borderRadius: 6,
        paddingHorizontal: 12,
        height: 50,
        marginTop: 12,
    },
    input: {
        flex: 1,
        color: '#000',
    },
});

export default PasswordInput;
