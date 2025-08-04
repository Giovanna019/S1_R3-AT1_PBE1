
//Importa o módulo Express para usar suas funcionalidades
const express = require('express');
app.get('/', (req, res) => {
  res.send('Servidor de Usuários está funcionando!');
});

//cria uma instãncia do express, que representa app web
const app = express();

const PORT = 8081;

//precisa ser a ultima linha do código
app.listen(PORT, () => {
  console.log(`  Projeto 1 - Servidor de Usuário, rodando na porta${PORT}`);
});
