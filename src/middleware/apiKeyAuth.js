const httpError = require('../utils/httpError');

function apiKeyAuth(req, res, next) {
    // Opcional: liberar preflight CORS (se você usar frontend depois)
    if (req.method === 'OPTIONS') return next();

    const apiKey = req.header('x-api-key');
    const expected = process.env.API_KEY;

    if (!expected) {
        // Falha de configuração do servidor (não do cliente)
        return next(httpError(500, 'API_KEY não configurada no servidor'));
    }

    if (!apiKey || apiKey !== expected) {
        return next(httpError(401, 'Não autorizado'));
    }

    return next();
}

module.exports = apiKeyAuth;
