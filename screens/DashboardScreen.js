// screens/DashboardScreen.js — Passive Monitoring with hidden demo trigger

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  ActivityIndicator,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Audio } from 'expo-av';
import { Asset } from 'expo-asset';
import { StatusBar } from 'expo-status-bar';
import { runAnalysisWithFallback } from '../webhook';
import ShieldIcon from '../components/ShieldIcon';
import {
  COLORS, TYPE, S, R, CARD_PADDING, SCREEN_PADDING_H,
} from '../constants';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

export default function DashboardScreen({
  contactName,
  contactPhone,
  isAnalyzing,
  setIsAnalyzing,
  onAnalysisComplete,
}) {
  // ── Clock ──
  const [clockStr, setClockStr] = useState('');
  useEffect(() => {
    function updateClock() {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      setClockStr(`${hh}:${mm}`);
    }
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  // ── Active timer ──
  const [activeSeconds, setActiveSeconds] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActiveSeconds(s => s + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const timerStr = `${String(Math.floor(activeSeconds / 60)).padStart(2, '0')}:${String(activeSeconds % 60).padStart(2, '0')}`;

  // ── Pulse animation ──
  const pulseAnim = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 0.3, duration: 1000, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1,   duration: 1000, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => {
      loop.stop();
      pulseAnim.stopAnimation();
    };
  }, []);

  // ── Analyzing overlay state ──
  const [stepsVisible, setStepsVisible] = useState([false, false, false]);
  const confidenceAnim = useRef(new Animated.Value(0)).current;
  const stepTimers = useRef([]);

  // ── Audio ref ──
  const soundRef = useRef(null);
  useEffect(() => {
    return () => {
      soundRef.current?.unloadAsync();
    };
  }, []);

  // ── When analyzing starts, kick off overlay animations ──
  useEffect(() => {
    if (isAnalyzing) {
      // Reset steps
      setStepsVisible([false, false, false]);
      confidenceAnim.setValue(0);

      // Stagger steps
      const delays = [0, 900, 1800];
      stepTimers.current = delays.map((delay, i) =>
        setTimeout(() => {
          setStepsVisible(prev => {
            const next = [...prev];
            next[i] = true;
            return next;
          });
        }, delay)
      );

      // Confidence bar
      Animated.timing(confidenceAnim, {
        toValue: 94,
        duration: 2500,
        useNativeDriver: false,
      }).start();
    } else {
      stepTimers.current.forEach(t => clearTimeout(t));
      confidenceAnim.stopAnimation();
      confidenceAnim.setValue(0);
    }

    return () => {
      stepTimers.current.forEach(t => clearTimeout(t));
    };
  }, [isAnalyzing]);

  // ── Demo trigger ──
  async function runDemoSimulation() {
    if (isAnalyzing) return;
    setIsAnalyzing(true);

    // Play audio
    try {
      const { sound } = await Audio.Sound.createAsync(
        require('../assets/scam_clip.mp3'),
        { shouldPlay: true, volume: 1.0 }
      );
      soundRef.current = sound;
    } catch (e) {
      console.warn('Audio playback failed:', e.message);
    }

    // Webhook (or mock)
    let audioUri = '';
    try {
      audioUri = Asset.fromModule(require('../assets/scam_clip.mp3')).uri;
    } catch (_) {}

    const result = await runAnalysisWithFallback(audioUri);

    if (result?.analysis?.threat_level === 'CRITICAL') {
      onAnalysisComplete(result);
    } else {
      setIsAnalyzing(false);
    }
  }

  const STEPS = [
    '● Audio fingerprint extracted',
    '● Pattern matching in progress...',
    '● Cross-referencing threat database...',
  ];

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      {/* ── Status bar row ── */}
      <View style={styles.statusRow}>
        <Text style={styles.statusLeft}>GUARDIAN</Text>
        <Text style={styles.clockText}>{clockStr}</Text>
      </View>

      {/* ── Shield section ── */}
      <View style={styles.shieldSection}>
        <ShieldIcon size={160} color={COLORS.emerald} strokeWidth={2} />
        <Text style={styles.systemActive}>System Active</Text>
        <Text style={styles.systemSub}>Monitoring acoustic environment</Text>

        {/* Pulse indicator */}
        <View style={styles.pulseRow}>
          <Animated.View style={[styles.pulseDot, { opacity: pulseAnim }]} />
          <Text style={styles.pulseText}>Live · No threats detected</Text>
        </View>
      </View>

      {/* ── Stats row ── */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{timerStr}</Text>
          <Text style={styles.statLabel}>Active</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Threats</Text>
        </View>
        <View style={[styles.statCard, styles.statCardLast]}>
          <Text style={[styles.statNumber, { color: COLORS.emerald }]}>HIGH</Text>
          <Text style={styles.statLabel}>Shield</Text>
        </View>
      </View>

      {/* ── Trusted contact card (HIDDEN DEMO TRIGGER) ── */}
      <TouchableOpacity
        style={styles.contactCard}
        onPress={runDemoSimulation}
        activeOpacity={1}
        accessible
        accessibilityLabel="Trusted contact status"
        accessibilityRole="button"
      >
        {/* Top row */}
        <View style={styles.contactTopRow}>
          <View style={styles.contactStatusLeft}>
            <View style={styles.statusDot} />
            <Text style={styles.activeText}>ACTIVE</Text>
          </View>
        </View>

        {/* Contact info */}
        <View style={styles.contactInfo}>
          <Text style={styles.contactLabel}>Trusted Contact</Text>
          <Text style={styles.contactName}>{contactName || '—'}</Text>
          <Text style={styles.contactPhone}>{contactPhone || '—'}</Text>
        </View>

        {/* Bottom row */}
        <View style={styles.contactBottomRow}>
          <Text style={styles.alertStatusLabel}>Alert status</Text>
          <View style={styles.readyPill}>
            <Text style={styles.readyText}>Ready</Text>
          </View>
        </View>
      </TouchableOpacity>

      {/* ── Analyzing overlay ── */}
      {isAnalyzing && (
        <View style={styles.overlay} pointerEvents="box-only">
          <ActivityIndicator size="large" color={COLORS.emerald} />

          <View style={styles.overlayTextBox}>
            <Text style={styles.overlayTitle}>Analyzing Acoustic Environment</Text>
            <Text style={styles.overlaySub}>AI processing active · Do not close app</Text>
          </View>

          <View style={styles.stepsBox}>
            {STEPS.map((step, i) =>
              stepsVisible[i] ? (
                <View key={i} style={styles.stepRow}>
                  <View style={styles.stepDot} />
                  <Text style={styles.stepText}>{step}</Text>
                </View>
              ) : null
            )}
          </View>

          {/* Confidence meter */}
          <View style={styles.confidenceBox}>
            <Text style={styles.confidenceLabel}>Detection Confidence</Text>
            <View style={styles.confidenceTrack}>
              <Animated.View
                style={[
                  styles.confidenceFill,
                  {
                    width: confidenceAnim.interpolate({
                      inputRange: [0, 100],
                      outputRange: ['0%', '100%'],
                    }),
                  },
                ]}
              />
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.bgDark,
  },

  // Status bar
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SCREEN_PADDING_H,
    paddingTop: 20,
    marginBottom: 12,
  },
  statusLeft: {
    ...TYPE.caption,
    color: COLORS.textMuted,
    letterSpacing: 2,
  },
  clockText: {
    ...TYPE.mono,
    color: COLORS.textSecondary,
  },

  // Shield section
  shieldSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  systemActive: {
    ...TYPE.title,
    color: COLORS.textPrimary,
    marginTop: 28,
  },
  systemSub: {
    ...TYPE.body,
    color: COLORS.textSecondary,
    marginTop: 6,
  },
  pulseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.emerald,
    marginRight: 8,
  },
  pulseText: {
    ...TYPE.label,
    color: COLORS.textSecondary,
  },

  // Stats row
  statsRow: {
    flexDirection: 'row',
    marginTop: 40,
    paddingHorizontal: SCREEN_PADDING_H,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.bgCard,
    borderRadius: R.md,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  statCardLast: {},
  statNumber: {
    ...TYPE.heading,
    color: COLORS.textPrimary,
  },
  statLabel: {
    ...TYPE.caption,
    color: COLORS.textMuted,
    marginTop: 4,
  },

  // Trusted contact card
  contactCard: {
    marginTop: 'auto',
    marginHorizontal: SCREEN_PADDING_H,
    marginBottom: 32,
    backgroundColor: COLORS.bgCard,
    borderRadius: R.lg,
    padding: CARD_PADDING,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  contactTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  contactStatusLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.emerald,
    marginRight: 8,
  },
  activeText: {
    ...TYPE.caption,
    color: COLORS.emerald,
    letterSpacing: 1.5,
  },
  contactInfo: {
    marginTop: 10,
  },
  contactLabel: {
    ...TYPE.label,
    color: COLORS.textMuted,
  },
  contactName: {
    ...TYPE.heading,
    color: COLORS.textPrimary,
    marginTop: 3,
  },
  contactPhone: {
    ...TYPE.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  contactBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 12,
  },
  alertStatusLabel: {
    ...TYPE.caption,
    color: COLORS.textMuted,
  },
  readyPill: {
    backgroundColor: COLORS.emeraldDim,
    borderWidth: 1,
    borderColor: COLORS.borderEmerald,
    borderRadius: R.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  readyText: {
    ...TYPE.caption,
    color: COLORS.emerald,
  },

  // Analyzing overlay
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(7, 11, 20, 0.97)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
    paddingHorizontal: 40,
  },
  overlayTextBox: {
    marginTop: 28,
    alignItems: 'center',
  },
  overlayTitle: {
    ...TYPE.heading,
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  overlaySub: {
    ...TYPE.body,
    color: COLORS.textSecondary,
    marginTop: 10,
    textAlign: 'center',
  },
  stepsBox: {
    marginTop: 32,
    alignSelf: 'stretch',
    gap: 12,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.emerald,
    marginRight: 10,
  },
  stepText: {
    ...TYPE.label,
    color: COLORS.textSecondary,
  },
  confidenceBox: {
    marginTop: 28,
    alignSelf: 'stretch',
  },
  confidenceLabel: {
    ...TYPE.caption,
    color: COLORS.textMuted,
    marginBottom: 8,
  },
  confidenceTrack: {
    width: '100%',
    height: 6,
    backgroundColor: COLORS.bgCard,
    borderRadius: R.pill,
    overflow: 'hidden',
  },
  confidenceFill: {
    height: 6,
    backgroundColor: COLORS.emerald,
    borderRadius: R.pill,
  },
});
