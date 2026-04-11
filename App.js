// App.js — Guardian root state machine

import React, { useState } from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';

import { COLORS } from './constants';
import SetupScreen from './screens/SetupScreen';
import DashboardScreen from './screens/DashboardScreen';
import InterventionScreen from './screens/InterventionScreen';

export default function App() {
  const [appState, setAppState]       = useState('SETUP');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [analysisData, setAnalysisData] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  function handleComplete() {
    setAppState('PASSIVE');
  }

  function handleAnalysisStart() {
    setAppState('ANALYZING');
    setIsAnalyzing(true);
  }

  function handleAnalysisComplete(data) {
    setAnalysisData(data);
    setAppState('CRITICAL');
  }

  function handleReset() {
    setAppState('PASSIVE');
    setAnalysisData(null);
    setIsAnalyzing(false);
  }

  return (
    <SafeAreaView style={styles.root}>
      {appState === 'SETUP' && (
        <SetupScreen
          contactName={contactName}
          setContactName={setContactName}
          contactPhone={contactPhone}
          setContactPhone={setContactPhone}
          onComplete={handleComplete}
        />
      )}

      {(appState === 'PASSIVE' || appState === 'ANALYZING') && (
        <DashboardScreen
          contactName={contactName}
          contactPhone={contactPhone}
          appState={appState}
          isAnalyzing={isAnalyzing}
          setIsAnalyzing={setIsAnalyzing}
          onAnalysisComplete={handleAnalysisComplete}
          onAnalysisStart={handleAnalysisStart}
        />
      )}

      {appState === 'CRITICAL' && (
        <InterventionScreen
          analysisData={analysisData}
          onReset={handleReset}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.bgDeep,
  },
});
