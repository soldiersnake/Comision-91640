import { StatusBar } from 'expo-status-bar';
import HomeScreen from './src/screens/HomeScreen';
import { TasksProvider } from './src/context/TasksContext';
import { NavigationContainer } from '@react-navigation/native';
import TasksStack from './src/navigation/TasksStack';
import AppNavigator from './src/navigation/AppNavigator';

// Checkpoint 4: HomeScreen con lista (FlatList), estado vacío, formulario y detalle de tarea.
// (ProfileScreen sigue en src/screens; en el Módulo 5 llega la navegación real.)
export default function App() {
  return (
    <>
    <TasksProvider>
      <AppNavigator/>
      {/* <NavigationContainer>
        <TasksStack /> */}
        {/* <HomeScreen /> */}
      {/* </NavigationContainer> */}
      <StatusBar style="dark" />
    </TasksProvider>
    </>
  );
}
