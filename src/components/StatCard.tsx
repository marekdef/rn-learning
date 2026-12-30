import { Pressable, StyleSheet, Text } from 'react-native';

type StatCardProps = {
  label: string;
  count: number;
  accentColor: string;
  selected: boolean;
  onPress: () => void;
};

export function StatCard({
  label,
  count,
  accentColor,
  selected,
  onPress,
}: StatCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        selected && { borderColor: accentColor, backgroundColor: '#F0F7FF' },
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.value, { color: accentColor }]}>{count}</Text>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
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
  pressed: {
    opacity: 0.85,
  },
  value: {
    fontSize: 22,
    fontWeight: '700',
  },
  label: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
});
