import { Pressable, StyleSheet, Text, View } from 'react-native';

import { LearningStep, STATUS_META } from '../types/learning';

type StepCardProps = {
  step: LearningStep;
  onToggleStatus: (id: string) => void;
};

export function StepCard({ step, onToggleStatus }: StepCardProps) {
  const meta = STATUS_META[step.status];
  const isDone = step.status === 'done';

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => onToggleStatus(step.id)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={[styles.statusDot, { backgroundColor: meta.dotColor }]} />
      <View style={styles.body}>
        <Text style={[styles.title, isDone && styles.titleDone]}>
          Step {step.number}: {step.title}
        </Text>
        <Text style={styles.description} numberOfLines={2}>
          {step.description}
        </Text>
      </View>
      <View style={[styles.pill, { backgroundColor: meta.pillBg }]}>
        <Text style={[styles.pillText, { color: meta.textColor }]}>
          {meta.label}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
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
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  body: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
  },
  titleDone: {
    color: '#64748B',
    textDecorationLine: 'line-through',
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
    color: '#64748B',
  },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  pillText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
