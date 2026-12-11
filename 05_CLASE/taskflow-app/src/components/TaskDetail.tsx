import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { Task } from '../constants/types';

type Props = {
  task: Task;
  onBack: () => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

// Detalle de una tarea. Recibe la tarea y las acciones por props.
export function TaskDetail({ task, onBack, onToggle, onDelete }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onBack} style={styles.back} hitSlop={10}>
        <Text style={styles.backText}>‹ Volver</Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <View style={[styles.badge, task.completed ? styles.badgeDone : styles.badgePending]}>
          <Text style={[styles.badgeText, task.completed && styles.badgeTextDone]}>
            {task.completed ? 'Completada' : 'Pendiente'}
          </Text>
        </View>

        <Text style={styles.title}>{task.title}</Text>

        <Text style={styles.label}>Descripción</Text>
        <Text style={styles.text}>{task.description}</Text>

        <View style={styles.row}>
          <View style={styles.col}>
            <Text style={styles.label}>Categoría</Text>
            <Text style={styles.text}>{task.category}</Text>
          </View>
          <View style={styles.col}>
            <Text style={styles.label}>Creada</Text>

            <Text style={styles.text}>{task.createdAt.toLocaleDateString('es-AR')}</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => onToggle(task.id)}>
        <Text style={styles.buttonText}>
          {task.completed ? 'Marcar como pendiente' : 'Marcar como completada'}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.button, styles.delete]} onPress={() => onDelete(task.id)}>
        <Text style={[styles.buttonText, styles.deleteText]}>Eliminar tarea</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: SPACING.lg - 4, paddingTop: SPACING.lg * 2, backgroundColor: COLORS.background },
  back: { alignSelf: 'flex-start', marginBottom: SPACING.md },
  backText: { fontSize: 17, color: COLORS.primary, fontWeight: '600' },
  card: { backgroundColor: COLORS.card, borderRadius: RADIUS.md, padding: SPACING.lg - 4, borderWidth: 1, borderColor: COLORS.border },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: RADIUS.pill },
  badgePending: { backgroundColor: COLORS.danger },
  badgeDone: { backgroundColor: COLORS.success },
  badgeText: { fontSize: 12, fontWeight: '700', color: COLORS.dangerText },
  badgeTextDone: { color: COLORS.successText },
  title: { fontSize: 24, fontWeight: 'bold', color: COLORS.text, marginTop: SPACING.sm },
  label: { fontSize: 13, fontWeight: '700', color: COLORS.textLight, marginTop: SPACING.md, textTransform: 'uppercase' },
  text: { fontSize: 16, color: COLORS.text, marginTop: 4, lineHeight: 22 },
  row: { flexDirection: 'row', gap: SPACING.md },
  col: { flex: 1 },
  button: { marginTop: SPACING.md, backgroundColor: COLORS.primary, padding: 15, borderRadius: RADIUS.sm, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  delete: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: COLORS.dangerText, marginTop: SPACING.sm },
  deleteText: { color: COLORS.dangerText },
});
