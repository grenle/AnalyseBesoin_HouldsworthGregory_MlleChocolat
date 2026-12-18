import { Stack } from "expo-router";

import { ScheduleProvider } from "@/schedule/ScheduleContext";
import { AuthProvider } from '../auth/AuthContext';

export default function RootLayout() {
    return (
        <AuthProvider>
            <ScheduleProvider>
                <Stack>
                    <Stack.Screen name="index" options={{ title: 'Home' }} />
                    <Stack.Screen name="daily" options={{ title: 'Daily' }} />
                    <Stack.Screen name="scheduleItem" options={{ title: 'Schedule Item'}} />
                </Stack>
            </ScheduleProvider>
        </AuthProvider>
    )
}
