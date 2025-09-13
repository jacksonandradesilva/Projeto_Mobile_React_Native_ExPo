import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Image } from 'react-native';

export default function App() {
  const [precoAlcool, setprecoAlcool] = useState('');
  const [precoGasolina, setprecoGasolina] = useState('');
  const [resultado, setResultado] = useState('');

  function calcular() {
    const alcool = parseFloat(precoAlcool.replace(',', '.'));
    const gasolina = parseFloat(precoGasolina.replace(',', '.'));

    if (isNaN(alcool) || isNaN(gasolina)) {
      setResultado('Por favor, informe preços válidos.');
      return;
    }

    const proporcao = alcool / gasolina;

    if (proporcao < 0.7) {
      setResultado('É melhor abastecer com Álcool.');
    } else {
      setResultado('É melhor abastecer com Gasolina.');
    }
  }

  function limpar() {
    setprecoAlcool('');
    setprecoGasolina('');
    setResultado('');
  }

  return (
    <View style={styles.container}>
      <Image
        source={require('./assets/posto_gasolina.png')}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style ={styles.titulo}>Qual a Melhor Opção?</Text>

      <View style={styles.inputGroup}>
        <Text>Álcool (preço por Litro):</Text>
        <TextInput
          style={styles.input}
          value={precoAlcool}
          onChangeText={setprecoAlcool}
          placeholder="Ex: 3,56"
          keyboardType="numeric"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text>Gasolina (preço por Litro):</Text>
        <TextInput
          style={styles.input}
          value={precoGasolina}
          onChangeText={setprecoGasolina}
          placeholder="Ex: 4,96"
          keyboardType="numeric"
        />
      </View>

      <View style={styles.botoes}>
        <Button title="Calcular" onPress={calcular} />
      </View>

      <View style={styles.botao}>
        <Button title="Resetar" onPress={limpar}  />
      </View>

      <StatusBar style="auto" />

      {resultado ? <Text style={styles.resultado}>{resultado}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
    backgroundColor: '#D6C1A6',
    alignItems: 'center',
  },
  image: {
    width: 200,
    height: 150,
    marginBottom: 20,
  },
  inputGroup: {
    width: '100%',
    marginBottom: 15,
  },
  input: {
    height: 40,
    borderColor: '#999',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginTop: 5,
  },
  botoes: {
    marginTop: 10,
    width: '100%',
  },
  botao: {
    marginTop: 10,
    width: '100%',
    backgroundColor: '#808080',
  },
  resultado: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: 'bold',
  },
  titulo: {
    fontSize: 24,       // tamanho maior em pixels
    fontWeight: 'bold', // opcional para deixar em negrito
    marginBottom: 20,   // espaçamento opcional
  },
});