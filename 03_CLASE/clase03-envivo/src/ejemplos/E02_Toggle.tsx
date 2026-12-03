import { StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, SPACING } from '../theme';
import { useState } from 'react';

export const E02_Toggle = () => {

    const [visible, setVisible] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
  return (
    <View style={[styles.container, darkMode && styles.dark]}>

        <TouchableOpacity style={[styles.button]} onPress={() => setVisible((prev) => !prev)}>
            <Text style={styles.buttonText}>{visible ? 'Ocultar' : 'Mostrar'} mensaje</Text>
        </TouchableOpacity>
        
        {visible && <Text style={[styles.message, darkMode && styles.textDark]}>¡Hola, Coder! 👋</Text>}

        <View style={styles.row}>
            <Text style={[styles.label, darkMode && styles.textDark]}>Modo oscuro</Text>
            <Switch value={darkMode} onValueChange={setDarkMode} />
        </View>
    </View>
  )
}


const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: SPACING.lg },
  dark: { backgroundColor: COLORS.text },
  button: { backgroundColor: COLORS.primary, paddingVertical: 14, paddingHorizontal: 24, borderRadius: 10 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  message: { fontSize: 24, color: COLORS.text },
  row: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  label: { fontSize: 16, color: COLORS.text },
  textDark: { color: '#FFFFFF' },
});