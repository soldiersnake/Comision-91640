import { Ionicons } from '@expo/vector-icons';
import { useCallback, useLayoutEffect } from 'react';
import { FlatList, ListRenderItemInfo, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { EmptyState } from '../components/EmptyState';
import { FilterBar } from '../components/FilterBar';
import { TaskItem } from '../components/TaskItem';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { Task, TaskFilter } from '../constants/types';
import { TasksScreenProps } from '../navigation/types';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectFilter, selectStats, selectVisibleTasks } from '../store/selectors';
import { setFilter, toggleTaskStatus } from '../store/tasksSlice';

// Un mensaje de lista vacía distinto para cada filtro.
const EMPTY_MESSAGES: Record<TaskFilter, { title: string; message: string }> = {
  all: { title: '¡No tenés tareas!', message: 'Tocá el + para crear la primera.' },
  pending: { title: 'Nada pendiente 🎉', message: 'Completaste todo. Merecido descanso.' },
  completed: { title: 'Todavía no completaste ninguna', message: 'Marcá una tarea y aparece acá.' },
};

export default function TaskListScreen({ navigation }: TasksScreenProps<'TaskList'>) {
  // LEER del store → useAppSelector(selector). Reemplaza al useTasks() del Context.
  const tasks = useAppSelector(selectVisibleTasks); // ya viene filtrada
  const filter = useAppSelector(selectFilter); // filtro activo: 'all' | 'pending' | 'completed'
  const { pending } = useAppSelector(selectStats); // cuántas faltan (para el subtítulo)
  // CAMBIAR el store → dispatch(acción).
  const dispatch = useAppDispatch();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={() => navigation.navigate('TaskForm')} hitSlop={10}>
          <Ionicons name="add-circle" size={28} color="#FFFFFF" />
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  const openTask = useCallback(
    (id: string) => navigation.navigate('TaskDetail', { taskId: id }),
    [navigation],
  );
  // Marcar una tarea: despachamos la acción; la lista se actualiza sola al cambiar el store.
  const toggle = useCallback((id: string) => dispatch(toggleTaskStatus(id)), [dispatch]);

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Task>) => <TaskItem task={item} onToggle={toggle} onPress={openTask} />,
    [toggle, openTask],
  );

  return (
    <View style={styles.container}>

      {/* El filtro vive en el store: si vas a Perfil y volvés, sigue igual. */}
      <FilterBar value={filter} onChange={(f) => dispatch(setFilter(f))} />
      <Text style={styles.subheading}>
        {pending === 0 ? 'Todo al día 🎉' : `${pending} pendiente${pending === 1 ? '' : 's'}`}
      </Text>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<EmptyState {...EMPTY_MESSAGES[filter]} />}
        contentContainerStyle={styles.listContent}
      />
      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('TaskForm')}>
        <Ionicons name="add" size={30} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  subheading: { fontSize: 14, color: COLORS.textLight, paddingHorizontal: SPACING.lg - 4, paddingTop: SPACING.md },
  listContent: { padding: SPACING.lg - 4, paddingBottom: 96, flexGrow: 1 },
  fab: {
    position: 'absolute',
    right: SPACING.lg,
    bottom: SPACING.lg,
    width: 58,
    height: 58,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
});
