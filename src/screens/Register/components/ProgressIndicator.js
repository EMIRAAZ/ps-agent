import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Text } from 'react-native';

const ProgressBar = ({ isActive, isCompleted }) => {
    // 0 = Inactive, 1 = Active/Completed
    const animValue = useRef(new Animated.Value(isActive || isCompleted ? 1 : 0)).current;

    useEffect(() => {
        Animated.timing(animValue, {
            toValue: isActive || isCompleted ? 1 : 0,
            duration: 300,
            useNativeDriver: false, // backgroundColor doesn't support native driver
        }).start();
    }, [isActive, isCompleted, animValue]);

    const backgroundColor = animValue.interpolate({
        inputRange: [0, 1],
        outputRange: ['#E0E0E0', '#000000'] // Gray to Black
    });

    // Optional: Animate scale slightly for active step?
    // Let's keep it simple as requested "not rich". Just smooth color.

    return (
        <Animated.View
            style={[
                styles.progressBar,
                { backgroundColor }
            ]}
        />
    );
};

const ProgressIndicator = ({ steps, currentStep }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.stepText}>Step {currentStep + 1} of {steps.length}</Text>
            <View style={styles.progressContainer}>
                {steps.map((step, index) => (
                    <ProgressBar
                        key={step.id}
                        isActive={index === currentStep}
                        isCompleted={index < currentStep}
                    />
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 12,
        marginBottom: 12,
    },
    stepText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666',
        marginBottom: 8,
    },
    progressContainer: {
        flexDirection: 'row',
        gap: 8,
        height: 6,
    },
    progressBar: {
        flex: 1,
        height: 4,
        borderRadius: 2,
    },
});

export default ProgressIndicator;
