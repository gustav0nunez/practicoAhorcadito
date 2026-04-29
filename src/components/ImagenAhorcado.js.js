import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

const ImagenAhorcado = ({ errores }) => {
  const imagenes = [
    require('../../assets/img/ahorcado.png'),
    require('../../assets/img/ahorcado1.png'),
    require('../../assets/img/ahorcado2.png'),
    require('../../assets/img/ahorcado3.png'),
    require('../../assets/img/ahorcado4.png'),
    require('../../assets/img/ahorcado5.png'),
    require('../../assets/img/ahorcado6.png'),
  ];

  return (
    <View style={styles.container}>
      <Image 
        source={imagenes[errores]} 
        style={styles.imagen}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagen: {
    width: 250,
    height: 250,
  },
});

export default ImagenAhorcado;