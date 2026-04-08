const express = require('express');
const produtoRoutes = require('./routes/produtoRoutes');

const requestLogger = require('./middleware/requestLogger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const apiKeyAuth = require('./middleware/apiKeyAuth');
const requestId = require('./middleware/requestId');

const app = express();

app.use(express.json());
app.use(requestId);
app.use(requestLogger);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Protege tudo abaixo
app.use('/produtos', apiKeyAuth, produtoRoutes);

// 404
app.use(notFound);

// erro global (sempre por último)
app.use(errorHandler);

module.exports = app;
