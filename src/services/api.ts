const API_URL = 'http://localhost:5000';
const DEMO_MODE = true;

// Types

export type ProfileData = {
    name: string;
    age: number;
    height: number;
    weight: number;
    fitnessLevel: 'Beginner' | 'Intermediate';
};

export type SensorStatus = {
    emgConnected: boolean;
    imuConnected: boolean;
};

export type RecordingResult = {
    quality: 'OK' | 'redo';
    duration: number;
    files: string[];
};

// Simulated delay

function delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Create user profile

export async function createProfile(profile: ProfileData) {
    if (DEMO_MODE) {
        await delay(500);

        console.log('Profile created:', profile);

        return {
            user_id: 'U01',
        };
    }

    throw new Error('Backend not connected yet.');
}

// Connect sensors

export async function connectSensors(): Promise<SensorStatus> {
    if (DEMO_MODE) {
        await delay(1500);

        return {
            emgConnected: true,
            imuConnected: true,
        };
    }

    const response = await fetch(`${API_URL}/api/connect`, {
        method: 'POST',
    });

    if (!response.ok) {
        throw new Error('Could not connect sensors.');
    }

    return await response.json();
}

// Create baseline session

export async function createSession(userId: string) {
    if (DEMO_MODE) {
        await delay(500);

        const sessionId = `${userId}_${Date.now()}`;

        console.log('Session created:', sessionId);

        return {
            session_id: sessionId,
        };
    }

    throw new Error('Backend not connected yet.');
}

// Start recording

let activeStep: string | null = null;
let recordingStartTime = 0;

export async function startRecording(
    sessionId: string,
    stepId: string
) {
    if (DEMO_MODE) {
        await delay(500);

        activeStep = stepId;
        recordingStartTime = Date.now();

        console.log('Recording started:', sessionId, stepId);

        return {
            success: true,
            start_time: recordingStartTime,
        };
    }

    throw new Error('Backend not connected yet.');
}

// Stop recording

export async function stopRecording(): Promise<RecordingResult> {
    if (DEMO_MODE) {
        if (activeStep === null) {
            throw new Error('No active recording.');
        }

        const duration =
            (Date.now() - recordingStartTime) / 1000;

        await delay(500);

        const files = [
            `${activeStep}_emg.csv`,
            `${activeStep}_imu.csv`,
        ];

        activeStep = null;

        return {
            quality: 'OK',
            duration: duration,
            files: files,
        };
    }

    throw new Error('Backend not connected yet.');
}