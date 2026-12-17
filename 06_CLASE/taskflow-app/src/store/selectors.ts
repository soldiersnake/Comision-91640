import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './store';

// Un selector es una función que lee (o calcula) algo del estado.
// Se usan así: const tasks = useAppSelector(selectTasks);
export const selectTasks = (state: RootState) => state.tasks.items;
export const selectFilter = (state: RootState) => state.tasks.filter;

// Busca una tarea por id (lo usa el detalle con el taskId de la ruta).
export const selectTaskById = (state: RootState, id: string) =>
  state.tasks.items.find((t) => t.id === id);

// La lista filtrada NO se guarda en el store: se calcula a partir de items + filter.
// createSelector MEMORIZA: si items y filter no cambiaron, devuelve el MISMO array.
// Sin esto, un .filter() dentro de useSelector crea un array nuevo en cada render
// (y React-Redux avisa: "Selector unknown returned a different result").
export const selectVisibleTasks = createSelector([selectTasks, selectFilter], (items, filter) => {
  if (filter === 'pending') return items.filter((t) => !t.completed);
  if (filter === 'completed') return items.filter((t) => t.completed);
  return items;
});

// Estadísticas para el perfil y el badge de la pestaña: también se calculan, no se guardan.
export const selectStats = createSelector([selectTasks], (items) => {
  const completed = items.filter((t) => t.completed).length;
  return { total: items.length, completed, pending: items.length - completed };
});
