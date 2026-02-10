import { View, Text, Button, FlatList, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import { getLivros, deleteLivro } from '../database/db';

export default function ListLivroScreen({navigation}) {
  const [livros, setLivros] = useState([]);

  async function carregar() {
    const dados = await getLivros();
    setLivros(dados);
  }

  useEffect(() => {
    carregar();
  }, []);

  async function excluir(id) {
    await deleteLivro(id);
    carregar();
  }

  return (
    <FlatList
      data={livros}
      keyExtractor={item => item.id.toString()}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <Text>
            {item.titulo} — {item.autor} ({item.ano})
          </Text>
          <Button title="Editar" onPress={() => navigation.navigate('Edit', { livro: item })} />
          <Button title="Excluir" onPress={() => excluir(item.id)} />
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 10,
    borderBottomWidth: 1
  }
});
