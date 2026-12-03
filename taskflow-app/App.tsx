import { StatusBar } from 'expo-status-bar';
import AddTaskScreen from './src/screens/AddTaskScreen';

// Checkpoint 3: App.tsx muestra el formulario de nueva tarea.
// (ProfileScreen y HomeScreen siguen en src/screens; en el Módulo 5 llega la navegación.)
export default function App() {
  return (
    <>
      <AddTaskScreen />
      <StatusBar style="dark" />
    </>
  );
}
