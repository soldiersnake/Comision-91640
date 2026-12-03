import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { CATEGORIES, Category, Task } from '../constants/types';

// Reglas de validación en un solo lugar.
const MIN_TITLE = 5;
const MIN_DESCRIPTION = 10;

type Field = 'title' | 'description';

/**
 * Formulario para crear una tarea.
 * - Inputs controlados: el estado es la única fuente de verdad.
 * - Errores visibles recién cuando el campo fue "tocado" (onBlur) o se intentó guardar.
 * - Por ahora la tarea solo se registra en consola (Redux llega en el Módulo 6).
 */
export function TaskForm() {
  // Estado local independiente por campo
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Category>('Trabajo');
  const [touchedTitle, setTouchedTitle] = useState(false);
  const [touchedDescription, setTouchedDescription] = useState(false);
  const [focused, setFocused] = useState<Field | null>(null);

  // Estado derivado: se calcula en cada render
  const titleError = touchedTitle && title.trim().length < MIN_TITLE;
  const descriptionError = touchedDescription && description.trim().length < MIN_DESCRIPTION;

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setCategory('Trabajo');
    setTouchedTitle(false);
    setTouchedDescription(false);
  };

  const handleAddTask = () => {
    setTouchedTitle(true);
    setTouchedDescription(true);

    // Validamos con los valores actuales (no con titleError, que se recalcula en el próximo render)
    if (title.trim().length < MIN_TITLE || description.trim().length < MIN_DESCRIPTION) {
      return;
    }

    const task: Task = {
      title: title.trim(),
      description: description.trim(),
      category,
      createdAt: new Date(),
    };

    console.log('Tarea creada:', task);
    Alert.alert('Éxito', 'Tarea capturada localmente');
    resetForm();
  };

  // Estilo del borde según foco o error (el error tiene prioridad)
  const inputStyle = (field: Field, hasError: boolean) => [
    styles.input,
    focused === field && styles.inputFocused,
    hasError && styles.inputError,
  ];

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.container}>
      <Text style={styles.heading}>Nueva tarea</Text>

      <Text style={styles.label}>Título</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        onFocus={() => setFocused('title')}
        onBlur={() => {
          setFocused(null);
          setTouchedTitle(true);
        }}
        placeholder="Ej: Preparar la pre-entrega"
        autoCapitalize="sentences"
        returnKeyType="next"
        style={inputStyle('title', titleError)}
      />
      {titleError && (
        <Text style={styles.errorText}>El título debe tener al menos {MIN_TITLE} caracteres.</Text>
      )}

      <Text style={styles.label}>Descripción</Text>
      <TextInput
        value={description}
        onChangeText={setDescription}
        onFocus={() => setFocused('description')}
        onBlur={() => {
          setFocused(null);
          setTouchedDescription(true);
        }}
        placeholder="¿Qué hay que hacer?"
        autoCapitalize="sentences"
        multiline
        style={[...inputStyle('description', descriptionError), styles.multiline]}
      />
      {descriptionError && (
        <Text style={styles.errorText}>
          La descripción debe tener al menos {MIN_DESCRIPTION} caracteres.
        </Text>
      )}

      <Text style={styles.label}>Categoría</Text>
      <View style={styles.categories}>
        {CATEGORIES.map((item) => {
          const selected = category === item;
          return (
            <TouchableOpacity
              key={item}
              onPress={() => setCategory(item)}
              style={[styles.category, selected && styles.categorySelected]}
            >
              <Text style={[styles.categoryText, selected && styles.categoryTextSelected]}>
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleAddTask} activeOpacity={0.7}>
        <Text style={styles.buttonText}>Guardar tarea</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SPACING.lg,
    justifyContent: 'center',
    backgroundColor: COLORS.background,
  },
  heading: { fontSize: 28, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.sm },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: SPACING.md,
    marginBottom: 6,
  },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    padding: 12,
    fontSize: 16,
    color: COLORS.text,
  },
  multiline: { height: 110, textAlignVertical: 'top' },
  inputFocused: { borderColor: COLORS.primary },
  inputError: { borderColor: COLORS.error },
  errorText: { color: COLORS.error, fontSize: 13, marginTop: SPACING.xs },
  categories: { flexDirection: 'row', gap: SPACING.sm },
  category: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: RADIUS.pill,
    borderWidth: 2,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  categorySelected: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  categoryText: { color: COLORS.mutedText, fontWeight: '500' },
  categoryTextSelected: { color: '#FFFFFF', fontWeight: '700' },
  button: {
    marginTop: SPACING.lg,
    paddingVertical: 16,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    backgroundColor: COLORS.primary,
  },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});
