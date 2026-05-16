import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/routes';
import Header from '../components/Header';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <View style={styles.container}>
      <Header title="Hyper-Sena Simulator" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.title}>Bem-vindo à Hyper-Sena!</Text>
          <Text style={styles.text}>
            O jogo da Hyper-Sena consiste em acertar os 6 números sorteados.
          </Text>
          
          <Text style={styles.subtitle}>Regras de Aposta:</Text>
          <Text style={styles.text}>- Aposta Mínima: 6 números.</Text>
          <Text style={styles.text}>- Aposta Máxima: 20 números.</Text>

          <Text style={styles.subtitle}>Surpresinha:</Text>
          <Text style={styles.text}>
            O sistema escolhe os números para você, de forma totalmente aleatória e automática.
          </Text>

          <Text style={styles.subtitle}>Teimosinha:</Text>
          <Text style={styles.text}>
            Permite que você concorra com a mesma aposta por 2, 3, 4 ou 5 concursos consecutivos.
          </Text>

          <TouchableOpacity 
            style={styles.button}
            onPress={() => navigation.navigate('Bet')}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Iniciar Jogo</Text>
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
  card: {
    backgroundColor: '#B5D334',
    borderRadius: 15,
    padding: 20,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 15,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.1)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 15,
    marginBottom: 5,
  },
  text: {
    fontSize: 16,
    color: '#444444',
    marginBottom: 5,
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#2D5BFF',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 30,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
