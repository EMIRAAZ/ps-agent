# Quick Reference Guide - RegisterScreen Components

## 🚀 Quick Start

### Import Components

```javascript
// Import individual components
import FormInput from '../components/register/FormInput';
import PasswordInput from '../components/register/PasswordInput';
import SubmitButton from '../components/register/SubmitButton';

// Or import from index
import {
  FormInput,
  PasswordInput,
  SubmitButton,
  ErrorText,
} from '../components/register';
```

### Import Hooks

```javascript
import { useRegisterForm } from '../hooks/useRegisterForm';
import { useCountries, useLanguages } from '../hooks/useDropdownData';
```

## 📦 Component API Reference

### FormInput

```javascript
<FormInput
  placeholder="Enter name" // string (required)
  value={name} // string (required)
  onChangeText={setName} // function (required)
  keyboardType="default" // string (optional)
  style={customStyle} // StyleSheet (optional)
  // ...all TextInput props supported
/>
```

### PasswordInput

```javascript
<PasswordInput
  placeholder="Enter password" // string (required)
  value={password} // string (required)
  onChangeText={setPassword} // function (required)
  isPasswordHidden={true} // boolean (required)
  onToggleVisibility={toggleFn} // function (required)
  style={customStyle} // StyleSheet (optional)
/>
```

### PasswordStrengthIndicator

```javascript
<PasswordStrengthIndicator
  password={password} // string (required)
/>
```

### DropdownField

```javascript
<DropdownField
  data={countries} // array of {label, value} (required)
  value={selectedCountry} // string (required)
  onChange={item => setCountry(item.value)} // function (required)
  placeholder="Select country" // string (required)
  loading={false} // boolean (required)
  loadingText="Loading..." // string (required)
  style={customStyle} // StyleSheet (optional)
/>
```

### MultiSelectField

```javascript
<MultiSelectField
  data={languages} // array of {label, value} (required)
  value={selectedLanguages} // array of strings (required)
  onChange={setLanguages} // function (required)
  placeholder="Select languages" // string (required)
  loading={false} // boolean (required)
  loadingText="Loading..." // string (required)
  style={customStyle} // StyleSheet (optional)
/>
```

### ErrorText

```javascript
<ErrorText
  message={errors.email} // string or null (required)
/>
```

### RegisterHeader

```javascript
<RegisterHeader />
// No props - displays "Signup" title and subtitle
```

### RegisterFooter

```javascript
<RegisterFooter
  onLoginPress={() => navigation.navigate('Login')} // function (required)
/>
```

### SubmitButton

```javascript
<SubmitButton
  onPress={handleSubmit} // function (required)
  loading={isLoading} // boolean (required)
  text="Submit" // string (optional, default: "Signup")
  disabled={false} // boolean (optional)
/>
```

## 🎣 Hook API Reference

### useRegisterForm

```javascript
const {
  formData,                    // Object with all form fields
  errors,                      // Object with validation errors
  isLoading,                   // Boolean - API call in progress
  isPasswordHidden,            // Boolean - password visibility
  isConfirmPasswordHidden,     // Boolean - confirm password visibility
  updateField,                 // Function(field, value) - update field
  validate,                    // Function() - validate form
  handleRegister,              // Function() - submit registration
  togglePasswordVisibility,    // Function() - toggle password
  toggleConfirmPasswordVisibility, // Function() - toggle confirm password
} = useRegisterForm();

// formData structure:
{
  name: '',
  username: '',
  email: '',
  mobile: '',
  nationality: null,
  selectedLanguages: [],
  password: '',
  confirmPassword: '',
}

// errors structure:
{
  name: 'Error message' or undefined,
  username: 'Error message' or undefined,
  // ... same for all fields
}

// handleRegister returns:
{
  success: boolean,
  data: object,        // if success
  error: string,       // if failure
  errorType: string,   // 'username_exists', 'email_exists', 'unknown'
}
```

### useCountries

```javascript
const {
  countries, // Array of {label, value}
  loading, // Boolean
  error, // String or null
} = useCountries();
```

### useLanguages

```javascript
const {
  languages, // Array of {label, value}
  loading, // Boolean
  error, // String or null
} = useLanguages();
```

## ✅ Validation Schema

### Using Joi Schema

```javascript
import { registerSchema } from '../validation/registerSchema';

// Validate entire form
const { error } = registerSchema.validate(formData, { abortEarly: false });

// Validate single field
const { error } = registerSchema.validate(
  { name: 'John' },
  { abortEarly: false },
);

// Get all errors
if (error) {
  error.details.forEach(detail => {
    console.log(detail.path[0], detail.message);
  });
}
```

### Password Criteria

```javascript
import { passwordCriteria } from '../validation/registerSchema';

passwordCriteria.forEach(rule => {
  const passed = rule.test(password);
  console.log(rule.label, passed);
});
```

## 🛠️ Utility Functions

### getSelectedLanguagesText

```javascript
import { getSelectedLanguagesText } from '../utils/registerHelpers';

const displayText = getSelectedLanguagesText(
  ['lang1', 'lang2'], // selectedLanguages array
  languages, // all languages array
);
// Returns: "English, Spanish" or "Select Speaking Languages"
```

### getErrorModalData

```javascript
import { getErrorModalData } from '../utils/registerHelpers';

const modalData = getErrorModalData('username_exists');
// Returns: { heading: '...', subheading: '...' }

// Error types:
// - 'username_exists'
// - 'email_exists'
// - 'unknown'
```

## 📝 Common Patterns

### Basic Form Setup

```javascript
import React from 'react';
import { View } from 'react-native';
import { FormInput, ErrorText, SubmitButton } from '../components/register';
import { useRegisterForm } from '../hooks/useRegisterForm';

const MyForm = () => {
  const { formData, errors, updateField, handleRegister, isLoading } =
    useRegisterForm();

  return (
    <View>
      <FormInput
        placeholder="Name"
        value={formData.name}
        onChangeText={value => updateField('name', value)}
      />
      <ErrorText message={errors.name} />

      <SubmitButton onPress={handleRegister} loading={isLoading} />
    </View>
  );
};
```

### With Dropdowns

```javascript
import { DropdownField } from '../components/register';
import { useCountries } from '../hooks/useDropdownData';

const MyForm = () => {
  const { countries, loading } = useCountries();
  const [selected, setSelected] = useState(null);

  return (
    <DropdownField
      data={countries}
      value={selected}
      onChange={item => setSelected(item.value)}
      placeholder="Select Country"
      loading={loading}
      loadingText="Loading countries..."
    />
  );
};
```

### Custom Validation

```javascript
import { registerSchema } from '../validation/registerSchema';

const validateCustom = data => {
  const { error } = registerSchema.validate(data, { abortEarly: false });

  if (error) {
    const errors = {};
    error.details.forEach(detail => {
      errors[detail.path[0]] = detail.message;
    });
    return { valid: false, errors };
  }

  return { valid: true, errors: {} };
};
```

## 🎨 Styling

### Override Component Styles

```javascript
import { StyleSheet } from 'react-native';

const customStyles = StyleSheet.create({
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
  },
});

<FormInput
  style={customStyles.input}
  // ...other props
/>;
```

### Consistent Theme

All components use:

- Border color: `#ccc`
- Border width: `0.7`
- Border radius: `6`
- Height: `50`
- Font family: `fonts.PoppinsRegular`
- Placeholder color: `#999`
- Text color: `#000`

## 🐛 Debugging

### Check Form State

```javascript
const { formData, errors } = useRegisterForm();

console.log('Form Data:', formData);
console.log('Errors:', errors);
```

### Check Validation

```javascript
import { registerSchema } from '../validation/registerSchema';

const { error } = registerSchema.validate(formData, { abortEarly: false });
console.log('Validation Error:', error);
```

### Check API Response

```javascript
const result = await handleRegister();
console.log('API Result:', result);
```

## ⚡ Performance Tips

1. **Memoize callbacks** when passing to components

```javascript
const handleChange = useCallback(value => {
  updateField('name', value);
}, []);
```

2. **Debounce validation** for better UX

```javascript
import { debounce } from 'lodash';

const debouncedValidate = debounce(validate, 300);
```

3. **Lazy load dropdowns** only when needed

```javascript
const [shouldLoadCountries, setShouldLoadCountries] = useState(false);

// Load only when dropdown is focused
```

## 📚 Additional Resources

- Joi Documentation: https://joi.dev/
- React Native Docs: https://reactnative.dev/
- React Hooks: https://react.dev/reference/react

## 💡 Tips

1. Always clear errors when user starts typing
2. Use `abortEarly: false` for all validation errors at once
3. Keep validation messages user-friendly
4. Test on both iOS and Android
5. Handle loading states properly
6. Provide clear error messages
