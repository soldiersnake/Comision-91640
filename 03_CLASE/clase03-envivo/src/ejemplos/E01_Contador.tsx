import React, { useState } from 'react'
import { COLORS, SPACING } from '../theme';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export const E01_Contador = () => {

    const [count, setCount] =useState(0);

    const sumarTresMal = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  const sumarTresBien = () => {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.number}>{count}</Text>

      <View style={styles.row}>
        <TouchableOpacity style={styles.button} onPress={() => setCount(count - 1)}>
          <Text style={styles.buttonText}>−1</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => setCount(0)}>
          <Text style={styles.buttonText}>Reset</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => setCount(count + 1)}>
          <Text style={styles.buttonText}>+1</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={[styles.button, styles.bad]} onPress={sumarTresMal}>
          <Text style={styles.buttonText}>+3 ❌</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.good]} onPress={sumarTresBien}>
          <Text style={styles.buttonText}>+3 ✅</Text>
        </TouchableOpacity>
      </View>

      {/* Estado DERIVADO: no es un useState, se calcula con count */}
      <Text style={styles.hint}>{count % 2 === 0 ? 'Es par' : 'Es impar'}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: SPACING.md },
  number: { fontSize: 72, fontWeight: 'bold', color: COLORS.text },
  row: { flexDirection: 'row', gap: SPACING.sm },
  button: { backgroundColor: COLORS.primary, paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10 },
  bad: { backgroundColor: COLORS.error },
  good: { backgroundColor: COLORS.success },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  hint: { color: COLORS.muted, fontSize: 16 },
});