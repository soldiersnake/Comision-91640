import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ProfileCard } from '../components/ProfileCard';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { useTasks } from '../context/TasksContext';
import { ProfileScreenProps } from '../navigation/types';

export default function ProfileScreen({ navigation }: ProfileScreenProps) {
  const { tasks } = useTasks();
  const done = tasks.filter((t) => t.completed).length;
  const nextTask = tasks.find((t) => !t.completed);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <ProfileCard
        name="Ana Gómez"
        role="Desarrolladora Mobile"
        image="https://i.pravatar.cc/150?img=47"
      />

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{tasks.length}</Text>
          <Text style={styles.statLabel}>Tareas</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{done}</Text>
          <Text style={styles.statLabel}>Completadas</Text>
        </View>
      </View>

      {nextTask && (
        <TouchableOpacity
          style={styles.button}
          // 📝 NOTA PROFE: navegar a una pantalla de OTRO navegador (anidado):
          // primero la pestaña, después la pantalla del Stack y sus params.
          onPress={() =>
            navigation.navigate('TasksTab', { screen: 'TaskDetail', params: { taskId: nextTask.id } })
          }
        >
          <Text style={styles.buttonText}>Ver próxima tarea: {nextTask.title}</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg - 4 },
  stats: { flexDirection: 'row', gap: SPACING.md, marginTop: SPACING.sm },
  stat: { flex: 1, backgroundColor: COLORS.card, borderRadius: RADIUS.md, padding: SPACING.md, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  statNumber: { fontSize: 28, fontWeight: 'bold', color: COLORS.primary },
  statLabel: { fontSize: 13, color: COLORS.textLight },
  button: { marginTop: SPACING.lg, backgroundColor: COLORS.primary, padding: 15, borderRadius: RADIUS.sm, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold' },
});
