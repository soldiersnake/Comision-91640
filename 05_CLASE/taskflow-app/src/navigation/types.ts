import type {
  CompositeScreenProps,
  NavigatorScreenParams,
} from "@react-navigation/native";
import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

// 📝 NOTA PROFE: el "mapa" de la app en tipos. Cada clave es una ruta y su valor, los params.
// undefined = la pantalla no recibe nada. TS avisa si navegás a una ruta que no existe
// o te olvidás un param.

// Stack de tareas (vive dentro de la pestaña "Tareas")
export type TasksStackParamList = {
  TaskList: undefined;
  TaskDetail: { taskId: string }; // 📝 solo el ID: la tarea se busca en la fuente de verdad
  TaskForm: undefined;
};

// Tabs raíz. TasksTab contiene un navegador → NavigatorScreenParams
export type RootTabParamList = {
  TasksTab: NavigatorScreenParams<TasksStackParamList>;
  ProfileTab: undefined;
};

// Props tipadas de cada pantalla del stack (navigation + route)
export type TasksScreenProps<T extends keyof TasksStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<TasksStackParamList, T>,
    BottomTabScreenProps<RootTabParamList>
  >;

export type ProfileScreenProps = BottomTabScreenProps<
  RootTabParamList,
  "ProfileTab"
>;
