import { KeyboardAvoidingView, ScrollView, StyleSheet } from 'react-native';
import { TaskForm } from '../components/TaskForm';
import { COLORS, SPACING } from '../constants/theme';
import { NewTask } from '../constants/types';
import { TasksScreenProps } from '../navigation/types';
import { useAppDispatch } from '../store/hooks';
import { addTask } from '../store/tasksSlice';

export default function TaskFormScreen({ navigation }: TasksScreenProps<'TaskForm'>) {
  const dispatch = useAppDispatch();

  // El form nos da { title, description, category }; addTask completa el resto (id, fecha, completed).
  const handleAddTask = (data: NewTask) => {
    dispatch(addTask(data)); // guardamos la tarea en el store
    navigation.popTo('TaskList'); // volvemos a la lista, que ya la muestra primera
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.flex}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <TaskForm onAddTask={handleAddTask} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg - 4 },
});
