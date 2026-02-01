import React from 'react';
import { TextInput, StyleSheet } from 'react-native';

/**
 * Reusable form input component - Global
 * Used across Login, Register, and other forms
 * Supports keyboard navigation with refs
 */
const FormInput = React.forwardRef(({
    placeholder,
    value,
    onChangeText,
    keyboardType = 'default',
    returnKeyType = 'next',
    onSubmitEditing,
    blurOnSubmit = false,
    style,
    ...props
}, ref) => {
    return (
        <TextInput
            ref={ref}
            placeholder={placeholder}
            style={[styles.input, style]}
            placeholderTextColor="#999"
            value={value}
            onChangeText={onChangeText}
            keyboardType={keyboardType}
            returnKeyType={returnKeyType}
            onSubmitEditing={onSubmitEditing}
            blurOnSubmit={blurOnSubmit}
            {...props}
        />
    );
});

const styles = StyleSheet.create({
    input: {
        borderWidth: 0.7,
        borderColor: '#ccc',
        borderRadius: 6,
        paddingHorizontal: 12,
        marginTop: 12,
        height: 50,
        fontSize: 14,
        color: '#000',
    },
});

export default FormInput;
