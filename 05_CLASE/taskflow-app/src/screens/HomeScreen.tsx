import { useCallback, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  ListRenderItemInfo,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { EmptyState } from '../components/EmptyState';
import { TaskDetail } from '../components/TaskDetail';
import { TaskForm } from '../components/TaskForm';
import { TaskItem } from '../components/TaskItem';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { Task } from '../constants/types';
import { INITIAL_TASKS } from '../data/tasks';

export default function HomeScreen() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [showForm, setShowForm] = useState(false);

  // Guardamos el id de la tarea elegida (no una copia del objeto): el detalle siempre está actualizado.
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Derivados: se calculan, no se guardan
  const selectedTask = tasks.find((t) => t.id === selectedId) ?? null;
  const pending = tasks.filter((t) => !t.completed).length;

  const addTask = (task: Task) => {
    setTasks((prev) => [task, ...prev]);
    setShowForm(false);
  };

  // useCallback + actualización funcional: la función es la misma en cada render.
  const toggleTask = useCallback((id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }, []);

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    setSelectedId(null); // volvemos a la lista
  };

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Task>) => (
      <TaskItem task={item} onToggle={toggleTask} onPress={setSelectedId} />
    ),
    [toggleTask],
  );

  // "Navegación simulada": si hay una tarea seleccionada, mostramos SOLO el detalle
  if (selectedTask) {
    return (
      <TaskDetail
        task={selectedTask}
        onBack={() => setSelectedId(null)}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />
    );
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.heading}>Mis tareas</Text>
          <Text style={styles.subheading}>
            {pending === 0 ? 'Todo al día 🎉' : `${pending} pendiente${pending === 1 ? '' : 's'}`}
          </Text>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={() => setShowForm((v) => !v)}>
          <Text style={styles.addButtonText}>{showForm ? 'Cerrar' : '+ Nueva'}</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<EmptyState />}
        ListHeaderComponent={showForm ? <TaskForm onAddTask={addTask} /> : undefined}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, paddingTop: SPACING.lg * 2 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg - 4,
    marginBottom: SPACING.md,
  },
  heading: { fontSize: 28, fontWeight: 'bold', color: COLORS.text },
  subheading: { fontSize: 14, color: COLORS.textLight, marginTop: 2 },
  addButton: { backgroundColor: COLORS.primary, paddingVertical: 10, paddingHorizontal: 16, borderRadius: RADIUS.pill },
  addButtonText: { color: '#FFFFFF', fontWeight: 'bold' },
  listContent: { paddingHorizontal: SPACING.lg - 4, paddingBottom: SPACING.lg, flexGrow: 1 },
});
