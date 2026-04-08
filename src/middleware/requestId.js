function requestId(req, res, next) {
    const id =
        req.header('x-request-id') ||
        `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

    req.requestId = id;
    res.setHeader('x-request-id', id);

    next();
}

module.exports = requestId;
