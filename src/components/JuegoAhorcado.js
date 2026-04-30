import React, { useEffect } from 'react';
import { View, StyleSheet, ImageBackground, Text, TouchableOpacity, Image } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { iniciarJuego, presionarLetra } from '../redux/ahorcadoSlice';
import ImagenAhorcado from './ImagenAhorcado.js';
import PalabraOculta from './PalabraOculta';
import Teclado from './Teclado';


const JuegoAhorcado = () => {
  const dispatch = useDispatch();
  
  const { palabraActual, letrasUsadas, errores, estatus } = useSelector((state) => state.ahorcado);

  useEffect(() => {
    dispatch(iniciarJuego());
  }, []);

  const handleLetraPress = (letra) => {
    dispatch(presionarLetra(letra));
  };

  const reiniciar = () => {
    dispatch(iniciarJuego());
  };

  return (
    <ImageBackground 
      source={require('../../assets/img/notebookSheetBg.jpeg')} 
      style={styles.background}
    >
      <View style={styles.container}>
        <Text style={styles.titulo}>AHORCADITO</Text>
        
        <ImagenAhorcado errores={errores} />
        
        <PalabraOculta palabra={palabraActual} letrasAdivinadas={letrasUsadas} />

        {estatus === 'jugando' ? (
          <Teclado onPresionarLetra={handleLetraPress} letrasUsadas={letrasUsadas} palabraActual={palabraActual}/>
        ) : (
          <View style={styles.resultadoContainer}>
            <Text style={[styles.resultadoTexto, estatus === 'ganó' ? styles.ganaste : styles.perdiste]}>
              {estatus === 'ganó' ? '¡GANASTE!' : `PERDISTE... era: ${palabraActual}`}
            </Text>
            
            <TouchableOpacity style={styles.botonReiniciar} onPress={reiniciar}>
              <Image source={require('../../assets/img/reload.png')} style={styles.iconoReload} />
              <Text style={styles.textoReiniciar}>Jugar de nuevo</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 50,
  },
  titulo: {
    fontFamily: 'Macondo',
    fontSize: 40,
    color: '#1e293b',
    marginBottom: 10,
  },
  resultadoContainer: {
    marginTop: 30,
    alignItems: 'center',
  },
  resultadoTexto: {
    fontFamily: 'Macondo',
    fontSize: 28,
    marginBottom: 20,
    textAlign: 'center',
  },
  ganaste: { color: '#16a34a' },
  perdiste: { color: '#dc2626' },
  botonReiniciar: {
    flexDirection: 'row',
    backgroundColor: '#374151',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  iconoReload: {
    width: 20,
    height: 20,
    marginRight: 10,
    tintColor: 'white',
  },
  textoReiniciar: {
    color: 'white',
    fontFamily: 'Macondo',
    fontSize: 18,
  },
});

export default JuegoAhorcado;