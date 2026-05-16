import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/routes';
import Header from '../components/Header';
import NumberButton from '../components/NumberButton';
import { generateRandomNumbers, validateBet } from '../utils/generateNumbers';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Bet'>;

export default function BetScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [selectedNumbers, setSelectedNumbers] = useState<number[]>([]);
  const [teimosinha, setTeimosinha] = useState<number>(1);
  const [surpresinhaAmount, setSurpresinhaAmount] = useState<number>(6);

  const toggleNumber = (num: number) => {
    if (selectedNumbers.includes(num)) {
      setSelectedNumbers(prev => prev.filter(n => n !== num));
    } else {
      if (selectedNumbers.length < 20) {
        setSelectedNumbers(prev => [...prev, num]);
      } else {
        Alert.alert('Aviso', 'Você só pode selecionar até 20 números.');
      }
    }
  };

  const handleSurpresinha = () => {
    const nums = generateRandomNumbers(surpresinhaAmount);
    setSelectedNumbers(nums);
  };

  const handleBet = () => {
    if (validateBet(selectedNumbers)) {
      navigation.navigate('Draw', {
        bet: selectedNumbers,
        teimosinha: teimosinha,
      });
    } else {
      Alert.alert('Aviso', 'Selecione entre 6 e 20 números para apostar.');
    }
  };

  const renderNumbersGrid = () => {
    const grid = [];
    for (let i = 1; i <= 60; i++) {
      grid.push(
        <NumberButton
          key={i}
          number={i}
          isSelected={selectedNumbers.includes(i)}
          onPress={toggleNumber}
          disabled={selectedNumbers.length >= 20}
        />
      );
    }
    return grid;
  };

  return (
    <View style={styles.container}>
      <Header title="Faça sua Aposta" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.infoCard}>
          <Text style={styles.infoText}>Números selecionados: {selectedNumbers.length}</Text>
          <Text style={styles.infoSubText}>(Mínimo: 6 | Máximo: 20)</Text>
        </View>

        <View style={styles.gridContainer}>
          {renderNumbersGrid()}
        </View>

        <View style={styles.actionsCard}>
          <Text style={styles.sectionTitle}>Surpresinha</Text>
          <View style={styles.row}>
            {[6, 9, 15, 20].map(amt => (
              <TouchableOpacity
                key={amt}
                style={[styles.smallButton, surpresinhaAmount === amt && styles.smallButtonSelected]}
                onPress={() => setSurpresinhaAmount(amt)}
              >
                <Text style={[styles.smallButtonText, surpresinhaAmount === amt && styles.smallButtonTextSelected]}>
                  {amt}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity style={styles.actionButton} onPress={handleSurpresinha}>
            <Text style={styles.actionButtonText}>Gerar Surpresinha</Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Teimosinha (Sorteios)</Text>
          <View style={styles.row}>
            {[1, 2, 3, 5].map(amt => (
              <TouchableOpacity
                key={amt}
                style={[styles.smallButton, teimosinha === amt && styles.smallButtonSelected]}
                onPress={() => setTeimosinha(amt)}
              >
                <Text style={[styles.smallButtonText, teimosinha === amt && styles.smallButtonTextSelected]}>
                  {amt}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity 
            style={[styles.betButton, !validateBet(selectedNumbers) && styles.betButtonDisabled]}
            onPress={handleBet}
            disabled={!validateBet(selectedNumbers)}
          >
            <Text style={styles.betButtonText}>Apostar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgb(0, 255, 255)',
  },
  content: {
    padding: 10,
    alignItems: 'center',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    marginBottom: 15,
    elevation: 2,
  },
  infoText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#444444',
  },
  infoSubText: {
    fontSize: 14,
    color: '#666666',
    marginTop: 5,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 20,
  },
  actionsCard: {
    backgroundColor: '#B5D334',
    padding: 20,
    borderRadius: 15,
    width: '100%',
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
  },
  smallButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  smallButtonSelected: {
    backgroundColor: '#2D5BFF',
  },
  smallButtonText: {
    color: '#444444',
    fontWeight: 'bold',
  },
  smallButtonTextSelected: {
    color: '#FFFFFF',
  },
  actionButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 10,
  },
  actionButtonText: {
    color: '#2D5BFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginVertical: 15,
  },
  betButton: {
    backgroundColor: '#2D5BFF',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 10,
  },
  betButtonDisabled: {
    backgroundColor: '#88A3FF',
  },
  betButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
