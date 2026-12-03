import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { COLORS } from './src/theme';
import { useState } from 'react';
import { E01_Contador } from './src/ejemplos/E01_Contador';
import { E02_Toggle } from './src/ejemplos/E02_Toggle';
import E03_Saludo from './src/ejemplos/E03_Saludo';
import E04_ListaCompras from './src/ejemplos/E04_ListaCompras';
import E05_Perfil from './src/ejemplos/E05_Perfil';
import E06_FormLogin from './src/ejemplos/E06_FormLogin';
import E07_FormObjeto from './src/ejemplos/E07_FormObjeto';
import E08_FormValidacion from './src/ejemplos/E08_FormValidacion';

const EJEMPLOS = {
  '1 Contador' : E01_Contador,
  '2 Toggle' : E02_Toggle,
  '3 Saludo' : E03_Saludo,
  '4 Lista' : E04_ListaCompras,
  '5 Perfil' : E05_Perfil,
  '6 Login' : E06_FormLogin,
  '7 Contacto': E07_FormObjeto,
  '8 Validación': E08_FormValidacion,
};

type Clave = keyof typeof EJEMPLOS;

export default function App() {

  const [activa, setActiva] = useState<Clave>('1 Contador');
  const Pantalla = EJEMPLOS[activa];

  return (
    <View style={styles.container}>
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.menu}>
          {(Object.keys(EJEMPLOS) as Clave[]).map((clave) => (
            <TouchableOpacity
              key={clave}
              onPress={() => setActiva(clave)}
              style={[styles.chip, activa === clave && styles.chipActive]}
            >
              <Text style={[styles.chipText, activa === clave && styles.chipTextActive]}>{clave}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      <View style={styles.flex}>
        <Pantalla />
      </View>
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, paddingTop: 48 },
  menu: { paddingHorizontal: 12, gap: 8, paddingBottom: 8 },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 999, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { color: COLORS.text, fontWeight: '600' },
  chipTextActive: { color: '#FFFFFF' },
  flex: { flex: 1 },
});
