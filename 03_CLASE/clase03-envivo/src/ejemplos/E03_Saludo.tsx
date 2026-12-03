import { StyleSheet, Text, TextInput, View } from 'react-native'
import { COLORS, SPACING } from '../theme'
import { useState } from 'react'

const E03_Saludo = () => {
    const [name, setName] = useState('');
    const cleanName =  name.trim();
    const tooLong = cleanName.length > 15;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>¿Cómo te llamás?</Text>
      <TextInput
        value={name} // lo que se VE = el estado
        onChangeText={setName} // lo que se ESCRIBE actualiza el estado (recibe el string directo)
        placeholder="Tu nombre"
        style={styles.input}
      />

      <Text style={styles.greeting}>{cleanName ? `¡Hola, ${cleanName}!` : 'Escribí tu nombre…'}</Text>
      <Text style={[styles.counter, tooLong && styles.error]}>{cleanName.length}/15 caracteres</Text>
    </View>
  )
}

export default E03_Saludo

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: SPACING.lg, gap: SPACING.sm },
  label: { fontSize: 16, fontWeight: '600', color: COLORS.text },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
  },
  greeting: { fontSize: 26, fontWeight: 'bold', color: COLORS.primary, marginTop: SPACING.md },
  counter: { color: COLORS.muted },
  error: { color: COLORS.error, fontWeight: 'bold' },
});