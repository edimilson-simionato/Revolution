function notFound(req, res) {
    res.status(404).json({
        erro: 'Rota não encontrada',
        path: req.originalUrl,
        requestId: req.requestId,
    });
}

module.exports = notFound;
