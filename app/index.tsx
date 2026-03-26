import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  StyleSheet, 
  SafeAreaView 
} from 'react-native';

export default function CalculadoraGorjetas() {
  const [valorConta, setValorConta] = useState('');
  const calcularGorjeta = () => {
    const valorNumerico = parseFloat(valorConta);
    if (isNaN(valorNumerico)) {
      return 0;
    }

    return valorNumerico * 0.1;
  };

  const gorjeta = calcularGorjeta();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Calculadora de Gorjetas</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Digite o valor da conta:</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Ex: 150.50"
          keyboardType="numeric"
          value={valorConta}
          onChangeText={setValorConta}
        />

        <View style={styles.resultadoContainer}>
          <Text style={styles.textoInformativo}>
            A gorjeta de 10% será: 
          </Text>
          <Text style={styles.valorDestaque}>
            R$ {gorjeta.toFixed(2)}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    padding: 20,
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#1a1a1a',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  label: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    fontSize: 20,
    backgroundColor: '#fafafa',
    marginBottom: 20,
  },
  resultadoContainer: {
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  textoInformativo: {
    fontSize: 16,
    color: '#444',
  },
  valorDestaque: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#27ae60',
    marginTop: 5,
  },
});