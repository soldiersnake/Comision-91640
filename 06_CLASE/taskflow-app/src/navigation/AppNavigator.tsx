import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { COLORS } from '../constants/theme';
import ProfileScreen from '../screens/ProfileScreen';
import { useAppSelector } from '../store/hooks';
import { selectStats } from '../store/selectors';
import TasksStack from './TasksStack';
import { RootTabParamList } from './types';

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function AppNavigator() {
  // El badge de la pestaña también lee del store: baja solo al completar una tarea.
  const { pending } = useAppSelector(selectStats);

  return (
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
          options={{ title: 'Tareas', tabBarBadge: pending > 0 ? pending : undefined }} // sin pendientes, sin badge
        />
        <Tab.Screen
          name="ProfileTab"
          component={ProfileScreen}
          options={{
            title: 'Perfil',
            headerShown: true,
            headerStyle: { backgroundColor: COLORS.primary },
            headerTintColor: '#FFFFFF',
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
