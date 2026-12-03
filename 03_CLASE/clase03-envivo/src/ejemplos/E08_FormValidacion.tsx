import { useState } from 'react';
import { KeyboardAvoidingView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';
import { COLORS, SPACING } from '../theme';
import { showAlert } from '../utils/showAlert';

// atajo rnfes

// FORMULARIO 3 · TRES formas de avisar errores de validación
//   A) Alerta al enviar  ·  B) Mensaje debajo del campo  ·  C) Botón deshabilitado
type Field = 'email' | 'password' | 'confirm';
type Form = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const INITIAL: Form = { email: '', password: '', confirm: '' };

// Función PURA: recibe el formulario y devuelve los errores (no toca el estado)
function validate(form: Form): Errors {
  const errors: Errors = {};
  if (!form.email.includes('@')) errors.email = 'Ingresá un email válido.';
  if (form.password.length < 6) errors.password = 'Mínimo 6 caracteres.';
  if (form.confirm !== form.password) errors.confirm = 'Las contraseñas no coinciden.';
  return errors;
}

export default function E08_FormValidacion() {
  const [form, setForm] = useState<Form>(INITIAL);
  // "touched": qué campos ya visitó el usuario (para no mostrar errores antes de tiempo)
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});

  // Estado DERIVADO: se recalcula en cada render, no es un useState
  const errors = validate(form);
  const isValid = Object.keys(errors).length === 0;

  const update = (field: Field, value: string) => setForm((prev) => ({ ...prev, [field]: value }));
  const touch = (field: Field) => setTouched((prev) => ({ ...prev, [field]: true }));

  const handleSubmit = () => {
    setTouched({ email: true, password: true, confirm: true }); // B) mostrar todos los errores
    if (!isValid) {
      // A) alerta con la lista de errores
      showAlert('Revisá el formulario', Object.values(errors).join('\n'));
      return;
    }
    showAlert('¡Cuenta creada!', `Bienvenido/a, ${form.email}`);
    setForm(INITIAL);
    setTouched({});
  };

  // Ayudante: ¿mostramos el error de este campo?
  const showError = (field: Field) => touched[field] && errors[field];

  const renderInput = (field: Field, placeholder: string, secure = false) => (
    <>
      <TextInput
        value={form[field]}
        onChangeText={(t) => update(field, t)}
        onBlur={() => touch(field)} // B) al salir del campo, queda "tocado"
        placeholder={placeholder}
        secureTextEntry={secure}
        autoCapitalize="none"
        style={[styles.input, showError(field) ? styles.inputError : null]}
      />
      {showError(field) ? <Text style={styles.error}>{errors[field]}</Text> : null}
    </>
  );

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.container}>
      <Text style={styles.title}>Crear cuenta</Text>

      {renderInput('email', 'Email')}
      {renderInput('password', 'Contraseña', true)}
      {renderInput('confirm', 'Repetir contraseña', true)}

      {/* A) Este botón siempre se puede tocar: si hay errores, muestra la alerta */}
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Registrarme (A + B)</Text>
      </TouchableOpacity>

      {/* C) Este botón solo se habilita cuando el formulario es válido */}
      <TouchableOpacity
        style={[styles.button, styles.secondary, !isValid && styles.disabled]}
        onPress={handleSubmit}
        disabled={!isValid}
      >
        <Text style={styles.buttonText}>Registrarme (C)</Text>
      </TouchableOpacity>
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
  inputError: { borderColor: COLORS.error },
  error: { color: COLORS.error, fontSize: 13, marginTop: -4 },
  button: { backgroundColor: COLORS.primary, padding: 15, borderRadius: 10, alignItems: 'center', marginTop: SPACING.sm },
  secondary: { backgroundColor: COLORS.success },
  disabled: { opacity: 0.4 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});
