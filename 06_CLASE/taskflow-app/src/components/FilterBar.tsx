import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { TaskFilter } from '../constants/types';

// Los tres botones del filtro: value es lo que se guarda en el store, label lo que se ve.
const OPTIONS: { value: TaskFilter; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'pending', label: 'Pendientes' },
  { value: 'completed', label: 'Completadas' },
];

type Props = {
  value: TaskFilter; // el filtro activo (viene del store)
  onChange: (filter: TaskFilter) => void; // avisa cuál se tocó (la pantalla despacha setFilter)
};

// Componente "tonto": no conoce Redux, todo le llega por props. Así es fácil de reutilizar.

export function FilterBar({ value, onChange }: Props) {
  return (
    <View style={styles.row}>
      {OPTIONS.map((o) => (
        <TouchableOpacity
          key={o.value}
          onPress={() => onChange(o.value)}
          style={[styles.chip, value === o.value && styles.chipActive]} // el activo se pinta
        >
          <Text style={[styles.text, value === o.value && styles.textActive]}>{o.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: SPACING.sm, paddingHorizontal: SPACING.lg - 4, paddingTop: SPACING.md },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: RADIUS.pill, borderWidth: 1.5, borderColor: COLORS.border, backgroundColor: COLORS.card },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  text: { fontSize: 14, fontWeight: '600', color: COLORS.text },
  textActive: { color: '#FFFFFF' },
});
