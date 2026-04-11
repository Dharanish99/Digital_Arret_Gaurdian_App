// screens/InterventionScreen.js — Critical Alert Screen

import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Vibration,
  Animated,
  StyleSheet,
  Easing,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import TriggerBadge from '../components/TriggerBadge';
import {
  COLORS, TYPE, S, R,
  CARD_PADDING, SCREEN_PADDING_H,
} from '../constants';

export default function InterventionScreen({ analysisData, onReset }) {
  const analysis = analysisData?.analysis ?? {};
  const {
    risk_score = 88,
    confidence = 0.94,
    threat_type = 'Digital Arrest Fraud',
    triggers_detected = [],
    language_detected = 'Hindi',
  } = analysis;

  // ── Timestamp ──
  const [timestamp, setTimestamp] = useState('');
  useEffect(() => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    setTimestamp(`${hh}:${mm}:${ss}`);
  }, []);

  // ── Animated score counter ──
  const [displayScore, setDisplayScore] = useState(0);
  const scoreIntervalRef = useRef(null);

  // ── Animated risk bar ──
  const riskBarAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Vibration
    Vibration.vibrate([0, 600, 200, 600, 200, 800], true);

    // Score counter
    let current = 0;
    const step = 1;
    const totalSteps = Math.max(risk_score, 1);
    const intervalMs = Math.round(1200 / totalSteps);
    scoreIntervalRef.current = setInterval(() => {
      current += step;
      setDisplayScore(Math.min(current, risk_score));
      if (current >= risk_score) clearInterval(scoreIntervalRef.current);
    }, intervalMs);

    // Risk bar
    Animated.timing(riskBarAnim, {
      toValue: risk_score,
      duration: 1400,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();

    return () => {
      Vibration.cancel();
      clearInterval(scoreIntervalRef.current);
      riskBarAnim.stopAnimation();
    };
  }, []);

  function handleReset() {
    Vibration.cancel();
    clearInterval(scoreIntervalRef.current);
    riskBarAnim.stopAnimation();
    onReset();
  }

  const barColor = risk_score >= 75 ? COLORS.crimson : COLORS.amber;

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

        {/* ── Top alert header ── */}
        <View style={styles.headerRow}>
          <View style={styles.threatBadge}>
            <Text style={styles.threatBadgeText}>THREAT DETECTED</Text>
          </View>
          <Text style={styles.timestamp}>{timestamp}</Text>
        </View>

        {/* Warning + headline */}
        <View style={styles.headlineRow}>
          <Text style={styles.triangleIcon}>▲</Text>
          <Text style={styles.alarmText}>STOP. DO NOT TRANSFER FUNDS.</Text>
        </View>
        <Text style={styles.alarmSub}>High-Probability Digital Arrest Fraud Detected</Text>

        {/* Crimson divider */}
        <View style={styles.crimsonDivider} />

        {/* ── Risk score card ── */}
        <View style={styles.riskCard}>
          <View style={styles.riskCardHeader}>
            <Text style={styles.riskCardLabel}>THREAT ANALYSIS</Text>
            <Text style={styles.confidenceText}>
              {Math.round(confidence * 100)}% confidence
            </Text>
          </View>

          <View style={styles.scoreRow}>
            <Text style={styles.scoreNumber}>{displayScore}</Text>
            <Text style={styles.scoreMax}>/100</Text>
          </View>

          <View style={styles.riskBarContainer}>
            <Animated.View
              style={[
                styles.riskBarFill,
                {
                  backgroundColor: barColor,
                  width: riskBarAnim.interpolate({
                    inputRange: [0, 100],
                    outputRange: ['0%', '100%'],
                  }),
                },
              ]}
            />
          </View>
          <View style={styles.riskBarLabels}>
            <Text style={styles.riskBarLabelEnd}>0</Text>
            <Text style={styles.riskBarLabelCrit}>CRITICAL THRESHOLD: 75</Text>
            <Text style={styles.riskBarLabelEnd}>100</Text>
          </View>
        </View>

        {/* ── Threat type card ── */}
        <View style={styles.threatTypeCard}>
          <Text style={styles.classLabel}>Threat Classification</Text>
          <Text style={styles.threatTypeValue}>{threat_type}</Text>
          <Text style={styles.langText}>Language detected: {language_detected}</Text>
        </View>

        {/* ── Detected triggers ── */}
        <Text style={styles.triggersLabel}>COERCION MARKERS DETECTED</Text>
        <View style={styles.triggersWrap}>
          {triggers_detected.map((trigger, i) => (
            <TriggerBadge key={trigger} text={trigger} index={i} />
          ))}
        </View>

        {/* ── Action banner ── */}
        <View style={styles.actionBanner}>
          <View style={styles.exclamCircle}>
            <Text style={styles.exclamText}>!</Text>
          </View>
          <View style={styles.actionTextBox}>
            <Text style={styles.actionTitle}>Alert Dispatched</Text>
            <Text style={styles.actionSub}>
              Trusted contact is being called. Answer their call.
            </Text>
          </View>
        </View>

        {/* ── Educational card ── */}
        <View style={styles.educationCard}>
          <Text style={styles.educationTitle}>What is a Digital Arrest?</Text>
          <View style={styles.eduRow}>
            <View style={styles.eduSquare} />
            <Text style={styles.eduText}>
              Scammers impersonate law enforcement to create fake legal jeopardy
            </Text>
          </View>
          <View style={styles.eduRow}>
            <View style={styles.eduSquare} />
            <Text style={styles.eduText}>
              They demand immediate fund transfers under threat of 'digital arrest'
            </Text>
          </View>
          <View style={styles.eduRow}>
            <View style={styles.eduSquare} />
            <Text style={styles.eduText}>
              No legitimate authority ever demands money via phone
            </Text>
          </View>
        </View>

        {/* ── Reset button ── */}
        <TouchableOpacity
          style={styles.resetButton}
          onPress={handleReset}
          activeOpacity={0.7}
          accessible
          accessibilityLabel="I am safe, this was a false alarm"
          accessibilityRole="button"
        >
          <Text style={styles.resetLabel}>I am Safe — This was a False Alarm</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.bgCritical,
  },
  scroll: {
    flex: 1,
  },
  container: {
    paddingHorizontal: SCREEN_PADDING_H,
    paddingTop: 52,
    paddingBottom: 48,
  },

  // Header
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  threatBadge: {
    backgroundColor: COLORS.crimsonDeep,
    borderWidth: 1,
    borderColor: COLORS.borderCrimson,
    borderRadius: R.sm,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  threatBadgeText: {
    ...TYPE.caption,
    color: COLORS.alertRed,
    letterSpacing: 2,
  },
  timestamp: {
    ...TYPE.mono,
    color: COLORS.textMuted,
  },

  // Headline
  headlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 24,
    gap: 12,
  },
  triangleIcon: {
    fontSize: 28,
    color: COLORS.amber,
  },
  alarmText: {
    ...TYPE.alarm,
    color: COLORS.textInverse,
    flex: 1,
  },
  alarmSub: {
    ...TYPE.alarmSub,
    color: COLORS.textDanger,
    marginTop: 8,
  },

  // Divider
  crimsonDivider: {
    height: 1,
    backgroundColor: COLORS.crimson,
    marginVertical: 24,
    opacity: 0.6,
  },

  // Risk score card
  riskCard: {
    backgroundColor: COLORS.crimsonDeep,
    borderRadius: R.lg,
    padding: CARD_PADDING,
    borderWidth: 1.5,
    borderColor: COLORS.borderCrimson,
  },
  riskCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  riskCardLabel: {
    ...TYPE.caption,
    color: COLORS.textMuted,
    letterSpacing: 1.5,
  },
  confidenceText: {
    ...TYPE.mono,
    color: COLORS.alertRed,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginTop: 16,
  },
  scoreNumber: {
    fontSize: 64,
    fontWeight: '900',
    color: COLORS.alertRed,
    lineHeight: 70,
  },
  scoreMax: {
    fontSize: 20,
    color: COLORS.textMuted,
    alignSelf: 'flex-end',
    marginBottom: 8,
    marginLeft: 4,
  },
  riskBarContainer: {
    width: '100%',
    height: 8,
    backgroundColor: COLORS.bgCard,
    borderRadius: R.pill,
    overflow: 'hidden',
    marginTop: 16,
  },
  riskBarFill: {
    height: 8,
    borderRadius: R.pill,
  },
  riskBarLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  riskBarLabelEnd: {
    ...TYPE.caption,
    color: COLORS.textMuted,
  },
  riskBarLabelCrit: {
    ...TYPE.caption,
    color: COLORS.crimson,
  },

  // Threat type card
  threatTypeCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: R.lg,
    padding: CARD_PADDING,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginTop: 16,
  },
  classLabel: {
    ...TYPE.label,
    color: COLORS.textMuted,
  },
  threatTypeValue: {
    ...TYPE.heading,
    color: COLORS.textPrimary,
    marginTop: 6,
  },
  langText: {
    ...TYPE.body,
    color: COLORS.textSecondary,
    marginTop: 4,
  },

  // Triggers
  triggersLabel: {
    ...TYPE.caption,
    color: COLORS.textMuted,
    letterSpacing: 1.5,
    marginTop: 16,
    marginBottom: 12,
  },
  triggersWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  // Action banner
  actionBanner: {
    backgroundColor: COLORS.amberDim,
    borderWidth: 1.5,
    borderColor: COLORS.amber,
    borderRadius: R.lg,
    padding: CARD_PADDING,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 20,
  },
  exclamCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: COLORS.amber,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exclamText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.amber,
  },
  actionTextBox: {
    flex: 1,
  },
  actionTitle: {
    ...TYPE.heading,
    color: COLORS.textWarning,
  },
  actionSub: {
    ...TYPE.body,
    color: COLORS.textWarning,
    opacity: 0.8,
    marginTop: 4,
  },

  // Education card
  educationCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: R.lg,
    padding: CARD_PADDING,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginTop: 16,
  },
  educationTitle: {
    ...TYPE.label,
    color: COLORS.textSecondary,
    marginBottom: 12,
  },
  eduRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  eduSquare: {
    width: 6,
    height: 6,
    backgroundColor: COLORS.amber,
    borderRadius: 1,
    marginTop: 8,
    flexShrink: 0,
  },
  eduText: {
    ...TYPE.body,
    color: COLORS.textSecondary,
    flex: 1,
    marginLeft: 10,
  },

  // Reset button
  resetButton: {
    height: 52,
    width: '100%',
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    borderRadius: R.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 32,
  },
  resetLabel: {
    ...TYPE.label,
    color: COLORS.textMuted,
  },
});
