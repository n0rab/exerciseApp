import { useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BaselineAnalysisScreen() {

    const { sessionId } = useLocalSearchParams<{
        sessionId: string;
    }>();

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                gap: 20
            }}>
                <ActivityIndicator
                    size="large"
                    color="#3659E3"
                />

                <Text>Analysing your session...</Text>

                {__DEV__ && (
                    <Text>Session ID: {sessionId}</Text>
                )}
            </View>
        </SafeAreaView>
    );
}