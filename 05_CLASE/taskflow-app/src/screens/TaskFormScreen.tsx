import { KeyboardAvoidingView, ScrollView, StyleSheet } from 'react-native';
import { TaskForm } from '../components/TaskForm';
import { COLORS, SPACING } from '../constants/theme';
import { Task } from '../constants/types';
import { useTasks } from '../context/TasksContext';
import { TasksScreenProps } from '../navigation/types';

export default function TaskFormScreen({ navigation }: TasksScreenProps<'TaskForm'>) {
  const { addTask } = useTasks();

  const handleAddTask = (task: Task) => {
    addTask(task);
    // 📝 NOTA PROFE: navegación PROGRAMÁTICA. popTo vuelve a una pantalla que YA está en la pila.
    // push('TaskList') apilaría una lista nueva encima (y "atrás" te devolvería al form).
    navigation.popTo('TaskList');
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
