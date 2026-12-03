// Tipos del dominio de TaskFlow.
export type Category = 'Trabajo' | 'Estudio' | 'Personal';

export type Task = {
  title: string;
  description: string;
  category: Category;
  createdAt: Date;
};

export const CATEGORIES: Category[] = ['Trabajo', 'Estudio', 'Personal'];
