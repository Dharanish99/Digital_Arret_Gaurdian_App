// components/StatusPill.js — Reusable status indicator pill

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, TYPE, R, S } from '../constants';

export default function StatusPill({ label, color = COLORS.emerald, bgColor = COLORS.emeraldDim, borderColor = COLORS.borderEmerald }) {
  return (
    <View style={[styles.pill, { backgroundColor: bgColor, borderColor }]}>
      <Text style={[styles.label, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    borderWidth: 1,
    borderRadius: R.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  label: {
    ...TYPE.caption,
  },
});
