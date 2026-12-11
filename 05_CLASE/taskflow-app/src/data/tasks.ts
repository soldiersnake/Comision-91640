import { Task } from '../constants/types';

// Datos de prueba para arrancar con tareas cargadas.
export const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Repasar FlatList',
    description: 'Leer la unidad de FlatList y probar keyExtractor y renderItem.',
    category: 'Estudio',
    createdAt: new Date(2026, 11, 1),
    completed: true,
  },
  {
    id: '2',
    title: 'Pre-entrega 4 de TaskFlow',
    description: 'Estado vacío, detalle de tarea y botón para volver a la lista.',
    category: 'Trabajo',
    createdAt: new Date(2026, 11, 2),
    completed: false,
  },
  {
    id: '3',
    title: 'Comprar yerba',
    description: 'La de siempre, 1 kg. Sin palo si hay.',
    category: 'Personal',
    createdAt: new Date(2026, 11, 3),
    completed: false,
  },
];
