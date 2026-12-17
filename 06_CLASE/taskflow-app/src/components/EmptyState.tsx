import { StyleSheet, Text, View } from 'react-native';
import { COLORS, SPACING } from '../constants/theme';

type Props = {
  title?: string;
  message?: string;
};

// Mensaje cuando la lista está vacía. Las props tienen valores por defecto.
export function EmptyState({
  title = '¡No tenés tareas pendientes!',
  message = 'Empezá por crear una con el botón de arriba.',
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>📝</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: SPACING.lg * 2, paddingHorizontal: SPACING.lg },
  emoji: { fontSize: 56, marginBottom: SPACING.md },
  title: { fontSize: 18, fontWeight: 'bold', color: COLORS.text, textAlign: 'center' },
  message: { fontSize: 15, color: COLORS.textLight, textAlign: 'center', marginTop: SPACING.sm },
});
