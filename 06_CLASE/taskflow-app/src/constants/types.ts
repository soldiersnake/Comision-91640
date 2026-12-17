export type Category = 'Trabajo' | 'Estudio' | 'Personal';

export type Task = {
  id: string;
  title: string;
  description: string;
  category: Category;
  createdAt: string; // texto (ISO), no Date: Redux guarda solo datos serializables. Ej. '2026-12-17T22:00:00.000Z' → new Date(createdAt) para mostrarla
  completed: boolean;
};

// Lo que el formulario sabe de una tarea nueva: el id, la fecha y completed los pone el slice.
export type NewTask = Pick<Task, 'title' | 'description' | 'category'>;

// Los tres valores posibles del filtro: TS no deja escribir otro por error.
export type TaskFilter = 'all' | 'pending' | 'completed';

export const CATEGORIES: Category[] = ['Trabajo', 'Estudio', 'Personal'];
