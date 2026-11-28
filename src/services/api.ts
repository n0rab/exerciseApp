const API_URL = 'http://localhost:5000';

const DEMO_MODE = true;

export type SensorStatus = {
    emgConnected: boolean;
    imuConnected: boolean;
};

export async function connectSensors(): Promise<SensorStatus> {

    if (DEMO_MODE) {
        await new Promise(resolve => setTimeout(resolve, 1500));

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