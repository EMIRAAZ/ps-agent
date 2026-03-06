import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    StatusBar,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Dimensions,
    Animated,
    UIManager,
    Keyboard,
    Alert,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { loginUser } from '../../redux/slices/AuthSlice';

// Hooks
import { useRegisterForm } from '../../hooks/useRegisterForm';
import { useCountries } from '../../hooks/useCountries';
import { useLanguages } from '../../hooks/useLanguages';
import { fonts } from '../../../styles/fonts';

// Local Components
import InvalidInput from '../../components/popups/InvalidInput';
import ProgressIndicator from './components/ProgressIndicator';
import RegisterFooter from './components/RegisterFooter';
import Step1Personal from './components/Step1Personal';
import Step2Contact from './components/Step2Contact';
import Step2Details from './components/Step2Details';
import Step3Security from './components/Step3Security';

// Enable LayoutAnimation for Android
if (Platform.OS === 'android') {
    if (UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
    }
}

const { width } = Dimensions.get('window');
const MAX_WIDTH = 480;
const contentWidth = Math.min(width, MAX_WIDTH);

const RegisterScreen = () => {
    const navigation = useNavigation();
    const dispatch = useDispatch();

    // Form State
    const {
        formData,
        errors,
        isLoading,
        isPasswordHidden,
        isConfirmPasswordHidden,
        updateField,
        handleRegister,
        validateSteps,
        togglePasswordVisibility,
        toggleConfirmPasswordVisibility,
    } = useRegisterForm();

    const { countries, loading: countriesLoading } = useCountries();
    const { languages, loading: languagesLoading, getSelectedLanguagesText } = useLanguages();

    // Navigation State
    const [currentStep, setCurrentStep] = useState(0);
    const slideAnim = useRef(new Animated.Value(0)).current;
    const [showInvalid, setShowInvalid] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [termsAccepted, setTermsAccepted] = useState(false);
    const [termsError, setTermsError] = useState(false);
    const scrollViewRef = useRef(null);

    // Steps Configuration
    const steps = [
        { id: 0, title: 'Personal Info', fields: ['name', 'username'] },
        { id: 1, title: 'Contact Info', fields: ['email', 'number'] },
        { id: 2, title: 'Details', fields: ['country', 'languages'] },
        { id: 3, title: 'Security', fields: ['password', 'confirmPassword'] },
    ];

    // Navigation Handlers
    const handleNext = () => {
        Keyboard.dismiss();
        const fieldsToValidate = steps[currentStep].fields;
        const isValid = validateSteps(fieldsToValidate);

        if (isValid) {
            if (currentStep < steps.length - 1) {
                const nextStep = currentStep + 1;
                setCurrentStep(nextStep);
                Animated.timing(slideAnim, {
                    toValue: nextStep,
                    duration: 300,
                    useNativeDriver: true,
                }).start();
            } else {
                onSubmit();
            }
        }
    };

    const handleBack = () => {
        Keyboard.dismiss();
        if (currentStep > 0) {
            const prevStep = currentStep - 1;
            setCurrentStep(prevStep);
            Animated.timing(slideAnim, {
                toValue: prevStep,
                duration: 300,
                useNativeDriver: true,
            }).start();
        } else {
            navigation.goBack();
        }
    };

    const handleTermsToggle = () => {
        setTermsAccepted(!termsAccepted);
        if (!termsAccepted) {
            setTermsError(false);
        }
    };

    const onSubmit = async () => {
        if (!termsAccepted) {
            setTermsError(true);
            // Scroll to bottom to show terms checkbox
            scrollViewRef.current?.scrollToEnd({ animated: true });
            return;
        }

        const result = await handleRegister();
        if (result.success) {
            Alert.alert(
                'Success',
                'Registration successful! Please login.',
                [
                    {
                        text: 'OK',
                        onPress: () => navigation.navigate('Login')
                    }
                ]
            );
        } else {
            setErrorMessage(result.error);
            setShowInvalid(true);
        }
    };

    // Check if current step is valid (all fields filled)
    const isCurrentStepValid = () => {
        const currentFields = steps[currentStep].fields;
        return currentFields.every(field => {
            const value = formData[field];
            if (Array.isArray(value)) return value.length > 0;
            return value && value.trim().length > 0;
        });
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#fff" />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={styles.keyboardAvoidingView}
            >
                {/* Main Wrapper with Max Width Constraint */}
                <View style={styles.mainWrapper}>
                    <ScrollView
                        ref={scrollViewRef}
                        contentContainerStyle={styles.scrollContent}
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}
                        style={{ flex: 1 }}
                    >
                        {/* Header / Animation */}
                        {/* Header Spacer */}
                        <View style={styles.headerSpacer} />

                        {/* Content Container */}
                        <View style={styles.formSection}>
                            <ProgressIndicator steps={steps} currentStep={currentStep} />

                            <View style={styles.titleContainer}>
                                <Text style={styles.stepTitle}>{steps[currentStep].title}</Text>
                            </View>

                            <View style={[styles.stepsWrapper, { width: contentWidth }]}>
                                <Animated.View
                                    style={[
                                        styles.stepsContainer,
                                        {
                                            width: contentWidth * 4,
                                            transform: [
                                                {
                                                    translateX: slideAnim.interpolate({
                                                        inputRange: [0, 1, 2, 3],
                                                        outputRange: [0, -contentWidth, -contentWidth * 2, -contentWidth * 3],
                                                    }),
                                                },
                                            ],
                                        },
                                    ]}
                                >
                                    <View style={{ width: contentWidth }}>
                                        <Step1Personal
                                            formData={formData}
                                            updateField={updateField}
                                            errors={errors}
                                            onLoginPress={() => navigation.navigate('Login')}
                                        />
                                    </View>
                                    <View style={{ width: contentWidth }}>
                                        <Step2Contact
                                            formData={formData}
                                            updateField={updateField}
                                            errors={errors}
                                        />
                                    </View>
                                    <View style={{ width: contentWidth }}>
                                        <Step2Details
                                            formData={formData}
                                            updateField={updateField}
                                            errors={errors}
                                            countries={countries}
                                            countriesLoading={countriesLoading}
                                            languages={languages}
                                            languagesLoading={languagesLoading}
                                            getSelectedLanguagesText={getSelectedLanguagesText}
                                        />
                                    </View>
                                    <View style={{ width: contentWidth }}>
                                        <Step3Security
                                            formData={formData}
                                            updateField={updateField}
                                            errors={errors}
                                            onSubmit={onSubmit}
                                            isPasswordHidden={isPasswordHidden}
                                            togglePasswordVisibility={togglePasswordVisibility}
                                            isConfirmPasswordHidden={isConfirmPasswordHidden}
                                            toggleConfirmPasswordVisibility={toggleConfirmPasswordVisibility}
                                            termsAccepted={termsAccepted}
                                            setTermsAccepted={handleTermsToggle}
                                            termsError={termsError}
                                        />
                                    </View>
                                </Animated.View>
                            </View>
                        </View>

                        {/* Footer Pushed to Bottom of content */}
                        <View style={styles.footerContainer}>
                            <RegisterFooter
                                currentStep={currentStep}
                                totalSteps={steps.length}
                                handleBack={handleBack}
                                handleNext={handleNext}
                                isLoading={isLoading}
                                disabled={!isCurrentStepValid()}
                            />
                        </View>
                    </ScrollView>
                </View>
            </KeyboardAvoidingView >

            <InvalidInput
                visible={showInvalid}
                onClose={() => setShowInvalid(false)}
                heading="Registration Failed"
                subheading={errorMessage}
            />
        </View >
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollContent: {
        flexGrow: 1,
        paddingBottom: 20,
    },
    keyboardAvoidingView: {
        flex: 1,
    },
    mainWrapper: {
        width: '100%',
        flex: 1,
        maxWidth: 480,       // Stick to max width
        alignSelf: 'center', // Center on screen
    },
    formSection: {
        flex: 1,
        // Ensure form takes available space but doesn't force footer off screen unnecessarily
    },
    headerSpacer: {
        height: 60,
    },
    titleContainer: {
        // marginBottom: 20,
        marginTop: 10,
    },
    stepTitle: {
        fontFamily: fonts.PoppinsSemiBold,
        fontSize: 24,
        color: '#000',
        paddingHorizontal: 12,
    },
    stepsWrapper: {
        overflow: 'hidden',
        flex: 1,
    },
    stepsContainer: {
        flexDirection: 'row',
        flex: 1,
    },
    footerContainer: {
        marginTop: 12,
        // marginBottom: 20,
        width: '100%',
    },
});

export default RegisterScreen;
