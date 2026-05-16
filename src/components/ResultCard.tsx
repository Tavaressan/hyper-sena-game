import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface ResultCardProps {
  bet: number[];
  drawnNumbers: number[];
  hits: number;
  ticketNumber: string;
  teimosinha: number;
}

export default function ResultCard({ bet, drawnNumbers, hits, ticketNumber, teimosinha }: ResultCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Resultado do Sorteio</Text>
      
      <View style={styles.row}>
        <Text style={styles.label}>Bilhete:</Text>
        <Text style={styles.value}>{ticketNumber}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Sua Aposta:</Text>
        <Text style={styles.value}>{bet.map(n => n.toString().padStart(2, '0')).join(' - ')}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Números Sorteados:</Text>
        <Text style={styles.value}>{drawnNumbers.map(n => n.toString().padStart(2, '0')).join(' - ')}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Acertos:</Text>
        <Text style={[styles.value, styles.hits]}>{hits}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Teimosinhas restantes:</Text>
        <Text style={styles.value}>{teimosinha > 0 ? teimosinha - 1 : 0}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#B5D334',
    borderRadius: 15,
    padding: 20,
    marginVertical: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    width: '100%',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 15,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  row: {
    flexDirection: 'column',
    marginBottom: 10,
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 10,
    borderRadius: 8,
  },
  label: {
    fontSize: 14,
    color: '#444444',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  hits: {
    fontSize: 20,
    color: '#2D5BFF',
  },
});
