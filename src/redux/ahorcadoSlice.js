import { createSlice } from "@reduxjs/toolkit";

const bancoDePalabras = ["URUGUAY", "MONTEVIDEO", "SALTO", "ARGENTINA", "BRASIL", "FRANCIA"];

const initialState = {
  palabraActual: "",
  letrasUsadas: [],   
  errores: 0,        
  estatus: "jugando" 
};

export const ahorcadoSlice = createSlice({
  name: "ahorcado",
  initialState,
  reducers: {
    iniciarJuego: (state) => {
    const indiceAleatorio = Math.floor(Math.random() * bancoDePalabras.length);
    const nuevaPalabra = bancoDePalabras[indiceAleatorio];

    state.palabraActual = nuevaPalabra;
    state.letrasUsadas = [];
    state.errores = 0;
    state.estatus = "jugando";
  },
  presionarLetra: (state, action) => {
  const letra = action.payload;

  if (!state.letrasUsadas.includes(letra) && state.estatus === "jugando") {
    state.letrasUsadas.push(letra);

    if (!state.palabraActual.includes(letra)) {
      state.errores += 1;
    }
    
    
  }
},
    
  }
});

export default ahorcadoSlice.reducer;