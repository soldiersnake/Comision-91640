// Tipos del dominio de TaskFlow.
export type Category = 'Trabajo' | 'Estudio' | 'Personal';

export type Task = {
  id: string;
  title: string;
  description: string;
  category: Category;
  createdAt: Date;
  completed: boolean;
};

export const CATEGORIES: Category[] = ['Trabajo', 'Estudio', 'Personal'];
