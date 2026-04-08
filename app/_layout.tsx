import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#0E1116' },
          headerTintColor: '#FFFFFF',
          contentStyle: { backgroundColor: '#0E1116' },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Savings' }} />
        <Stack.Screen name="kyc" options={{ title: 'Verify Identity' }} />
        <Stack.Screen name="bank-connect" options={{ title: 'Connect Bank' }} />
        <Stack.Screen name="rules" options={{ title: 'Smart Rules' }} />
        <Stack.Screen name="gamification" options={{ title: 'Your Progress' }} />
        <Stack.Screen name="subscription" options={{ title: 'Premium' }} />
      </Stack>
    </>
  );
}
