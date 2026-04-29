import { configureStore } from '@reduxjs/toolkit'
import ahorcadoReducer from '../redux/ahorcadoSlice'

export default configureStore({
 reducer: {
    ahorcado: ahorcadoReducer
 },
})

