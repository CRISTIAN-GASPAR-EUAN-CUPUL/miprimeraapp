import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function DetalleScreen({ route, navigation }) {
  const { nombre } = route.params;
  const [contador, setContador] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Pantalla de Detalle</Text>
      <Text style={styles.saludo}>Hola, {nombre || 'Usuario'}!</Text>
      <Text style={styles.contador}>Contador: {contador}</Text>
      <Button title="Sumar +1" onPress={() => setContador(contador + 1)} />
      <View style={styles.separador} />
      <Button title="Volver" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    color: 'blue',
    marginBottom: 10,
  },
  saludo: {
    fontSize: 18,
    marginBottom: 20,
  },
  contador: {
    fontSize: 20,
    marginBottom: 10,
  },
  separador: {
    height: 10,
  },
});
