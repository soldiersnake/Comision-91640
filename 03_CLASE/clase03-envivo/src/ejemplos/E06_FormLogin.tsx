import { StyleSheet, Text, View, TextInput, KeyboardAvoidingView, TouchableOpacity } from 'react-native'
import { COLORS, SPACING } from '../theme';
import { useState } from 'react';
import { showAlert } from '../utils/showAlert';

const E06_FormLogin = () => {

    const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    // Validación mínima con alerta al enviar
    if (!email.trim() || !password) {
      showAlert('Faltan datos', 'Completá el email y la contraseña.');
      return;
    }
    console.log('Login:', { email, password });
    showAlert('Bienvenido', `Ingresaste como ${email}`);
    setPassword(''); // por seguridad, limpiamos la contraseña
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.container}>
      <Text style={styles.title}>Iniciar sesión</Text>

      <Text style={styles.label}>Email</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="tu@email.com"
        keyboardType="email-address" // teclado con @
        autoCapitalize="none" // sin mayúscula automática
        autoComplete="email"
        style={styles.input}
      />

      <Text style={styles.label}>Contraseña</Text>
      <View style={styles.row}>
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="••••••••"
          secureTextEntry={!showPassword} // oculta el texto
          autoCapitalize="none"
          onSubmitEditing={handleLogin} // Enter = enviar
          style={[styles.input, styles.flex]}
        />
        <TouchableOpacity onPress={() => setShowPassword((prev) => !prev)} style={styles.eye}>
          <Text style={styles.eyeText}>{showPassword ? 'Ocultar' : 'Ver'}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  )
}

export default E06_FormLogin

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: SPACING.lg },
  title: { fontSize: 28, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.md },
  label: { fontSize: 15, fontWeight: '600', color: COLORS.text, marginTop: SPACING.md, marginBottom: 6 },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  flex: { flex: 1 },
  eye: { padding: 10 },
  eyeText: { color: COLORS.primary, fontWeight: 'bold' },
  button: { backgroundColor: COLORS.primary, padding: 15, borderRadius: 10, alignItems: 'center', marginTop: SPACING.lg },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});