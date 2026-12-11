import { useLayoutEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { EmptyState } from '../components/EmptyState';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { useTasks } from '../context/TasksContext';
import { TasksScreenProps } from '../navigation/types';

export default function TaskDetailScreen({ route, navigation }: TasksScreenProps<'TaskDetail'>) {
  // 📝 NOTA PROFE: route.params trae lo que mandó la lista. TS sabe que taskId es string.
  const { taskId } = route.params;
  const { tasks, toggleTask, deleteTask } = useTasks();
  const task = tasks.find((t) => t.id === taskId); // 📝 la tarea se BUSCA: siempre la versión actual

  // 📝 Título del header dinámico: el de la tarea
  useLayoutEffect(() => {
    if (task) navigation.setOptions({ title: task.title });
  }, [navigation, task]);

  if (!task) {
    return <EmptyState title="Esta tarea ya no existe" message="Volvé a la lista." />;
  }

  const handleDelete = () => {
    deleteTask(task.id);
    navigation.goBack(); // 📝 saca esta pantalla de la pila
  };

  return (
    <View style={styles.container}>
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
        <Text style={styles.id}>id: {taskId}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => toggleTask(task.id)}>
        <Text style={styles.buttonText}>
          {task.completed ? 'Marcar como pendiente' : 'Marcar como completada'}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.button, styles.delete]} onPress={handleDelete}>
        <Text style={[styles.buttonText, styles.deleteText]}>Eliminar tarea</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: SPACING.lg - 4, backgroundColor: COLORS.background },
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
  id: { fontSize: 12, color: COLORS.textLight, marginTop: SPACING.md },
  button: { marginTop: SPACING.md, backgroundColor: COLORS.primary, padding: 15, borderRadius: RADIUS.sm, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  delete: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: COLORS.dangerText, marginTop: SPACING.sm },
  deleteText: { color: COLORS.dangerText },
});
