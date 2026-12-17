import { createSlice, nanoid, PayloadAction } from '@reduxjs/toolkit';
import { NewTask, Task, TaskFilter } from '../constants/types';
import { INITIAL_TASKS } from '../data/tasks';

// Forma de esta parte del estado global: la lista de tareas y el filtro activo.
export type TasksState = {
  items: Task[];
  filter: TaskFilter;
};

// Estado con el que arranca la app: las tareas de ejemplo y el filtro en "Todas".
const initialState: TasksState = {
  items: INITIAL_TASKS,
  filter: 'all',
};

// Un slice = una "rebanada" del estado + los reducers que la cambian.
const tasksSlice = createSlice({
  name: 'tasks', // prefijo de las acciones: 'tasks/addTask', 'tasks/setFilter'…
  initialState,
  reducers: {
    // Agregar una tarea. Tiene dos partes: prepare arma la tarea y reducer la guarda.
    addTask: {
      reducer(state, action: PayloadAction<Task>) {
        // Parece que mutamos el array, pero Immer crea un estado nuevo por nosotros.
        state.items.unshift(action.payload); // unshift: la nueva queda primera
      },
      // prepare corre ANTES del reducer: acá va lo impredecible (id y fecha),
      // así el reducer queda "puro" (mismo estado + misma acción = mismo resultado).
      prepare(data: NewTask) {
        return {
          payload: {
            ...data, // title, description y category, que vienen del formulario
            id: nanoid(), // id único generado por Redux Toolkit
            createdAt: new Date().toISOString(), // fecha como texto: Redux solo guarda datos serializables
            completed: false, // toda tarea nueva arranca pendiente
          },
        };
      },
    },
    // Marcar / desmarcar una tarea. El payload es el id.
    toggleTaskStatus(state, action: PayloadAction<string>) {
      const task = state.items.find((t) => t.id === action.payload);
      if (task) task.completed = !task.completed;
    },
    // Eliminar una tarea: nos quedamos con todas menos la del id recibido.
    deleteTask(state, action: PayloadAction<string>) {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    // Cambiar el filtro de la lista: 'all' | 'pending' | 'completed'.
    setFilter(state, action: PayloadAction<TaskFilter>) {
      state.filter = action.payload;
    },
  },
});

// createSlice genera los action creators: addTask({ … }) → { type: 'tasks/addTask', payload }
export const { addTask, toggleTaskStatus, deleteTask, setFilter } = tasksSlice.actions;
// El reducer se registra en el store (store.ts).
export default tasksSlice.reducer;
