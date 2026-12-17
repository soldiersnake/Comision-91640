import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';


// Stack de tareas (vive dentro de la pestaña "Tareas")
export type TasksStackParamList = {
  TaskList: undefined;
  TaskDetail: { taskId: string };
  TaskForm: undefined;
};

// Tabs raíz. TasksTab contiene un navegador → NavigatorScreenParams
export type RootTabParamList = {
  TasksTab: NavigatorScreenParams<TasksStackParamList>;
  ProfileTab: undefined;
};

// Props tipadas de cada pantalla del stack (navigation + route)
export type TasksScreenProps<T extends keyof TasksStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<TasksStackParamList, T>,
  BottomTabScreenProps<RootTabParamList>
>;

export type ProfileScreenProps = BottomTabScreenProps<RootTabParamList, 'ProfileTab'>;
