import React from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, Text } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/routes';
import Header from '../components/Header';
import ResultCard from '../components/ResultCard';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Result'>;
type ResultScreenRouteProp = RouteProp<RootStackParamList, 'Result'>;

export default function ResultScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<ResultScreenRouteProp>();
  const { bet, drawnNumbers, hits, ticketNumber, teimosinha } = route.params;

  return (
    <View style={styles.container}>
      <Header title="Resultado Final" />
      <ScrollView contentContainerStyle={styles.content}>
        
        <ResultCard 
          bet={bet}
          drawnNumbers={drawnNumbers}
          hits={hits}
          ticketNumber={ticketNumber}
          teimosinha={teimosinha}
        />

        <View style={styles.actionsContainer}>
          {hits === 6 && (
            <Text style={styles.winnerText}>🎉 SENA! Você está MILIONÁRIO! 🎉</Text>
          )}
          {hits === 5 && (
            <Text style={styles.winnerText}>👏 QUINA! Parabéns pelo prêmio! 👏</Text>
          )}
          {hits === 4 && (
            <Text style={styles.winnerText}>👍 QUADRA! Você ganhou! 👍</Text>
          )}

          {teimosinha > 1 && (
            <TouchableOpacity 
              style={[styles.button, { backgroundColor: '#FF8C00' }]}
              onPress={() => navigation.navigate('Draw', { bet, teimosinha: teimosinha - 1 })}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonTextPrimary}>Próximo Sorteio (Restam {teimosinha - 1})</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity 
            style={[styles.button, styles.primaryButton]}
            onPress={() => navigation.navigate('Bet')}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonTextPrimary}>Novo Jogo</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.secondaryButton]}
            onPress={() => navigation.navigate('Home')}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonTextSecondary}>Voltar ao Início</Text>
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
    padding: 20,
    alignItems: 'center',
  },
  actionsContainer: {
    width: '100%',
    marginTop: 10,
    alignItems: 'center',
  },
  winnerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2D5BFF',
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    width: '100%',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  primaryButton: {
    backgroundColor: '#2D5BFF',
  },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#2D5BFF',
  },
  buttonTextPrimary: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonTextSecondary: {
    color: '#2D5BFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
