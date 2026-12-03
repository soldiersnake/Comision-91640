# TaskFlow 📋

Aplicación móvil de gestión de tareas construida con **React Native + Expo + TypeScript** (Managed Workflow).
Proyecto integrador del curso *Desarrollo de Aplicaciones* — Coderhouse.

> Estado: **Checkpoint 3 — Formulario de nueva tarea con estado local y validaciones**
>
> Rama de trabajo: `feature/add-task-form`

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
├── App.tsx             # Punto de entrada: renderiza AddTaskScreen
├── tsconfig.json       # Configuración de TypeScript (strict)
├── app.json            # Configuración de Expo (nombre, ícono, splash)
├── assets/             # Íconos y splash requeridos por app.json
└── src/
    ├── components/     # ProfileCard y TaskForm
    ├── screens/        # HomeScreen, ProfileScreen y AddTaskScreen
    ├── assets/         # Imágenes y fuentes propias de la app
    └── constants/      # theme.ts (colores/espaciados) y types.ts (Task, Category)
```

## Qué se ve en esta entrega

- **AddTaskScreen + TaskForm**: formulario para crear una tarea con título, descripción y categoría.
  - Inputs **controlados** con `useState` (un estado por campo).
  - **Validaciones**: título mínimo 5 caracteres y descripción mínimo 10 (sin contar espacios). Los errores se muestran al salir del campo (`onBlur`) o al intentar guardar.
  - **UX**: borde violeta con foco y rojo con error, categorías con `TouchableOpacity`, `KeyboardAvoidingView` para que el teclado no tape los campos.
  - Al guardar: `console.log` con el objeto de la tarea, `Alert` de confirmación y reseteo del formulario.
- ProfileScreen y HomeScreen de la entrega anterior siguen en `src/screens`.

## Flujo de Git usado

```bash
git checkout -b feature/add-task-form
git add .
git commit -m "feat: formulario de nueva tarea con validaciones"
git push -u origin feature/add-task-form
```

## Próximos pasos

- Módulo 4: lista de tareas con FlatList
- Módulo 5: navegación · Módulo 6: Redux Toolkit · Módulo 7: Firebase
