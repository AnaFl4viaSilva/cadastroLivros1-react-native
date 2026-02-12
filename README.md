### 📚 Cadastro de Livros – React Native + SQLite

## 📌 Descrição

Aplicação mobile desenvolvida em React Native com Expo, utilizando SQLite local (expo-sqlite) para persistência de dados.

O sistema implementa operações de CRUD (Create, Read, Delete) para gerenciamento de livros.

## 🎯 Objetivo do Projeto

Desenvolver um aplicativo mobile que:

Permita cadastrar livros

Liste registros armazenados

Exclua livros cadastrados

Utilize banco de dados relacional local

Implemente navegação entre telas

## 🛠️ Tecnologias Utilizadas

React Native

Expo

Expo SQLite

React Navigation (Stack)

JavaScript (ES6+)

## 🗄️ Banco de Dados

O sistema utiliza SQLite local, permitindo persistência de dados no próprio dispositivo.

Estrutura da Tabela
CREATE TABLE livros (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  titulo TEXT NOT NULL,
  autor TEXT NOT NULL,
  ano TEXT NOT NULL
);

## 📱 Funcionalidades Implementadas

✔ Listagem dinâmica
✔ Exclusão de registros
✔ Persistência local de dados
✔ Navegação entre telas

## 📂 Estrutura do Projeto
cadastroLivros/
│
├── App.js
├── README.md
├── package.json
│
└── src/
    ├── database/
    │   └── db.js
    │
    └── screens/
        ├── HomeScreen.js
        ├── AddLivroScreen.js
        └── ListLivroScreen.js


## ⚙️ Instalação e Execução
1️⃣ Instalar dependências
npm install

Instalar navegação:

npm install @react-navigation/native
npx expo install react-native-screens react-native-safe-area-context
npm install @react-navigation/native-stack


Instalar SQLite:

npx expo install expo-sqlite

2️⃣ Executar aplicação
npx expo start


Escaneie o QR Code com o Expo Go.

## 🧠 Conceitos Aplicados

Componentização

Hooks (useState, useEffect)

Navegação em pilha (Stack Navigator)

Banco de dados relacional local

Operações CRUD

## 🎓 Considerações Finais

O projeto demonstra a integração entre interface mobile e banco de dados local, aplicando conceitos fundamentais de desenvolvimento mobile e persistência de dados.

A utilização do SQLite garante funcionamento e independência de serviços externos.
