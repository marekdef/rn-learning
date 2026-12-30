import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { StatCard } from './src/components/StatCard';
import { StepCard } from './src/components/StepCard';
import { INITIAL_STEPS } from './src/data/initialSteps';
import {
  getNextStatus,
  LearningStep,
  STATUS_META,
  StatusFilter,
  StepStatus,
} from './src/types/learning';

type StatusBanner = {
  id: number;
  message: string;
};

export default function App() {
  const [steps, setSteps] = useState<LearningStep[]>(INITIAL_STEPS);
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [statusBanner, setStatusBanner] = useState<StatusBanner | null>(null);
  const bannerIdRef = useRef(0);

  function showBanner(message: string) {
    bannerIdRef.current += 1;
    setStatusBanner({ id: bannerIdRef.current, message });
  }

  useEffect(() => {
    if (statusBanner === null) {
      return;
    }

    const timerId = setTimeout(() => {
      setStatusBanner(null);
    }, 2500);

    return () => clearTimeout(timerId);
  }, [statusBanner]);

  const doneCount = steps.filter((step) => step.status === 'done').length;
  const activeCount = steps.filter((step) => step.status === 'active').length;
  const nextCount = steps.filter((step) => step.status === 'next').length;

  const visibleSteps =
    filter === 'all' ? steps : steps.filter((step) => step.status === filter);

  const sectionTitle =
    filter === 'all'
      ? 'Learning Steps'
      : `Learning Steps (${STATUS_META[filter].label})`;

  function handleToggleStatus(id: string) {
    const target = steps.find((step) => step.id === id);
    if (!target) {
      return;
    }

    const nextStatus = getNextStatus(target.status);
    const updatedSteps = steps.map((step) =>
      step.id === id ? { ...step, status: nextStatus } : step
    );

    setSteps(updatedSteps);

    const allCompleted = updatedSteps.every((step) => step.status === 'done');
    if (allCompleted) {
      showBanner(`All ${updatedSteps.length} steps completed!`);
    } else {
      showBanner(
        `Step ${target.number} marked ${STATUS_META[nextStatus].label}`
      );
    }
  }

  function handleToggleFilter(target: StepStatus) {
    setFilter((prev) => (prev === target ? 'all' : target));
  }

  function handleReset() {
    setSteps(INITIAL_STEPS);
    setFilter('all');
    showBanner('Progress reset to Step 3 defaults');
  }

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
              <Text style={styles.stepBadgeText}>Step 3</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <StatCard
              label="Done"
              count={doneCount}
              accentColor={STATUS_META.done.textColor}
              selected={filter === 'done'}
              onPress={() => handleToggleFilter('done')}
            />
            <StatCard
              label="In Progress"
              count={activeCount}
              accentColor={STATUS_META.active.textColor}
              selected={filter === 'active'}
              onPress={() => handleToggleFilter('active')}
            />
            <StatCard
              label="Up Next"
              count={nextCount}
              accentColor={STATUS_META.next.textColor}
              selected={filter === 'next'}
              onPress={() => handleToggleFilter('next')}
            />
          </View>

          {statusBanner !== null && (
            <View style={styles.banner}>
              <Text style={styles.bannerText}>{statusBanner.message}</Text>
            </View>
          )}

          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionLabel}>{sectionTitle}</Text>
              {filter !== 'all' && (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setFilter('all')}
                  hitSlop={8}
                >
                  <Text style={styles.showAllText}>Show All</Text>
                </Pressable>
              )}
            </View>

            {visibleSteps.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyStateText}>
                  No steps match this filter.
                </Text>
              </View>
            ) : (
              visibleSteps.map((step) => (
                <StepCard
                  key={step.id}
                  step={step}
                  onToggleStatus={handleToggleStatus}
                />
              ))
            )}
          </ScrollView>

          <View style={styles.footer}>
            <Text style={styles.hintText}>
              Tap any card to cycle status · Tap a stat to filter
            </Text>
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.secondaryButton,
                pressed && styles.secondaryButtonPressed,
              ]}
              onPress={handleReset}
            >
              <Text style={styles.secondaryButtonText}>Reset Progress</Text>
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
    marginBottom: 16,
  },
  banner: {
    backgroundColor: '#0F172A',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 14,
  },
  bannerText: {
    color: '#F8FAFC',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
  },
  listContent: {
    gap: 12,
    paddingBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  showAllText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563EB',
  },
  emptyState: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 14,
    color: '#64748B',
  },
  footer: {
    paddingTop: 10,
    paddingBottom: 12,
    gap: 10,
  },
  hintText: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
  },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 14,
    paddingVertical: 13,
    alignItems: 'center',
  },
  secondaryButtonPressed: {
    opacity: 0.85,
    backgroundColor: '#F1F5F9',
  },
  secondaryButtonText: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '600',
  },
});
