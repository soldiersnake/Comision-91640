import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ProfileCard } from '../components/ProfileCard';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { ProfileScreenProps } from '../navigation/types';
import { useAppSelector } from '../store/hooks';
import { selectStats, selectTasks } from '../store/selectors';

export default function ProfileScreen({ navigation }: ProfileScreenProps) {
  // El perfil lee las mismas tareas del store que la lista: no hace falta pasarle nada.
  const tasks = useAppSelector(selectTasks);
  const { total, completed } = useAppSelector(selectStats); // estadísticas calculadas con un selector
  const nextTask = tasks.find((t) => !t.completed);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <ProfileCard
        name="Mariano Macías"
        role="Desarrollador Mobile"
        image="https://i.pravatar.cc/150?img=8"
      />

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{total}</Text>
          <Text style={styles.statLabel}>Tareas</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{completed}</Text>
          <Text style={styles.statLabel}>Completadas</Text>
        </View>
      </View>

      {nextTask && (
        // Navegación entre navegadores: pestaña de tareas → pantalla de detalle del Stack
        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            navigation.navigate('TasksTab', { screen: 'TaskDetail', params: { taskId: nextTask.id } })
          }
        >
          <Text style={styles.buttonText}>Ver próxima tarea: {nextTask.title}</Text>
        </TouchableOpacity>
      )}

      <Text style={styles.section}>Mi equipo</Text>
      <ProfileCard name="Ana Gómez" role="Diseñadora UI" image="https://i.pravatar.cc/150?img=47" />
      <ProfileCard
        name="Carlos Ruiz"
        role="QA Tester"
        image="https://i.pravatar.cc/150?img=12"
        isActive={false}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg },
  stats: { flexDirection: 'row', gap: SPACING.md },
  stat: { flex: 1, backgroundColor: COLORS.card, borderRadius: RADIUS.md, padding: SPACING.md, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  statNumber: { fontSize: 28, fontWeight: 'bold', color: COLORS.primary },
  statLabel: { fontSize: 13, color: COLORS.textLight },
  button: { marginTop: SPACING.md, backgroundColor: COLORS.primary, padding: 15, borderRadius: RADIUS.sm, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold' },
  section: { fontSize: 16, fontWeight: '600', color: COLORS.textLight, marginTop: SPACING.lg, marginBottom: SPACING.sm },
});
