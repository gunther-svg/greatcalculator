import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { evaluate } from 'mathjs';
import { theme } from './theme';

const { width } = Dimensions.get('window');
const buttonSize = width / 4 - 20;

const buttons = [
  ['C', '⌫', '(', ')'],
  ['7', '8', '9', '/'],
  ['4', '5', '6', '*'],
  ['1', '2', '3', '-'],
  ['0', '.', '=', '+']
];

const sciButtons = [
  ['sin', 'cos', 'tan', 'sqrt'],
  ['log', 'exp', 'pi', 'e']
];

export const Calculator = () => {
  const insets = useSafeAreaInsets();
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');
  const [showScientific, setShowScientific] = useState(false);

  const handlePress = (val: string) => {
    if (val === 'C') {
      setExpression('');
      setResult('');
    } else if (val === '⌫') {
      setExpression((prev) => prev.slice(0, -1));
    } else if (val === '=') {
      try {
        const res = evaluate(expression);
        setResult(res.toString());
      } catch (e) {
        setResult('Error');
      }
    } else {
      setExpression((prev) => prev + val);
    }
  };

  const handleSciPress = (val: string) => {
    if (['sin', 'cos', 'tan', 'log', 'exp', 'sqrt'].includes(val)) {
      setExpression((prev) => prev + val + '(');
    } else {
      setExpression((prev) => prev + val);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.expressionText} adjustsFontSizeToFit numberOfLines={2}>{expression}</Text>
        <Text style={styles.resultText} adjustsFontSizeToFit numberOfLines={1}>{result}</Text>
      </View>
      
      <View style={[styles.keyboard, { paddingBottom: Math.max(insets.bottom, 20) }]}>
        <TouchableOpacity style={styles.toggleBtn} onPress={() => setShowScientific(!showScientific)}>
          <Text style={styles.toggleBtnText}>{showScientific ? 'Basic' : 'Scientific'}</Text>
        </TouchableOpacity>

        {showScientific && (
          <View style={styles.sciGrid}>
            {sciButtons.map((row, i) => (
              <View key={`sci-${i}`} style={styles.row}>
                {row.map(btn => (
                  <TouchableOpacity key={btn} style={[styles.button, styles.actionButton]} onPress={() => handleSciPress(btn)}>
                    <Text style={styles.actionButtonText}>{btn}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            ))}
          </View>
        )}

        <View style={styles.basicGrid}>
          {buttons.map((row, i) => (
            <View key={`basic-${i}`} style={styles.row}>
              {row.map(btn => {
                const isOp = ['/', '*', '-', '+', '='].includes(btn);
                const isClear = btn === 'C';
                return (
                  <TouchableOpacity 
                    key={btn} 
                    style={[
                      styles.button, 
                      isOp ? styles.opButton : isClear ? styles.clearButton : styles.numButton
                    ]} 
                    onPress={() => handlePress(btn)}>
                    <Text style={[
                      styles.buttonText,
                      isOp ? styles.opButtonText : isClear ? styles.clearButtonText : styles.numButtonText
                    ]}>{btn}</Text>
                  </TouchableOpacity>
                )
              })}
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  display: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: theme.spacing.lg,
  },
  expressionText: { fontSize: 36, color: theme.colors.textSecondary, marginBottom: 10 },
  resultText: { fontSize: 64, color: theme.colors.textPrimary, fontWeight: 'bold' },
  keyboard: {
    paddingHorizontal: 10,
    backgroundColor: theme.colors.background,
    borderTopLeftRadius: theme.borderRadius.xl,
    borderTopRightRadius: theme.borderRadius.xl,
  },
  toggleBtn: { padding: 10, alignSelf: 'flex-end', marginBottom: 10 },
  toggleBtnText: { color: theme.colors.accent1, fontSize: 16, fontWeight: '600' },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  button: {
    width: buttonSize,
    height: buttonSize,
    borderRadius: buttonSize / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  numButton: { backgroundColor: theme.colors.surface },
  numButtonText: { fontSize: 28, color: theme.colors.textPrimary },
  opButton: { backgroundColor: theme.colors.operator },
  opButtonText: { fontSize: 32, color: theme.colors.operatorText },
  clearButton: { backgroundColor: 'rgba(255, 74, 74, 0.15)' },
  clearButtonText: { fontSize: 28, color: theme.colors.error },
  actionButton: { backgroundColor: theme.colors.action, width: buttonSize * 0.9, height: buttonSize * 0.9 },
  actionButtonText: { fontSize: 18, color: theme.colors.actionText, fontWeight: '600' },
  sciGrid: { marginBottom: 10 },
  basicGrid: {}
});
