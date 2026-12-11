import { Ionicons } from '@expo/vector-icons';
import { useCallback, useLayoutEffect } from 'react';
import { FlatList, ListRenderItemInfo, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { EmptyState } from '../components/EmptyState';
import { TaskItem } from '../components/TaskItem';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { Task } from '../constants/types';
import { useTasks } from '../context/TasksContext';
import { TasksScreenProps } from '../navigation/types';

// 📝 NOTA PROFE: las pantallas reciben { navigation, route } por props.
// (En componentes que NO son pantalla se usa useNavigation() / useRoute().)
export default function TaskListScreen({ navigation }: TasksScreenProps<'TaskList'>) {
  const { tasks, toggleTask } = useTasks();
  const pending = tasks.filter((t) => !t.completed).length;

  // 📝 Botón "+" en el header: options que dependen de la pantalla se setean desde adentro
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={() => navigation.navigate('TaskForm')} hitSlop={10}>
          <Ionicons name="add-circle" size={28} color="#FFFFFF" />
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  // 📝 Pasamos SOLO el id. TS exige el param: navigate('TaskDetail') sin id no compila.
  const openTask = useCallback(
    (id: string) => navigation.navigate('TaskDetail', { taskId: id }),
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Task>) => (
      <TaskItem task={item} onToggle={toggleTask} onPress={openTask} />
    ),
    [toggleTask, openTask],
  );

  return (
    <View style={styles.container}>
      <Text style={styles.subheading}>
        {pending === 0 ? 'Todo al día 🎉' : `${pending} pendiente${pending === 1 ? '' : 's'}`}
      </Text>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <EmptyState message="Tocá el + de arriba o el botón de abajo para crear la primera." />
        }
        contentContainerStyle={styles.listContent}
      />
      {/* Botón flotante: otra forma de llegar al formulario */}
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
