import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { fonts } from '../styles/fonts';

const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <Text style={styles.text}>AGENT</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontFamily: fonts.PoppinsBold || 'System',
    fontWeight: 'bold',
    fontSize: 48,
    color: '#FFFFFF',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
});

export default SplashScreen;