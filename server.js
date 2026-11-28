const express = require("express");
const app = express();

app.use(express.json());

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

let produtos = [
  { id: 1, nome: "Camiseta", preco: 59.9, estoque: 10 },
  { id: 2, nome: "Tênis", preco: 199.9, estoque: 5 },
];
let proximoIdProduto = 3;

let categorias = [
  { id: 1, nome: "Roupas" },
  { id: 2, nome: "Calçados" },
];
let proximoIdCategoria = 3;

app.get("/", (req, res) => {
  res.json({ status: "ok", servico: "LojinhaAPI" });
});

app.get("/produtos", (req, res) => {
  const { nome } = req.query;
  let resultado = produtos;

  if (nome) {
    resultado = produtos.filter((p) =>
      p.nome.toLowerCase().includes(nome.toLowerCase())
    );
  }

  res.json(resultado);
});

app.get("/produtos/:id", (req, res) => {
  const id = Number(req.params.id);
  const produto = produtos.find((p) => p.id === id);

  if (!produto) {
    return res.status(404).json({ erro: "Produto nao encontrado" });
  }

  res.json(produto);
});

app.post("/produtos", (req, res) => {
  const { nome, preco, estoque } = req.body;

  if (!nome || typeof preco !== "number" || preco <= 0) {
    return res
      .status(400)
      .json({ erro: "Informe 'nome' e um 'preco' numerico maior que zero" });
  }

  const novoProduto = {
    id: proximoIdProduto++,
    nome,
    preco,
    estoque: estoque ?? 0,
  };
  produtos.push(novoProduto);

  res.status(201).json(novoProduto);
});

app.delete("/produtos/:id", (req, res) => {
  const id = Number(req.params.id);
  const existe = produtos.some((p) => p.id === id);

  if (!existe) {
    return res.status(404).json({ erro: "Produto nao encontrado" });
  }

  produtos = produtos.filter((p) => p.id !== id);

  res.status(204).send();
});

app.get("/categorias", (req, res) => {
  res.json(categorias);
});

const PORTA = 3000;
app.listen(PORTA, () => {
  console.log(`LojinhaAPI rodando em http://localhost:${PORTA}`);
});
