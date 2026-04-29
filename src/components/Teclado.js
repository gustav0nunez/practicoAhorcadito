import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Image } from 'react-native';

const Teclado = ({ onPresionarLetra, letrasUsadas }) => {
  const abecedario = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');

  return (
    <View style={styles.container}>
    {abecedario.map((letra) => {
      const yaUsada = letrasUsadas.includes(letra);

      return (
        <TouchableOpacity
          key={letra}
          style={styles.boton}
          onPress={() => onPresionarLetra(letra)}
          disabled={yaUsada}
        >
          <View style={styles.contenedorTecla}>
            <Text style={[styles.textoBoton, yaUsada && styles.textoUsado]}>{letra}</Text>
            
            {yaUsada && (
              <Image 
                source={require('../../assets/img/redCross.png')} 
                style={styles.cruz} 
              />
            )}
          </View>
        </TouchableOpacity>
      );
    })} 
  </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    padding: 10,
    marginTop: 20,
  },
  boton: {
    width: 40,
    height: 40,
    backgroundColor: '#374151',
    margin: 5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
  },
  botonDeshabilitado: {
    backgroundColor: '#9ca3af',
    opacity: 0.5,
  },
  textoBoton: {
    fontFamily: 'Macondo',
    color: 'white',
    fontSize: 20,
  },
  contenedorTecla: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  cruz: {
    position: 'absolute', 
    width: 35,
    height: 35,
    opacity: 0.8,
  },
  textoUsado: {
    color: '#9ca3af', 
  }

});

export default Teclado; 