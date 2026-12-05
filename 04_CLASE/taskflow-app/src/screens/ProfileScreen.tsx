import { StyleSheet, Text, View } from 'react-native';
import { ProfileCard } from '../components/ProfileCard';
import { COLORS, SPACING } from '../constants/theme';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi perfil</Text>
      <ProfileCard
        name="Mariano Macías"
        role="Desarrollador Mobile"
        image="https://i.pravatar.cc/150?img=8"
      />
      <Text style={styles.section}>Mi equipo</Text>
      <ProfileCard name="Ana Gómez" role="Diseñadora UI" image="https://i.pravatar.cc/150?img=47" />
      <ProfileCard
        name="Carlos Ruiz"
        role="QA Tester"
        image="https://i.pravatar.cc/150?img=12"
        isActive={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: SPACING.lg, paddingTop: 64 },
  title: { fontSize: 28, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.md },
  section: { fontSize: 16, fontWeight: '600', color: COLORS.textLight, marginVertical: SPACING.sm },
});
