import { Slot, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

const RootLayout = () => {
  return (
    <Stack screenOptions={{
      headerStyle: { backgroundColor: 'yellow'},
      headerTintColor: 'blue'
    }}>
      <Stack.Screen name="index" options={{ title: 'Home' }} />
      <Stack.Screen name="login" options={{ title: 'About', headerShown: true }} />
    </Stack>
  )
}

export default RootLayout

const styles = StyleSheet.create({})