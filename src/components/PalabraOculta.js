import React from 'react';
import { View, Text, StyleSheet } from 'react-native';


const PalabraOculta = ({ palabra, letrasAdivinadas }) => {
  const renderPalabra = palabra.split('').map((letra, index) => {
    const mostrarLetra = letrasAdivinadas.includes(letra);
    
    return (
      <Text key={index} style={styles.letra}>
        {mostrarLetra ? letra : '_'} 
      </Text>
    );
  });

  return (
    <View style={styles.container}>
      {renderPalabra}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 20,
  },
  letra: {
    fontFamily: 'Macondo', 
    fontSize: 35,
    marginHorizontal: 5,
    color: '#1e293b',
  },
});

export default PalabraOculta;