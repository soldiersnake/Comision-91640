import { StatusBar } from 'expo-status-bar';
import HomeScreen from './src/screens/HomeScreen';

// Checkpoint 4: HomeScreen con lista (FlatList), estado vacío, formulario y detalle de tarea.
// (ProfileScreen sigue en src/screens; en el Módulo 5 llega la navegación real.)
export default function App() {
  return (
    <>
      <HomeScreen />
      <StatusBar style="dark" />
    </>
  );
}
