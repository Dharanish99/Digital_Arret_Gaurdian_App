// components/ShieldIcon.js — Pure View-based shield icon

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants';

export default function ShieldIcon({ size = 140, color = COLORS.emerald, strokeWidth = 2 }) {
  const innerSize = size * 0.85;
  const halfSize = innerSize / 2;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {/* Shield body using selective border radii */}
      <View
        style={[
          styles.shieldBody,
          {
            width: innerSize,
            height: innerSize,
            borderRadius: halfSize * 0.5,
            borderTopLeftRadius: halfSize * 0.5,
            borderTopRightRadius: halfSize * 0.5,
            borderBottomLeftRadius: halfSize * 0.15,
            borderBottomRightRadius: halfSize * 0.15,
            borderWidth: strokeWidth,
            borderColor: color,
          },
        ]}
      >
        {/* Inner horizontal line */}
        <View
          style={[
            styles.innerLine,
            {
              width: innerSize * 0.7,
              backgroundColor: color,
            },
          ]}
        />
        {/* Center G */}
        <Text style={[styles.glyph, { color, fontSize: size * 0.37 }]}>G</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldBody: {
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerLine: {
    position: 'absolute',
    height: 1,
    opacity: 0.3,
  },
  glyph: {
    fontWeight: '900',
  },
});
