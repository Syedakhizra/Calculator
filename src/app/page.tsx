'use client';

import { useState, useEffect } from 'react';

export default function Calculator() {
  const [display, setDisplay] = useState<string>('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      const { key } = event;
      if (key >= '0' && key <= '9') inputNumber(key);
      else if (key === '.') inputDecimal();
      else if (['+', '-', '*', '/'].includes(key)) performOperation(key);
      else if (key === 'Enter' || key === '=') performEquals();
      else if (key === 'Escape' || key === 'c' || key === 'C') clear();
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [display, previousValue, operation, waitingForOperand]);

  const inputNumber = (num: string) => {
    setError('');
    if (waitingForOperand) {
      setDisplay(num);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const inputDecimal = () => {
    setError('');
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
    setError('');
  };

  const performOperation = (nextOperation: string) => {
    setError('');
    const inputValue = parseFloat(display);
    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const result = calculate(previousValue, inputValue, operation);
      if (result === null) return;
      setDisplay(result.toString());
      setPreviousValue(result);
    }
    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue: number, secondValue: number, operation: string): number | null => {
    switch (operation) {
      case '+': return firstValue + secondValue;
      case '-': return firstValue - secondValue;
      case '*': return firstValue * secondValue;
      case '/':
        if (secondValue === 0) {
          setError('Cannot divide by zero');
          return null;
        }
        return firstValue / secondValue;
      default: return secondValue;
    }
  };

  const performEquals = () => {
    setError('');
    const inputValue = parseFloat(display);
    if (previousValue !== null && operation) {
      const result = calculate(previousValue, inputValue, operation);
      if (result === null) return;
      setDisplay(result.toString());
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  return (
    <div className="calculator-container">
      <h1 className="heading">✨ Calculator ✨</h1>
      <div className="calculator">
        <div className="display">
          {display}
          {error && <div className="error">{error}</div>}
        </div>
        <div className="buttons">
          <button className="clear" onClick={clear}>C</button>
          <button className="operator" onClick={() => performOperation('/')}>÷</button>
          <button className="operator" onClick={() => performOperation('*')}>×</button>
          <button className="operator" onClick={() => performOperation('-')}>−</button>

          <button onClick={() => inputNumber('7')}>7</button>
          <button onClick={() => inputNumber('8')}>8</button>
          <button onClick={() => inputNumber('9')}>9</button>
          <button className="operator" onClick={() => performOperation('+')}>+</button>

          <button onClick={() => inputNumber('4')}>4</button>
          <button onClick={() => inputNumber('5')}>5</button>
          <button onClick={() => inputNumber('6')}>6</button>
          <button className="equal" onClick={performEquals}>=</button>

          <button onClick={() => inputNumber('1')}>1</button>
          <button onClick={() => inputNumber('2')}>2</button>
          <button onClick={() => inputNumber('3')}>3</button>
          <button onClick={inputDecimal}>.</button>

          <button onClick={() => inputNumber('0')} className="span-two">0</button>
        </div>
      </div>
    </div>
  );
}
