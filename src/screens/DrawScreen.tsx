import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/routes';
import Header from '../components/Header';
import { generateRandomNumbers, generateTicketNumber } from '../utils/generateNumbers';
import { calculateHits } from '../utils/calculateHits';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Draw'>;
type DrawScreenRouteProp = RouteProp<RootStackParamList, 'Draw'>;

export default function DrawScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<DrawScreenRouteProp>();
  const { bet, teimosinha } = route.params;

  useEffect(() => {

    const timer = setTimeout(() => {
      const drawnNumbers = generateRandomNumbers(6);
      const hits = calculateHits(bet, drawnNumbers);
      const ticketNumber = generateTicketNumber();

      navigation.replace('Result', {
        bet,
        teimosinha,
        drawnNumbers,
        hits,
        ticketNumber,
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, [navigation, bet, teimosinha]);

  return (
    <View style={styles.container}>
      <Header title="Realizando Sorteio..." />
      <View style={styles.content}>
        <ActivityIndicator size="large" color="#2D5BFF" />
        <Text style={styles.text}>Sorteando 6 números da sorte...</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgb(0, 255, 255)',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#444444',
    marginTop: 20,
  },
});
