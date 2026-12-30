import { StatusBar } from 'expo-status-bar';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={styles.safeArea}
        edges={['top', 'left', 'right', 'bottom']}
      >
        <StatusBar style="dark" />

        <View style={styles.screen}>
          <View style={styles.header}>
            <View style={styles.headerText}>
              <Text style={styles.title}>DevLog</Text>
              <Text style={styles.subtitle}>Android {'->'} React Native</Text>
            </View>
            <View style={styles.stepBadge}>
              <Text style={styles.stepBadgeText}>Step 2</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={[styles.statValue, styles.doneText]}>1</Text>
              <Text style={styles.statLabel}>Done</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statValue, styles.activeText]}>1</Text>
              <Text style={styles.statLabel}>In Progress</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statValue, styles.nextText]}>6</Text>
              <Text style={styles.statLabel}>Up Next</Text>
            </View>
          </View>

          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.sectionLabel}>Learning Steps</Text>

            <View style={styles.card}>
              <View style={[styles.statusDot, styles.doneDot]} />
              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>
                  Step 1: Project Setup & Fast Refresh
                </Text>
                <Text style={styles.cardDescription} numberOfLines={2}>
                  Expo SDK 58, Metro bundler, and running on Android Emulator &
                  iOS Simulator.
                </Text>
              </View>
              <View style={[styles.pill, styles.donePill]}>
                <Text style={[styles.pillText, styles.doneText]}>Done</Text>
              </View>
            </View>

            <View style={styles.card}>
              <View style={[styles.statusDot, styles.activeDot]} />
              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>
                  Step 2: Core UI, Styling & Flexbox
                </Text>
                <Text style={styles.cardDescription} numberOfLines={2}>
                  View, Text, ScrollView, Pressable, StyleSheet, and safe-area
                  insets.
                </Text>
              </View>
              <View style={[styles.pill, styles.activePill]}>
                <Text style={[styles.pillText, styles.activeText]}>Active</Text>
              </View>
            </View>

            <View style={styles.card}>
              <View style={[styles.statusDot, styles.nextDot]} />
              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>
                  Step 3: Components, Props & State
                </Text>
                <Text style={styles.cardDescription} numberOfLines={2}>
                  Extracting reusable components, TypeScript props, useState,
                  and useEffect.
                </Text>
              </View>
              <View style={[styles.pill, styles.nextPill]}>
                <Text style={[styles.pillText, styles.nextText]}>Next</Text>
              </View>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.primaryButtonPressed,
              ]}
              onPress={() =>
                Alert.alert(
                  'Step 2: Static UI',
                  'In Step 3 we will add state so tapping cards and buttons updates the screen!'
                )
              }
            >
              <Text style={styles.primaryButtonText}>Add Learning Note</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  screen: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerText: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 2,
  },
  stepBadge: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  stepBadgeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1D4ED8',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  scrollView: {
    flex: 1,
  },
  listContent: {
    gap: 12,
    paddingBottom: 16,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 2,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 16,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  doneDot: {
    backgroundColor: '#16A34A',
  },
  activeDot: {
    backgroundColor: '#2563EB',
  },
  nextDot: {
    backgroundColor: '#94A3B8',
  },
  cardBody: {
    flex: 1,
    gap: 4,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
  },
  cardDescription: {
    fontSize: 13,
    lineHeight: 18,
    color: '#64748B',
  },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  donePill: {
    backgroundColor: '#DCFCE7',
  },
  activePill: {
    backgroundColor: '#DBEAFE',
  },
  nextPill: {
    backgroundColor: '#F1F5F9',
  },
  pillText: {
    fontSize: 12,
    fontWeight: '600',
  },
  doneText: {
    color: '#15803D',
  },
  activeText: {
    color: '#1D4ED8',
  },
  nextText: {
    color: '#475569',
  },
  footer: {
    paddingTop: 12,
    paddingBottom: 12,
  },
  primaryButton: {
    backgroundColor: '#2563EB',
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
  },
  primaryButtonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
