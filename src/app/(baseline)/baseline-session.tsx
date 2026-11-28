import { baselineProtocol } from '@/constants/baselineProtocol';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BaselineSessionScreen() {
    const router = useRouter();

    const [stepIndex, setStepIndex] = useState(0);

    const currentStep = baselineProtocol[stepIndex];
    const totalSteps = baselineProtocol.length;

    const progress = ((stepIndex + 1) / totalSteps) * 100;

    function handleNext() {
        if (stepIndex < totalSteps - 1) {
            setStepIndex(stepIndex + 1);
        } else {
            router.push('/baseline-complete');
        }
    }

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>

                <Text style={styles.subtitle}>Baseline session</Text>

                <Text style={styles.stepCounter}>
                    Step {stepIndex + 1} of {totalSteps}
                </Text>

                <View style={styles.progressBar}>
                    <View
                        style={[
                            styles.progressFill,
                            { width: `${progress}%` }
                        ]}
                    />
                </View>

                <Text style={styles.title}>
                    {currentStep.title}
                </Text>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Instructions</Text>

                    <Text style={styles.description}>
                        {currentStep.instruction}
                    </Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Test details</Text>

                    <Text style={styles.description}>
                        Target duration: {currentStep.durationSeconds} seconds
                    </Text>

                    {currentStep.weightKg !== undefined && (
                        <Text style={styles.description}>
                            Weight: {currentStep.weightKg} kg
                        </Text>
                    )}

                    {currentStep.reps !== undefined && (
                        <Text style={styles.description}>
                            Repetitions: {currentStep.reps}
                        </Text>
                    )}

                    {currentStep.restSeconds > 0 && (
                        <Text style={styles.description}>
                            Rest afterwards: {currentStep.restSeconds} seconds
                        </Text>
                    )}
                </View>

                <Pressable
                    style={styles.button}
                    onPress={handleNext}
                >
                    <Text style={styles.buttonText}>
                        {stepIndex === totalSteps - 1
                            ? 'Finish session'
                            : 'Next step'}
                    </Text>
                </Pressable>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    content: {
        padding: 24,
        width: '100%',
        maxWidth: 450,
        alignSelf: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: '#666666',
        marginTop: 16,
    },
    stepCounter: {
        fontSize: 14,
        color: '#3659E3',
        fontWeight: '600',
        marginTop: 8,
        marginBottom: 12,
    },
    progressBar: {
        height: 8,
        backgroundColor: '#DDDDDD',
        borderRadius: 4,
        overflow: 'hidden',
        marginBottom: 28,
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#3659E3',
        borderRadius: 4,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#222222',
        marginBottom: 24,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#222222',
        marginBottom: 12,
    },
    description: {
        fontSize: 16,
        color: '#666666',
        lineHeight: 24,
        marginBottom: 4,
    },
    button: {
        backgroundColor: '#3659E3',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        marginTop: 16,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});