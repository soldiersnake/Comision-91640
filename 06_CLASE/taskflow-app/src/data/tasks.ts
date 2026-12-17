import { Task } from '../constants/types';

// Tareas de ejemplo: son el estado INICIAL del slice de tareas (tasksSlice.ts).
// createdAt va como texto ISO, no como new Date(): Redux solo guarda datos serializables.
export const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Repasar React Navigation',
    description: 'Stack dentro de Tabs, route.params y popTo.',
    category: 'Estudio',
    createdAt: '2026-12-10T22:00:00.000Z',
    completed: true,
  },
  {
    id: '2',
    title: 'Pre-entrega 6 de TaskFlow',
    description: 'Migrar las tareas a Redux Toolkit: slice, store y Provider.',
    category: 'Trabajo',
    createdAt: '2026-12-15T18:30:00.000Z',
    completed: false,
  },
  {
    id: '3',
    title: 'Comprar yerba',
    description: 'La de siempre, 1 kg. Sin palo si hay.',
    category: 'Personal',
    createdAt: '2026-12-16T12:00:00.000Z',
    completed: false,
  },
];
