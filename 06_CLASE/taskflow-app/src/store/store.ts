import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from './tasksSlice';

// El store es la ÚNICA fuente de verdad de la app: todas las pantallas leen de acá.
export const store = configureStore({
  reducer: {
    tasks: tasksReducer, // state.tasks = { items, filter }
  },
});

// Tipos derivados del store: no se escriben a mano, TypeScript los deduce.
export type RootState = ReturnType<typeof store.getState>; // la forma de todo el estado
export type AppDispatch = typeof store.dispatch; // el tipo de dispatch
