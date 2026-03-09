import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';

const Calculator = () => {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');

  const handleNumber = (num: string) => {
    if (result !== '') {
      // Start fresh after a result
      setExpression(num);
      setResult('');
    } else {
      setExpression((prev) => prev + num);
    }
  };

  const handleOperator = (op: string) => {
    if (result !== '') {
      // Continue calculation from result
      setExpression(result + op);
      setResult('');
    } else if (expression !== '') {
      // Replace operator if last char is already an operator
      const lastChar = expression.slice(-1);
      if (['+', '-', '×', '÷'].includes(lastChar)) {
        setExpression((prev) => prev.slice(0, -1) + op);
      } else {
        setExpression((prev) => prev + op);
      }
    }
  };

  const handleDecimal = () => {
    if (result !== '') {
      setExpression('0.');
      setResult('');
      return;
    }
    // Find last number segment and check if it already has a dot
    const parts = expression.split(/[+\-×÷]/);
    const lastPart = parts[parts.length - 1];
    if (!lastPart.includes('.')) {
      setExpression((prev) => (prev === '' ? '0.' : prev + '.'));
    }
  };

  const handleDelete = () => {
    setResult('');
    setExpression((prev) => prev.slice(0, -1));
  };

  const handleEquals = () => {
    if (expression === '') return;

    try {
      // Replace display symbols with JS operators
      const evalExpression = expression
        .replace(/×/g, '*')
        .replace(/÷/g, '/');

      // Simple single-operation evaluation
      // eslint-disable-next-line no-eval
      const evalResult = eval(evalExpression);

      if (evalResult === undefined || isNaN(evalResult)) {
        setResult('Error');
      } else if (!isFinite(evalResult)) {
        setResult('Cannot divide by 0');
      } else {
        // Remove trailing zeros for clean display
        const formatted =
          Number.isInteger(evalResult)
            ? String(evalResult)
            : parseFloat(evalResult.toFixed(10)).toString();
        setResult(formatted);
      }
    } catch {
      setResult('Error');
    }
  };

  const displayValue = result !== '' ? result : expression || '0';

  const renderButton = (
    label: string,
    onPress: () => void,
    style?: object,
    textStyle?: object
  ) => (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={[styles.buttonText, textStyle]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Display */}
      <View style={styles.display}>
        <Text style={styles.displayText} numberOfLines={2} adjustsFontSizeToFit>
          {displayValue}
        </Text>
      </View>

      {/* Keypad */}
      <View style={styles.keypad}>
        {/* Delete row */}
        <View style={styles.row}>
          <View style={styles.emptyCell} />
          <View style={styles.emptyCell} />
          <View style={styles.emptyCell} />
          {renderButton('DELETE', handleDelete, styles.deleteButton, styles.deleteText)}
        </View>

        {/* Row 1: 7 8 9 ÷ */}
        <View style={styles.row}>
          {renderButton('7', () => handleNumber('7'))}
          {renderButton('8', () => handleNumber('8'))}
          {renderButton('9', () => handleNumber('9'))}
          {renderButton('÷', () => handleOperator('÷'), styles.operatorButton)}
        </View>

        {/* Row 2: 4 5 6 × */}
        <View style={styles.row}>
          {renderButton('4', () => handleNumber('4'))}
          {renderButton('5', () => handleNumber('5'))}
          {renderButton('6', () => handleNumber('6'))}
          {renderButton('×', () => handleOperator('×'), styles.operatorButton)}
        </View>

        {/* Row 3: 1 2 3 - */}
        <View style={styles.row}>
          {renderButton('1', () => handleNumber('1'))}
          {renderButton('2', () => handleNumber('2'))}
          {renderButton('3', () => handleNumber('3'))}
          {renderButton('-', () => handleOperator('-'), styles.operatorButton)}
        </View>

        {/* Row 4: . 0 = + */}
        <View style={styles.row}>
          {renderButton('.', handleDecimal)}
          {renderButton('0', () => handleNumber('0'))}
          {renderButton('=', handleEquals, styles.equalsButton)}
          {renderButton('+', () => handleOperator('+'), styles.operatorButton)}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  display: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: '#000',
  },
  displayText: {
    color: '#fff',
    fontSize: 48,
    fontWeight: '300',
    textAlign: 'right',
  },
  keypad: {
    backgroundColor: '#212121',
    paddingBottom: 4,
  },
  row: {
    flexDirection: 'row',
  },
  button: {
    flex: 1,
    height: 80,
    backgroundColor: '#424242',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: '#212121',
  },
  buttonText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '400',
  },
  operatorButton: {
    backgroundColor: '#616161',
  },
  equalsButton: {
    backgroundColor: '#616161',
  },
  deleteButton: {
    flex: 1,
    height: 56,
    backgroundColor: '#212121',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: '#212121',
  },
  deleteText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 1,
  },
  emptyCell: {
    flex: 1,
    height: 56,
    backgroundColor: '#212121',
  },
});

export default Calculator;
