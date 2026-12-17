import { memo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { Task } from '../constants/types';

type Props = {
  task: Task;
  onToggle: (id: string) => void;
  onPress: (id: string) => void;
};

// Fila de la lista. memo evita redibujarla si sus props no cambiaron.
export const TaskItem = memo(function TaskItem({ task, onToggle, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(task.id)} activeOpacity={0.7}>
      {/* Checkbox: un toque acá marca/desmarca; un toque en el resto abre el detalle */}
      <TouchableOpacity
        style={[styles.check, task.completed && styles.checkDone]}
        onPress={() => onToggle(task.id)}
        hitSlop={10}
      >
        {task.completed && <Text style={styles.checkMark}>✓</Text>}
      </TouchableOpacity>

      <View style={styles.info}>

        <Text style={[styles.title, task.completed && styles.titleDone]} numberOfLines={1}>
          {task.title}
        </Text>
        <Text style={styles.category}>{task.category}</Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  check: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkDone: { backgroundColor: COLORS.primary },
  checkMark: { color: '#FFFFFF', fontWeight: 'bold' },
  info: { flex: 1, marginLeft: SPACING.md },
  title: { fontSize: 16, fontWeight: '600', color: COLORS.text },
  titleDone: { textDecorationLine: 'line-through', color: COLORS.textLight },
  category: { fontSize: 13, color: COLORS.textLight, marginTop: 2 },
  chevron: { fontSize: 26, color: COLORS.textLight, marginLeft: SPACING.sm },
});
