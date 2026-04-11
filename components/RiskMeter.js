// components/RiskMeter.js — Animated risk score bar with counting number

import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Animated, StyleSheet, Easing } from 'react-native';
import { COLORS, TYPE, R } from '../constants';

export default function RiskMeter({ score = 0, color = COLORS.crimson, animated: doAnimate = true }) {
  const barWidth = useRef(new Animated.Value(0)).current;
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    if (!doAnimate) {
      setDisplayScore(score);
      return;
    }

    // Count up the number
    let current = 0;
    const step = Math.ceil(score / 60);
    const interval = setInterval(() => {
      current = Math.min(current + step, score);
      setDisplayScore(current);
      if (current >= score) clearInterval(interval);
    }, 20);

    // Animate the bar
    Animated.timing(barWidth, {
      toValue: score,
      duration: 1400,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();

    return () => {
      clearInterval(interval);
      barWidth.stopAnimation();
    };
  }, [score, doAnimate]);

  const barColor = displayScore >= 75 ? COLORS.crimson : COLORS.amber;

  return (
    <View style={styles.container}>
      {/* Score number */}
      <View style={styles.scoreRow}>
        <Text style={styles.scoreNumber}>{displayScore}</Text>
        <Text style={styles.scoreMax}>/100</Text>
      </View>

      {/* Bar */}
      <View style={styles.barContainer}>
        <Animated.View
          style={[
            styles.barFill,
            {
              backgroundColor: barColor,
              width: barWidth.interpolate({
                inputRange: [0, 100],
                outputRange: ['0%', '100%'],
              }),
            },
          ]}
        />
      </View>
      <View style={styles.barLabels}>
        <Text style={styles.barLabel}>0</Text>
        <Text style={styles.barLabelCrit}>CRITICAL THRESHOLD: 75</Text>
        <Text style={styles.barLabel}>100</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 16,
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
  barContainer: {
    width: '100%',
    height: 8,
    backgroundColor: COLORS.bgCard,
    borderRadius: R.pill,
    overflow: 'hidden',
  },
  barFill: {
    height: 8,
    borderRadius: R.pill,
  },
  barLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  barLabel: {
    ...TYPE.caption,
    color: COLORS.textMuted,
  },
  barLabelCrit: {
    ...TYPE.caption,
    color: COLORS.crimson,
  },
});
