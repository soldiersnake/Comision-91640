import { useState } from 'react';
import { KeyboardAvoidingView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { COLORS, SPACING } from '../theme';
import { showAlert } from '../utils/showAlert';

// FORMULARIO 2 · UN SOLO estado objeto + una función genérica para todos los campos
type ContactForm = {
  name: string;
  phone: string;
  city: string;
  message: string;
};

const INITIAL_FORM: ContactForm = { name: '', phone: '', city: '', message: '' };

export default function E07_FormObjeto() {
  const [form, setForm] = useState<ContactForm>(INITIAL_FORM);

  // keyof ContactForm = 'name' | 'phone' | 'city' | 'message'
  // Si escribo updateField('nmae', ...) TypeScript lo marca en rojo
  const updateField = (field: keyof ContactForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value })); // [field]: propiedad dinámica
  };

  const handleSend = () => {
    console.log('Formulario:', form);
    showAlert('Enviado', `Gracias, ${form.name || 'anónimo'}. Te contactamos desde ${form.city || '…'}.`);
    setForm(INITIAL_FORM); // reset en UNA línea
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.container}>
      <Text style={styles.title}>Contacto</Text>

      <TextInput value={form.name} onChangeText={(t) => updateField('name', t)} placeholder="Nombre" style={styles.input} />
      <TextInput
        value={form.phone}
        onChangeText={(t) => updateField('phone', t)}
        placeholder="Teléfono"
        keyboardType="phone-pad" // teclado numérico
        style={styles.input}
      />
      <TextInput value={form.city} onChangeText={(t) => updateField('city', t)} placeholder="Ciudad" style={styles.input} />
      <TextInput
        value={form.message}
        onChangeText={(t) => updateField('message', t)}
        placeholder="Mensaje"
        multiline
        style={[styles.input, styles.multiline]}
      />

      <TouchableOpacity style={styles.button} onPress={handleSend}>
        <Text style={styles.buttonText}>Enviar</Text>
      </TouchableOpacity>

      {/* Mirar el objeto en vivo ayuda a entender el spread */}
      <View style={styles.debug}>
        <Text style={styles.debugText}>{JSON.stringify(form, null, 2)}</Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: SPACING.lg, gap: SPACING.sm },
  title: { fontSize: 28, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.sm },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
  },
  multiline: { height: 90, textAlignVertical: 'top' },
  button: { backgroundColor: COLORS.primary, padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  debug: { backgroundColor: COLORS.text, borderRadius: 10, padding: SPACING.sm },
  debugText: { color: '#A5B4FC', fontFamily: 'monospace', fontSize: 12 },
});
