# TaskFlow 📋

Aplicación móvil de gestión de tareas construida con **React Native + Expo + TypeScript** (Managed Workflow).
Proyecto integrador del curso *Desarrollo de Aplicaciones* — Coderhouse.

> Estado: **Checkpoint 4 — Lista de tareas con detalle y estado vacío**
>
> Rama de trabajo: `feature/task-list-detail`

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
├── App.tsx             # Punto de entrada: renderiza HomeScreen
├── tsconfig.json       # Configuración de TypeScript (strict)
├── app.json            # Configuración de Expo (nombre, ícono, splash)
├── assets/             # Íconos y splash requeridos por app.json
└── src/
    ├── components/     # ProfileCard, TaskForm, TaskItem, TaskDetail y EmptyState
    ├── screens/        # HomeScreen y ProfileScreen
    ├── data/           # tasks.ts: tareas de ejemplo
    ├── assets/         # Imágenes y fuentes propias de la app
    └── constants/      # theme.ts (colores/espaciados) y types.ts (Task, Category)
```

## Qué se ve en esta entrega

- **HomeScreen** maneja la lista de tareas con `useState<Task[]>`.
  - **FlatList** con `keyExtractor` (id estable), `renderItem` estable con `useCallback` y filas `TaskItem` con `memo`.
  - Tocar el círculo marca/desmarca la tarea con una actualización **inmutable** (`map` + spread); la tarea completada se ve tachada.
  - **Estado vacío**: `ListEmptyComponent` muestra `EmptyState` cuando no hay tareas.
  - **Formulario** (TaskForm del checkpoint 3) que se abre con "+ Nueva" y agrega la tarea arriba de la lista.
- **Detalle de tarea** (`TaskDetail`): título, estado, descripción, categoría y fecha; botones para marcar, eliminar y **Volver**.
  - Navegación simulada con `selectedId`: si hay una tarea seleccionada se muestra el detalle; `setSelectedId(null)` vuelve a la lista.
  - Se guarda el **id** y la tarea se busca en la lista, así el detalle siempre muestra la versión actual.

## Flujo de Git usado

```bash
git checkout -b feature/task-list-detail
git add .
git commit -m "feat: lista de tareas con detalle y estado vacío"
git push -u origin feature/task-list-detail
```

## Próximos pasos

- Módulo 5: navegación · Módulo 6: Redux Toolkit · Módulo 7: Firebase
