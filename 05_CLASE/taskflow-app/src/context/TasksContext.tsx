import { createContext, ReactNode, useContext, useState } from 'react';
import { Task } from '../constants/types';
import { INITIAL_TASKS } from '../data/tasks';

// 📝 NOTA PROFE: con varias pantallas, la lista ya no puede vivir en UNA pantalla:
// el detalle y el formulario también la necesitan. Context la comparte con todo el árbol.
// Es un puente: en la Clase 6 este Provider se reemplaza por el de Redux
// y useTasks() por useSelector / useDispatch. Las pantallas casi no cambian.
type TasksContextValue = {
  tasks: Task[];
  addTask: (task: Task) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
};

const TasksContext = createContext<TasksContextValue | null>(null);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  // Las mismas 3 operaciones inmutables de la Clase 4
  const addTask = (task: Task) => setTasks((prev) => [task, ...prev]);
  const toggleTask = (id: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  const deleteTask = (id: string) => setTasks((prev) => prev.filter((t) => t.id !== id));

  return (
    <TasksContext.Provider value={{ tasks, addTask, toggleTask, deleteTask }}>
      {children}
    </TasksContext.Provider>
  );
}

// Hook propio: cualquier pantalla escribe const { tasks } = useTasks();
export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error('useTasks tiene que usarse dentro de <TasksProvider>');
  return ctx;
}
