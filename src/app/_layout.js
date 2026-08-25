import { Slot } from 'expo-router';
import { AuthProvider } from '../contexts/AutoContext';

export default function RootLayout() {
  return (
    <AuthProvider>
      <Slot />
    </AuthProvider>
  );
}