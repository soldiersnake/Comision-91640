import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './store';

// Hooks tipados: usá SIEMPRE estos en las pantallas, en lugar de useDispatch / useSelector.
// Así TypeScript ya sabe qué hay en el estado y qué acciones se pueden despachar.
export const useAppDispatch = useDispatch.withTypes<AppDispatch>(); // para CAMBIAR el estado
export const useAppSelector = useSelector.withTypes<RootState>(); // para LEER el estado
