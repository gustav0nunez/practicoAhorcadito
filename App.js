import React from 'react';
import { Provider } from 'react-redux';
import store from './src/redux/store';
import JuegoAhorcado from './src/components/JuegoAhorcado';

export default function App() {
  return (
    <Provider store={store}>
      <JuegoAhorcado />
    </Provider>
  );
}