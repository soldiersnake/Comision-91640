import { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { CATEGORIES, Category, NewTask } from '../constants/types';

type Props = {
  // Clase 6: el form entrega SOLO lo que escribió el usuario (NewTask).
  // El id, la fecha y completed los genera el slice (prepare en tasksSlice.ts).
  onAddTask: (data: NewTask) => void;
};

// Mismo formulario de la Clase 3 (un estado por campo, touched, validaciones 5/10).
export function TaskForm({ onAddTask }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Category>('Trabajo');

  // "touched": mostramos errores recién cuando el usuario salió del campo o intentó guardar.
  const [touchedTitle, setTouchedTitle] = useState(false);
  const [touchedDescription, setTouchedDescription] = useState(false);

  // Campo con foco: para cambiar el color del borde mientras se escribe.
  const [focused, setFocused] = useState<'title' | 'description' | null>(null);

  const titleError = touchedTitle && title.trim().length < 5;
  const descriptionError = touchedDescription && description.trim().length < 10;

  const handleAddTask = () => {
    // Al intentar guardar, marcamos todo como tocado para que aparezcan los errores.
    setTouchedTitle(true);
    setTouchedDescription(true);

    if (title.trim().length < 5 || description.trim().length < 10) {
      return; // corta la función: no se guarda nada
    }

    // Ya no armamos la tarea completa acá: solo los 3 datos del formulario.
    onAddTask({ title: title.trim(), description: description.trim(), category });

    setTitle('');
    setDescription('');
    setCategory('Trabajo');
    setTouchedTitle(false);
    setTouchedDescription(false);
  };

  return (
    <View style={styles.container}>

      <Text style={styles.label}>Título</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        onFocus={() => setFocused('title')}
        onBlur={() => {
          setFocused(null);
          setTouchedTitle(true);
        }}
        placeholder="Ej: Estudiar useState"
        autoCapitalize="sentences"
        returnKeyType="next"
        style={[
          styles.input,
          focused === 'title' && styles.inputFocused,
          titleError && styles.inputError,
        ]}
      />
      {titleError && <Text style={styles.error}>El título debe tener al menos 5 caracteres.</Text>}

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
        style={[
          styles.input,
          styles.multiline,
          focused === 'description' && styles.inputFocused,
          descriptionError && styles.inputError,
        ]}
      />
      {descriptionError && (
        <Text style={styles.error}>La descripción debe tener al menos 10 caracteres.</Text>
      )}

      <Text style={styles.label}>Categoría</Text>
      <View style={styles.categories}>

        {CATEGORIES.map((item) => (
          <TouchableOpacity
            key={item}
            onPress={() => setCategory(item)}
            style={[styles.category, category === item && styles.categorySelected]}
          >
            <Text style={[styles.categoryText, category === item && styles.categoryTextSelected]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleAddTask} activeOpacity={0.7}>
        <Text style={styles.buttonText}>Agregar tarea</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  label: { fontSize: 15, fontWeight: '600', color: COLORS.text, marginTop: SPACING.sm, marginBottom: 6 },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    padding: 12,
    fontSize: 16,
    color: COLORS.text,
  },
  multiline: { height: 80, textAlignVertical: 'top' },
  inputFocused: { borderColor: COLORS.primary },
  inputError: { borderColor: COLORS.dangerText },
  error: { color: COLORS.dangerText, fontSize: 13, marginTop: 4 },
  categories: { flexDirection: 'row', gap: SPACING.sm },
  category: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.card,
  },
  categorySelected: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  categoryText: { color: COLORS.text, fontWeight: '500' },
  categoryTextSelected: { color: '#FFFFFF', fontWeight: '700' },
  button: {
    marginTop: SPACING.md,
    paddingVertical: 14,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    backgroundColor: COLORS.primary,
  },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});
