// components/TriggerBadge.js — Animated pill for detected coercion phrases

import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { COLORS, TYPE, R } from '../constants';

export default function TriggerBadge({ text, index = 0 }) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.timing(opacity, {
        toValue: 1,
        duration: 350,
        useNativeDriver: true,
      }).start();
    }, index * 200);

    return () => {
      clearTimeout(timer);
      opacity.stopAnimation();
    };
  }, [index]);

  return (
    <Animated.View style={[styles.badge, { opacity }]}>
      <Text style={styles.triangle}>{'▲ '}</Text>
      <Text style={styles.text}>{text}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.crimsonDeep,
    borderWidth: 1,
    borderColor: COLORS.borderCrimson,
    borderRadius: R.md,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  triangle: {
    color: COLORS.amber,
    fontSize: 10,
  },
  text: {
    ...TYPE.label,
    color: COLORS.alertRed,
  },
});
