import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface NumberButtonProps {
  number: number;
  isSelected: boolean;
  onPress: (num: number) => void;
  disabled?: boolean;
}

export default function NumberButton({ number, isSelected, onPress, disabled = false }: NumberButtonProps) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        isSelected && styles.selectedButton,
        disabled && !isSelected && styles.disabledButton,
      ]}
      onPress={() => onPress(number)}
      disabled={disabled && !isSelected}
      activeOpacity={0.7}
    >
      <Text style={[styles.text, isSelected && styles.selectedText]}>
        {number.toString().padStart(2, '0')}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  selectedButton: {
    backgroundColor: '#2D5BFF',
  },
  disabledButton: {
    opacity: 0.5,
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#444444',
  },
  selectedText: {
    color: '#FFFFFF',
  },
});
