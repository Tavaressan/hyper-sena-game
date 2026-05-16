import React from 'react';

import { View as RNView, Text as RNText, StyleSheet as RNStyleSheet } from 'react-native';

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  return (
    <RNView style={styles.container}>
      <RNText style={styles.title}>{title}</RNText>
    </RNView>
  );
}

const styles = RNStyleSheet.create({
  container: {
    paddingTop: 50,
    paddingBottom: 20,
    alignItems: 'center',
    backgroundColor: 'rgb(0, 255, 255)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#444444',
  },
});
