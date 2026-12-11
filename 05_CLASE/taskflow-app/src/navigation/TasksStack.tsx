import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { COLORS } from '../constants/theme';
import TaskDetailScreen from '../screens/TaskDetailScreen';
import TaskFormScreen from '../screens/TaskFormScreen';
import TaskListScreen from '../screens/TaskListScreen';
import { TasksStackParamList } from './types';

const Stack = createNativeStackNavigator<TasksStackParamList>();

// 📝 NOTA PROFE: un Stack es una PILA de cartas: navigate() pone una arriba, "atrás" la saca.
export default function TasksStack() {
  return (
    <Stack.Navigator
      initialRouteName="TaskList"
      // 📝 screenOptions: para TODAS las pantallas de este navegador (estilo de marca)
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.primary },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: 'bold' },
        contentStyle: { backgroundColor: COLORS.background },
      }}
    >
      {/* 📝 options: solo para ESA pantalla */}
      <Stack.Screen name="TaskList" component={TaskListScreen} options={{ title: 'Mis tareas' }} />
      <Stack.Screen name="TaskDetail" component={TaskDetailScreen} options={{ title: 'Detalle' }} />
      <Stack.Screen
        name="TaskForm"
        component={TaskFormScreen}
        options={{ title: 'Nueva tarea', presentation: 'modal' }} // 📝 en iOS sube desde abajo
      />
    </Stack.Navigator>
  );
}
