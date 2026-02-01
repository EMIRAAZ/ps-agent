import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  TouchableWithoutFeedback,
  Animated,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';

// Hooks
import { useLoginForm } from '../hooks/useLoginForm';

// Common Components
import {
  FloatingLabelInput,
  FloatingLabelPasswordInput,
  ErrorText,
} from '../components/common';

// Services
import { login } from '../services/AuthService';
import { loginUser } from '../redux/slices/AuthSlice';

// Components
import InvalidInput from '../components/popups/InvalidInput';
import { fonts } from '../../styles/fonts';

// Reusable Animated Scale Button (Same as RegisterFooter)
const ScaleButton = ({ onPress, style, children, disabled }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.92,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  };

  return (
    <TouchableWithoutFeedback
      onPressIn={!disabled ? handlePressIn : undefined}
      onPressOut={!disabled ? handlePressOut : undefined}
      onPress={!disabled ? onPress : undefined}
    >
      <Animated.View style={[style, { transform: [{ scale: scaleAnim }] }]}>
        {children}
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

const LoginScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  // Custom hook
  const {
    formData,
    errors,
    isLoading,
    isPasswordHidden,
    updateField,
    handleLogin: validateAndPrepare,
    togglePasswordVisibility,
    isFormValid,
  } = useLoginForm();

  // Refs for keyboard navigation
  const passwordRef = useRef(null);

  // Modal state
  const [showInvalid, setShowInvalid] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState('');

  /**
   * Handle login button press
   */
  /**
   * Handle login button press
   */
  const onLoginPress = async () => {
    console.log('Login button pressed');
    const result = await validateAndPrepare();

    if (result.success) {
      console.log('Login success in LoginScreen');
      Alert.alert(
        'Success',
        'Login Successful!',
        [
          { text: 'OK', onPress: () => dispatch(loginUser({ user: result.data.user || result.data })) }
        ]
      );
    } else {
      console.log('Login failed:', result.error);
      if (result.error === 'Validation failed') return;

      setErrorMessage(result.error || 'Username or Password is Incorrect');
      setShowInvalid(true);
    }
  };

  /**
   * Navigate to register screen
   */
  const navigateToRegister = () => {
    navigation.navigate('Register');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardAvoidingView}
      >
        <View style={styles.mainWrapper}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            style={{ flex: 1 }}
          >
            {/* Header Spacer */}
            <View style={styles.headerSpacer} />

            {/* Header */}
            <Text style={styles.title}>Login</Text>
            <Text style={styles.subtitle}>Please Log in to Continue</Text>

            <View style={styles.formSection}>
              {/* Username Input */}
              <FloatingLabelInput
                label="Username"
                placeholder="Enter your username"
                value={formData.username}
                onChangeText={(value) => updateField('username', value)}
                autoCapitalize="none"
                returnKeyType="next"
                onSubmitEditing={() => passwordRef.current?.focus()}
                blurOnSubmit={false}
                error={errors.username}
                showSuccess={!errors.username && formData.username.length >= 4}
              />
              <ErrorText message={errors.username} />

              {/* Password Input */}
              <FloatingLabelPasswordInput
                ref={passwordRef}
                label="Password"
                placeholder="Enter your password"
                value={formData.password}
                onChangeText={(value) => updateField('password', value)}
                isPasswordHidden={isPasswordHidden}
                onToggleVisibility={togglePasswordVisibility}
                returnKeyType="done"
                onSubmitEditing={onLoginPress}
                blurOnSubmit={true}
                error={errors.password}
                showSuccess={!errors.password && formData.password.length >= 8}
                showStrengthGlow={false}
              />
              <ErrorText message={errors.password} />

              {/* Login Button */}
              <View style={styles.inlineButtonContainer}>
                <ScaleButton
                  onPress={onLoginPress}
                  style={[
                    styles.continueButton,
                    (!isFormValid) ? styles.buttonDisabledState : null,
                    isLoading && styles.buttonDisabled,
                  ]}
                  disabled={isLoading || !isFormValid}
                >
                  {isLoading ? (
                    <ActivityIndicator color="#fff" size="small" />
                  ) : (
                    <Text style={[
                      styles.continueButtonText,
                      !isFormValid ? styles.continueButtonTextDisabled : null
                    ]}>
                      Login
                    </Text>
                  )}
                </ScaleButton>
              </View>

              {/* Signup Link */}
              <View style={styles.signupTextContainer}>
                <Text style={styles.signupTextNormal}>Don't Have An Account? </Text>
                <Text style={styles.signupTextLink} onPress={navigateToRegister}>
                  Signup
                </Text>
              </View>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>

      {/* Invalid Credentials Modal */}
      <InvalidInput
        visible={showInvalid}
        onClose={() => setShowInvalid(false)}
        heading="Login Failed"
        subheading={errorMessage}
      />
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  mainWrapper: {
    width: '100%',
    flex: 1,
    maxWidth: 480,
    alignSelf: 'center',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 12,
    paddingBottom: 20,
    justifyContent: 'center',
  },
  headerSpacer: {
    height: 0,
  },
  title: {
    fontSize: 28,
    fontFamily: fonts.PoppinsSemiBold,
    alignSelf: 'center',
    marginBottom: 2,
    color: '#000',
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 14,
    fontFamily: fonts.PoppinsRegular,
    color: '#666',
    alignSelf: 'center',
    marginBottom: 60,
  },
  formSection: {
    width: '100%',
  },
  signupTextContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 'auto', // Push to bottom if space permits within form section
    marginBottom: 20,
    paddingVertical: 10,
  },
  signupTextNormal: {
    color: '#999',
    fontFamily: fonts.PoppinsRegular,
    fontSize: 14,
  },
  signupTextLink: {
    color: '#000',
    fontFamily: fonts.PoppinsSemiBold,
    fontSize: 14,
    fontWeight: "700"
  },
  inlineButtonContainer: {
    marginTop: 30,
    marginBottom: 10,
  },
  // Button Styles similar to RegisterFooter
  continueButton: {
    width: '100%',
    backgroundColor: '#000',
    borderRadius: 30,
    height: 55,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonDisabledState: {
    backgroundColor: '#E5E7EB', // Light gray
    shadowOpacity: 0,
    elevation: 0,
  },
  continueButtonText: {
    fontFamily: fonts.PoppinsSemiBold,
    fontSize: 16,
    color: '#fff',
    letterSpacing: 0.5,
  },
  continueButtonTextDisabled: {
    color: '#9CA3AF', // Gray text
  },
});
