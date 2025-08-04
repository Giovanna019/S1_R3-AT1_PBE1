//Importa o módulo Express para usar suas funcionalidades
const express = require('express');

const app = express();

const PORT = 8081;

app.get('/', (req, res) => {
  res.send('Servidor de Produtos está funcionando!');
});

//precisa ser a ultima linha do código
app.listen(PORT, () => {
  console.log(`Projeto 2 - Servidor de Produtos, rodando na porta ${PORT}`);
});

   