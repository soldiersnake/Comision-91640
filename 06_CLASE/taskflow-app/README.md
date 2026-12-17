# TaskFlow 📋

Aplicación móvil de gestión de tareas construida con **React Native + Expo + TypeScript** (Managed Workflow).
Proyecto integrador del curso *Desarrollo de Aplicaciones* — Coderhouse.

> Estado: **Checkpoint 6 — Estado global con Redux Toolkit (tareas y filtro en el store)**
>
> Rama de trabajo: `feature/redux-toolkit`

## Requisitos

- Node.js LTS
- App **Expo Go** en tu teléfono, o un emulador Android / simulador iOS

## Cómo ejecutarlo

```bash
git clone <url-del-repo>
cd taskflow-app
npm install
npx expo start
```

Para revisar los tipos: `npx tsc --noEmit`

Luego escaneá el QR con Expo Go o presioná `a` para abrir el emulador Android.

## Estructura

```
taskflow-app/
├── App.tsx                  # <Provider store={store}> + AppNavigator
├── app.json · tsconfig.json
└── src/
    ├── store/
    │   ├── store.ts             # configureStore + tipos RootState / AppDispatch
    │   ├── tasksSlice.ts        # slice 'tasks': { items, filter } y sus acciones
    │   ├── selectors.ts         # selectVisibleTasks, selectStats, selectTaskById
    │   └── hooks.ts             # useAppSelector / useAppDispatch tipados
    ├── navigation/              # Tabs (Tareas / Perfil) + Stack de tareas, rutas tipadas
    ├── screens/                 # TaskListScreen, TaskDetailScreen, TaskFormScreen, ProfileScreen
    ├── components/              # TaskItem, TaskForm, FilterBar, EmptyState, ProfileCard
    ├── data/tasks.ts            # Estado inicial (tareas de ejemplo)
    └── constants/               # theme.ts y types.ts
```

## Estado global

```
state.tasks = {
  items: Task[],                              // la lista de tareas
  filter: 'all' | 'pending' | 'completed'     // el filtro activo
}
```

| Acción | Qué hace |
|---|---|
| `addTask({ title, description, category })` | Crea la tarea: el slice genera `id` (`nanoid`), `createdAt` (ISO) y `completed: false` |
| `toggleTaskStatus(id)` | Marca o desmarca una tarea |
| `deleteTask(id)` | Elimina una tarea |
| `setFilter(filter)` | Cambia el filtro de la lista |

**Flujo:** la pantalla despacha una acción → el reducer del slice calcula el nuevo estado → todas las pantallas que leen ese dato con `useAppSelector` se actualizan.

## Qué se ve en esta entrega

- Ninguna pantalla guarda la lista en `useState`: todas leen del store con selectores.
- **Lista:** filtros Todas / Pendientes / Completadas. La lista que se muestra es un selector memorizado (`createSelector`), no un segundo estado.
- **Detalle:** marcar como completada o eliminar despacha la acción; al volver, la lista ya está actualizada.
- **El filtro persiste** al cambiar de pestaña (Perfil → Tareas), porque vive en Redux y no en la pantalla.
- El badge de la pestaña y las estadísticas del Perfil leen el mismo estado.
- `createdAt` se guarda como string ISO: Redux solo guarda datos serializables.

## Cómo se probó

1. Filtro **Pendientes** → abrir una tarea → **Marcar como completada** → volver: la tarea ya no aparece en la lista filtrada y el badge baja.
2. Con el filtro en **Pendientes**, ir a **Perfil** y volver a **Tareas**: el filtro sigue en Pendientes.
3. Crear una tarea desde el formulario: aparece primera y el contador sube.

> Las tareas siguen en memoria: al cerrar la app vuelven las de ejemplo. Se persisten en Firebase en el módulo 7.

## Dependencias principales

- `@reduxjs/toolkit` y `react-redux`
- `@react-navigation/native`, `@react-navigation/bottom-tabs`, `@react-navigation/native-stack`, `react-native-screens`, `react-native-safe-area-context`
- `@expo/vector-icons`

## Flujo de Git usado

```bash
git checkout -b feature/redux-toolkit
git add .
git commit -m "feat: estado global de tareas con redux toolkit"
git push -u origin feature/redux-toolkit
```

## Próximos pasos

- Módulo 7: Firebase (login y tareas en Firestore) · Módulo 8: perfil con foto y entrega final
