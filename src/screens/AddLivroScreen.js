import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useState } from 'react';
import { insertLivro } from '../database/db';

export default function AddLivroScreen({ navigation }) {
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [ano, setAno] = useState('');

  async function salvar() {
  if (!titulo || !autor || !ano) {
    Alert.alert('Erro', 'Preencha todos os campos');
    return;
  }

  await insertLivro(titulo, autor, ano);
  navigation.goBack();
}


  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Título"
        style={styles.input}
        value={titulo}
        onChangeText={setTitulo}
      />
      <TextInput
        placeholder="Autor"
        style={styles.input}
        value={autor}
        onChangeText={setAutor}
      />
      <TextInput
        placeholder="Ano"
        style={styles.input}
        value={ano}
        onChangeText={setAno}
        keyboardType="numeric"
      />
      <Button title="Salvar" onPress={salvar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10
  }
});
