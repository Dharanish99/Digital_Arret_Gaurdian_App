// screens/SetupScreen.js — Onboarding / Trust Building

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  COLORS, TYPE, S, R,
  BUTTON_HEIGHT, INPUT_HEIGHT, CARD_PADDING, SCREEN_PADDING_H,
} from '../constants';

export default function SetupScreen({ contactName, setContactName, contactPhone, setContactPhone, onComplete }) {
  const [focusedField, setFocusedField] = useState(null);
  const [phoneError, setPhoneError] = useState('');

  const isButtonEnabled = contactName.trim() !== '' && contactPhone.trim() !== '';

  function handleComplete() {
    const digits = contactPhone.replace(/\D/g, '');
    if (digits.length < 10) {
      setPhoneError('Please enter a valid phone number (min 10 digits)');
      return;
    }
    setPhoneError('');
    onComplete();
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
    >
      <StatusBar style="light" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header badge ── */}
        <View style={styles.headerBadge}>
          <Text style={styles.badgeText}>● SECURE SETUP</Text>
        </View>

        {/* ── App title ── */}
        <Text style={styles.appName}>Guardian</Text>
        <Text style={styles.appDesc}>Digital Arrest Protection System</Text>

        {/* ── Divider ── */}
        <View style={styles.divider} />

        {/* ── Form ── */}
        <Text style={styles.inputLabel}>TRUSTED CONTACT NAME</Text>
        <TextInput
          style={[
            styles.input,
            focusedField === 'name' && styles.inputFocused,
          ]}
          value={contactName}
          onChangeText={setContactName}
          onFocus={() => setFocusedField('name')}
          onBlur={() => setFocusedField(null)}
          placeholder="e.g. Dad"
          placeholderTextColor={COLORS.textMuted}
          autoCapitalize="words"
          returnKeyType="next"
          accessible
          accessibilityLabel="Trusted contact name input"
        />

        <Text style={[styles.inputLabel, styles.inputLabelGap]}>PHONE NUMBER</Text>
        <TextInput
          style={[
            styles.input,
            focusedField === 'phone' && styles.inputFocused,
            phoneError ? styles.inputError : null,
          ]}
          value={contactPhone}
          onChangeText={text => {
            setContactPhone(text);
            if (phoneError) setPhoneError('');
          }}
          onFocus={() => setFocusedField('phone')}
          onBlur={() => setFocusedField(null)}
          placeholder="+91 98765 43210"
          placeholderTextColor={COLORS.textMuted}
          keyboardType="phone-pad"
          maxLength={16}
          returnKeyType="done"
          accessible
          accessibilityLabel="Phone number input"
        />
        {phoneError ? <Text style={styles.phoneError}>{phoneError}</Text> : null}

        {/* ── Info card ── */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <View style={styles.dot} />
            <Text style={styles.infoText}>Audio patterns analyzed locally on your device</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoRow}>
            <View style={styles.dot} />
            <Text style={styles.infoText}>Trusted contact alerted within seconds of detection</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoRow}>
            <View style={styles.dot} />
            <Text style={styles.infoText}>No data stored — analysis is ephemeral</Text>
          </View>
        </View>

        {/* ── Primary button ── */}
        <TouchableOpacity
          style={[styles.button, !isButtonEnabled && styles.buttonDisabled]}
          onPress={isButtonEnabled ? handleComplete : undefined}
          disabled={!isButtonEnabled}
          activeOpacity={0.8}
          accessible
          accessibilityLabel="Enable Guardian Protocol"
          accessibilityRole="button"
        >
          <Text style={[styles.buttonLabel, !isButtonEnabled && styles.buttonLabelDisabled]}>
            Enable Guardian Protocol
          </Text>
        </TouchableOpacity>
        <Text style={styles.buttonNote}>
          Your contact will receive an SMS if a threat is detected
        </Text>

        {/* ── Footer ── */}
        <Text style={styles.footer}>Secured by Guardian Protocol · v1.0</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: COLORS.bgDeep,
  },
  scroll: {
    flex: 1,
  },
  container: {
    paddingHorizontal: SCREEN_PADDING_H,
    paddingTop: 60,
    paddingBottom: 24,
  },

  // Header badge
  headerBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.emeraldDim,
    borderWidth: 1,
    borderColor: COLORS.borderEmerald,
    borderRadius: R.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 40,
  },
  badgeText: {
    fontSize: 11,
    color: COLORS.emerald,
    letterSpacing: 1.5,
    fontWeight: '500',
  },

  // Title
  appName: {
    ...TYPE.hero,
    color: COLORS.textPrimary,
  },
  appDesc: {
    ...TYPE.label,
    color: COLORS.textSecondary,
    marginTop: 6,
  },

  // Divider
  divider: {
    height: 1,
    backgroundColor: COLORS.borderLight,
    marginVertical: 32,
    opacity: 0.5,
  },

  // Inputs
  inputLabel: {
    ...TYPE.caption,
    color: COLORS.textMuted,
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  inputLabelGap: {
    marginTop: 20,
  },
  input: {
    height: INPUT_HEIGHT,
    backgroundColor: COLORS.bgInput,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: R.md,
    paddingHorizontal: 16,
    color: COLORS.textPrimary,
    fontSize: 15,
  },
  inputFocused: {
    borderColor: COLORS.borderEmerald,
  },
  inputError: {
    borderColor: COLORS.borderCrimson,
  },
  phoneError: {
    color: COLORS.crimson,
    fontSize: 12,
    marginTop: 6,
  },

  // Info card
  infoCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: R.lg,
    padding: CARD_PADDING,
    marginVertical: 28,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 2,
    backgroundColor: COLORS.emerald,
    marginTop: 7,
    marginRight: 12,
    flexShrink: 0,
  },
  infoText: {
    ...TYPE.body,
    color: COLORS.textSecondary,
    flex: 1,
  },
  infoDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    opacity: 0.3,
  },

  // Button
  button: {
    height: BUTTON_HEIGHT,
    backgroundColor: COLORS.sapphire,
    borderRadius: R.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    backgroundColor: COLORS.bgCard,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  buttonLabel: {
    ...TYPE.heading,
    color: COLORS.textInverse,
    textAlign: 'center',
  },
  buttonLabelDisabled: {
    color: COLORS.textMuted,
  },
  buttonNote: {
    ...TYPE.caption,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: 10,
  },

  // Footer
  footer: {
    ...TYPE.caption,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: 32,
    marginBottom: 8,
  },
});
