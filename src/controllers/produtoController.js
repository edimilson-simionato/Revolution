const produtoService = require('../services/produtoService');

function listar(req, res) {
  const produtos = produtoService.listarProdutos();
  return res.json(produtos);
}

function criar(req, res) {
  const { nome, quantidade } = req.body;
  const produto = produtoService.criarProduto({ nome, quantidade });
  return res.status(201).json(produto);
}

function atualizar(req, res) {
  const id = Number(req.params.id);
  const { nome, quantidade } = req.body;

  const produto = produtoService.atualizarProduto(id, { nome, quantidade });
  return res.json(produto);
}

function remover(req, res) {
  const id = Number(req.params.id);

  produtoService.removerProduto(id);
  return res.status(204).send();
}

module.exports = { listar, criar, atualizar, remover };
