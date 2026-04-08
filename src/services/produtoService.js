const produtoRepository = require('../repositories/produtoRepository');
const httpError = require('../utils/httpError');

function listarProdutos() {
    return produtoRepository.listar();
}

function criarProduto({ nome, quantidade }) {
    validarCamposCriacao({ nome, quantidade });

    return produtoRepository.criar({
        nome: String(nome).trim(),
        quantidade: Number(quantidade),
    });
}

function atualizarProduto(id, { nome, quantidade }) {
    if (!Number.isInteger(id) || id <= 0) {
        throw httpError(400, 'ID inválido');
    }

    if (nome == null && quantidade == null) {
        throw httpError(400, 'Informe ao menos um campo para atualizar');
    }
    if (nome != null && String(nome).trim() === '') {
        throw httpError(400, 'Nome não pode ser vazio');
    }
    if (quantidade != null) {
        if (Number.isNaN(Number(quantidade))) throw httpError(400, 'Quantidade inválida');
        if (Number(quantidade) < 0) throw httpError(400, 'Quantidade não pode ser negativa');
    }

    const atualizado = produtoRepository.atualizar(id, {
        nome: nome != null ? String(nome).trim() : undefined,
        quantidade: quantidade != null ? Number(quantidade) : undefined,
    });

    if (!atualizado) throw httpError(404, 'Produto não encontrado');
    return atualizado;
}

function removerProduto(id) {
    if (!Number.isInteger(id) || id <= 0) {
        throw httpError(400, 'ID inválido');
    }

    const ok = produtoRepository.remover(id);
    if (!ok) throw httpError(404, 'Produto não encontrado');
}

function validarCamposCriacao({ nome, quantidade }) {
    if (!nome || String(nome).trim() === '') {
        throw httpError(400, 'Nome é obrigatório');
    }
    if (quantidade == null || Number.isNaN(Number(quantidade))) {
        throw httpError(400, 'Quantidade é obrigatória');
    }
    if (Number(quantidade) < 0) {
        throw httpError(400, 'Quantidade não pode ser negativa');
    }
}

module.exports = {
    listarProdutos,
    criarProduto,
    atualizarProduto,
    removerProduto,
};
