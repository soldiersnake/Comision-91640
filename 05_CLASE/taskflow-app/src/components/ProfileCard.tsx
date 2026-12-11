import { Image, StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

// Contrato del componente: qué datos necesita para dibujarse.
type Props = {
  name: string;
  role: string;
  image: string;
  isActive?: boolean; // opcional: si no llega, vale true
};

// Tarjeta reutilizable: todos los datos llegan por props, nada está "hardcodeado".
export function ProfileCard({ name, role, image, isActive = true }: Props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: image }} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.role}>{role}</Text>
        <View style={[styles.badge, isActive ? styles.active : styles.inactive]}>
          <Text style={[styles.badgeText, isActive ? styles.activeText : styles.inactiveText]}>
            {isActive ? 'Activo' : 'Ausente'}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: COLORS.border },
  info: { flex: 1, marginLeft: SPACING.md },
  name: { fontSize: 18, fontWeight: 'bold', color: COLORS.text },
  role: { fontSize: 14, color: COLORS.textLight, marginTop: 2 },
  badge: {
    alignSelf: 'flex-start',
    marginTop: SPACING.sm,
    paddingHorizontal: 10,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.pill,
  },
  active: { backgroundColor: COLORS.success },
  inactive: { backgroundColor: COLORS.muted },
  badgeText: { fontSize: 12, fontWeight: '600' },
  activeText: { color: COLORS.successText },
  inactiveText: { color: COLORS.mutedText },
});
