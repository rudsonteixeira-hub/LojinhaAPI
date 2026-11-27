const express = require("express");

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  const agora = new Date().toISOString();
  console.log(`[${agora}] ${req.method} ${req.url}`);
  next();
});

const produtos = [
  { id: 1, nome: "Camiseta", preco: 59.9, estoque: 10 },
  { id: 2, nome: "Tênis", preco: 199.9, estoque: 5 },
];

const categorias = [
  { id: 1, nome: "Roupas" },
  { id: 2, nome: "Calçados" },
];

app.get("/", (req, res) => {
  res.json({ status: "ok", servico: "LojinhaAPI" });
});

app.get("/produtos", (req, res) => {
  res.json(produtos);
});

app.get("/categorias", (req, res) => {
  res.json(categorias);
});

const PORTA = 3000;
app.listen(PORTA, () => {
  console.log(`LojinhaAPI rodando em http://localhost:${PORTA}`);
});
