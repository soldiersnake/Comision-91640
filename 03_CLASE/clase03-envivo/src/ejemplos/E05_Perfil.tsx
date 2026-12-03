import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import { COLORS, SPACING } from '../theme'
import { useState } from 'react';

type User = {
  name: string;
  age: number;
  premium: boolean;
};

const E05_Perfil = () => {
    const [user, setUser] = useState<User>({ name: 'Ana', age: 25, premium: false });

    const cumplirAnios = () => setUser((prev) => ({ ...prev, age: prev.age + 1 }));
    const togglePremium = () => setUser((prev) => ({ ...prev, premium: !prev.premium }));


  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.name}>{user.name} {user.premium && '⭐'}</Text>
        <Text style={styles.info}>{user.age} años</Text>
        <Text style={styles.info}>{user.premium ? 'Cuenta Premium' : 'Cuenta gratuita'}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={cumplirAnios}>
        <Text style={styles.buttonText}>🎂 Cumplir años</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={togglePremium}>
        <Text style={styles.buttonText}>⭐ Cambiar plan</Text>
      </TouchableOpacity>

      {/* Ver el objeto completo ayuda a explicar el spread */}
      <Text style={styles.json}>{JSON.stringify(user)}</Text>
    </View>
  )
}

export default E05_Perfil

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: SPACING.lg, gap: SPACING.md },
  card: { backgroundColor: COLORS.card, borderRadius: 14, padding: SPACING.lg, alignItems: 'center' },
  name: { fontSize: 26, fontWeight: 'bold', color: COLORS.text },
  info: { fontSize: 16, color: COLORS.muted },
  button: { backgroundColor: COLORS.primary, padding: 14, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  json: { fontFamily: 'monospace', color: COLORS.muted, textAlign: 'center' },
});