import { View, Text, Button } from 'react-native'; //Importamos elementos visuales base
import { StyleSheet } from 'react-native';
export default function App() {
  return ( //Retornamos la vista
    <View>
      <Text>Bienvenido</Text>
      <Button title="Entrar" />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  titulo: {
    fontSize: 24,
    color: 'blue'
  }
});