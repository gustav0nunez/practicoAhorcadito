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
      state.palabraActual = bancoDePalabras[indiceAleatorio];
      state.letrasUsadas = [];
      state.errores = 0;
      state.estatus = "jugando";
    },

    presionarLetra: (state, action) => {
      const letra = action.payload;

      if (state.estatus !== 'jugando' || state.letrasUsadas.includes(letra)) return;

      state.letrasUsadas.push(letra);

      if (!state.palabraActual.includes(letra)) {
        state.errores += 1;
      }

      if (state.errores >= 6) {
        state.estatus = 'perdió';
      }

      const todasAdivinadas = state.palabraActual
        .split('')
        .every((l) => state.letrasUsadas.includes(l));

      if (todasAdivinadas) {
        state.estatus = 'ganó';
      }
    },
  }
});


export const { iniciarJuego, presionarLetra } = ahorcadoSlice.actions;

export default ahorcadoSlice.reducer;