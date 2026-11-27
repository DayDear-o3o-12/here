import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { ScheduleScreen } from './src/screens/ScheduleScreen';

export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <ScheduleScreen />
    </>
  );
}