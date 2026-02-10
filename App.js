import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect } from 'react';

import HomeScreen from './src/screens/HomeScreen';
import AddLivroScreen from './src/screens/AddLivroScreen';
import ListLivroScreen from './src/screens/ListLivroScreen';
import EditLivroScreen from './src/screens/EditLivroScreen';
import { createTable } from './src/database/db';


const Stack = createNativeStackNavigator();

export default function App() {
  useEffect(() => {
    createTable();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Início' }} />
        <Stack.Screen name="Add" component={AddLivroScreen} options={{ title: 'Cadastrar Livro' }} />
        <Stack.Screen name="List" component={ListLivroScreen} options={{ title: 'Lista de Livros' }} />
        <Stack.Screen name="Edit" component={EditLivroScreen} options={{ title: 'Editar Livro' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
