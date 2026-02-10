import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useState } from 'react';
import { updateLivro } from '../database/db';

export default function EditLivroScreen({ route, navigation }) {
  const { livro } = route.params;

  const [titulo, setTitulo] = useState(livro.titulo);
  const [autor, setAutor] = useState(livro.autor);
  const [ano, setAno] = useState(livro.ano);

  async function salvar() {
    if (!titulo || !autor || !ano) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    await updateLivro(livro.id, titulo, autor, ano);
    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} value={titulo} onChangeText={setTitulo} />
      <TextInput style={styles.input} value={autor} onChangeText={setAutor} />
      <TextInput style={styles.input} value={ano} onChangeText={setAno} keyboardType="numeric" />
      <Button title="Atualizar" onPress={salvar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10
  }
});
