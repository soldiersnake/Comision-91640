import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { COLORS } from '../constants/theme';
import { useTasks } from '../context/TasksContext';
import ProfileScreen from '../screens/ProfileScreen';
import TasksStack from './TasksStack';
import { RootTabParamList } from './types';

const Tab = createBottomTabNavigator<RootTabParamList>();

// 📝 NOTA PROFE: navegación ANIDADA. Las tabs son la base; dentro de "Tareas" vive un Stack.
// Tabs = navegación visual (siempre a la vista). Stack = navegación lógica (profundidad).
export default function AppNavigator() {
  const { tasks } = useTasks();
  const pending = tasks.filter((t) => !t.completed).length;

  return (
    // 📝 UN solo NavigationContainer en toda la app, en la raíz
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false, // el header lo dibuja cada Stack (si no, verías dos)
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.textLight,
          tabBarIcon: ({ color, size, focused }) => {
            const name =
              route.name === 'TasksTab'
                ? focused ? 'checkbox' : 'checkbox-outline'
                : focused ? 'person' : 'person-outline';
            return <Ionicons name={name} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen
          name="TasksTab"
          component={TasksStack}
          options={{ title: 'Tareas', tabBarBadge: pending > 0 ? pending : undefined }}
        />
        <Tab.Screen
          name="ProfileTab"
          component={ProfileScreen}
          options={{
            title: 'Perfil',
            headerShown: true, // 📝 Perfil no tiene Stack: le mostramos el header del Tab
            headerStyle: { backgroundColor: COLORS.primary },
            headerTintColor: '#FFFFFF',
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
