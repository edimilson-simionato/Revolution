const logger = require('../utils/logger');

function requestLogger(req, res, next) {
    const startedAt = Date.now();

    res.on('finish', () => {
        const ms = Date.now() - startedAt;

        logger.info('HTTP request', {
            requestId: req.requestId,
            method: req.method,
            path: req.originalUrl,
            status: res.statusCode,
            ms,
        });
    });

    next();
}

module.exports = requestLogger;
