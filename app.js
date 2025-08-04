//Importa o módulo Express para usar suas funcionalidades
const express = require('express');

app.get('/', (req, res) => {
  res.send('Servidor de Pedidos está funcionando!');
});

//cria uma instãncia do express, que represesnta app web
const app = express();

const PORT = 8081;

//precisa ser a ultima linha do código
app.listen(PORT, () => {
  console.log(` Servidor de Pedidos rodando na porta ${PORT}`);
});