let produtos = [];
let proximoId = 1;

function listar() {
    return produtos;
}

function criar({ nome, quantidade }) {
    const produto = { id: proximoId++, nome, quantidade };
    produtos.push(produto);
    return produto;
}

function atualizar(id, { nome, quantidade }) {
    const idx = produtos.findIndex(p => p.id === id);
    if (idx < 0) return null;

    const atual = produtos[idx];
    const novo = {
        ...atual,
        ...(nome !== undefined ? { nome } : {}),
        ...(quantidade !== undefined ? { quantidade } : {}),
    };

    produtos[idx] = novo;
    return novo;
}

function remover(id) {
    const antes = produtos.length;
    produtos = produtos.filter(p => p.id !== id);
    return produtos.length !== antes;
}

module.exports = { listar, criar, atualizar, remover };
