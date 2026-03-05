import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <View style={[styles.box, { backgroundColor: 'black' }]} />

      <View style={[styles.box, { backgroundColor: 'yellow' }]} />

      <View style={[styles.box, { backgroundColor: 'red' }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20
  },
  box: {
    width: 80,
    height: 80
  }
});