import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import react from 'react';
import AppTab from'./AppTab'


export default function App() {
  return (
    <>
      <AppTab/>
      <StatusBar style="light" />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#890e85',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
