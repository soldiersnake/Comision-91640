import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import AppNavigator from './src/navigation/AppNavigator';
import { store } from './src/store/store';

// Checkpoint 6: las tareas y el filtro viven en Redux Toolkit (store + slice 'tasks').
export default function App() {
  return (
    // El Provider "enchufa" el store a toda la app: sin él, los hooks de Redux fallan.
    // Reemplaza al TasksProvider (Context) de la clase 5, que ya se borró.
    <Provider store={store}>
      <AppNavigator />
      <StatusBar style="light" />
    </Provider>
  );
}
