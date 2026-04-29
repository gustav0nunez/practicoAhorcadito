import React from 'react';
import { StyleSheet, Text, View, ImageBackground, ActivityIndicator } from 'react-native';
import { useFonts } from 'expo-font';
import PalabraOculta from './src/components/PalabraOculta';
import ImagenAhorcado from './src/components/ImagenAhorcado.js';
import Teclado from './src/components/Teclado.js';

export default function App() {
  const [fontsLoaded] = useFonts({
    'Macondo': require('./assets/fonts/Macondo.ttf'),
  });

  if (!fontsLoaded) {
  return null; 
}

  return (
    <ImageBackground 
      source={require('./assets/img/notebookSheetBg.jpeg')} 
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <Text style={styles.titulo}>Ahorcadito</Text>
<ImagenAhorcado errores={6} /> 
<PalabraOculta palabra="REACT" letrasAdivinadas={['R', 'A']} />
<Teclado 
  letrasUsadas={['A', 'E', 'I']} 
  onPresionarLetra={(l) => console.log('Letra tocada:', l)} 
/>

        
        
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 80, 
  },
  titulo: {
    fontFamily: 'Macondo',
    fontSize: 50,
    color: '#000',
    marginBottom: 20,
  }
});