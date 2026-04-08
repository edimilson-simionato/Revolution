const logger = require('../utils/logger');

function errorHandler(err, req, res, next) {
    // Se algum handler já começou a responder, delega ao Express
    if (res.headersSent) return next(err);

    // Status padrão
    const status =
        err.statusCode && Number.isInteger(err.statusCode) ? err.statusCode : 500;

    logger.error('HTTP error', {
        requestId: req.requestId,
        method: req.method,
        path: req.originalUrl,
        status,
        message: err.message,
        code: err.code,
        stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
    });

    // Em 500, não exponha detalhes
    const message = status >= 500 ? 'Erro interno no servidor' : err.message;

    res.status(status).json({
        erro: message,
        code: err.code,
        requestId: req.requestId,
    });
}

module.exports = errorHandler;
