import { useLayoutEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { EmptyState } from '../components/EmptyState';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { TasksScreenProps } from '../navigation/types';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectTaskById } from '../store/selectors';
import { deleteTask, toggleTaskStatus } from '../store/tasksSlice';

export default function TaskDetailScreen({ route, navigation }: TasksScreenProps<'TaskDetail'>) {
  const { taskId } = route.params;
  // Buscamos la tarea en el store con el id que llegó por la ruta.
  // Como lee del store, el detalle siempre muestra el dato actualizado.
  const task = useAppSelector((state) => selectTaskById(state, taskId));
  const dispatch = useAppDispatch();

  useLayoutEffect(() => {
    if (task) navigation.setOptions({ title: task.title });
  }, [navigation, task]);

  // Si la tarea se borró (o el id no existe), mostramos un aviso en lugar de romper.
  if (!task) {
    return <EmptyState title="Esta tarea ya no existe" message="Volvé a la lista." />;
  }

  const handleDelete = () => {
    dispatch(deleteTask(task.id)); // la borramos del store…
    navigation.goBack(); // …y volvemos a la lista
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
            {/* createdAt es texto: lo convertimos a Date solo para mostrarlo. */}
            <Text style={styles.text}>{new Date(task.createdAt).toLocaleDateString('es-AR')}</Text>
          </View>
        </View>
        <Text style={styles.id}>id: {taskId}</Text>
      </View>

      {/* Completar / descompletar: un dispatch y todas las pantallas se enteran. */}
      <TouchableOpacity style={styles.button} onPress={() => dispatch(toggleTaskStatus(task.id))}>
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
