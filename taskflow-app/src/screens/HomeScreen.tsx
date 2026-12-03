import { StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

// Pantalla base de inicio: la lista real de tareas llega en el Módulo 4.
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>TaskFlow</Text>
      <Text style={styles.subtitle}>Tus tareas de hoy</Text>
      <View style={styles.empty}>
        <Text style={styles.emptyText}>Todavía no hay tareas</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: SPACING.lg, paddingTop: 64 },
  title: { fontSize: 28, fontWeight: 'bold', color: COLORS.primary },
  subtitle: { fontSize: 16, color: COLORS.textLight, marginTop: SPACING.xs },
  empty: {
    flex: 1,
    marginVertical: SPACING.lg,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: COLORS.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: { color: COLORS.textLight },
});
