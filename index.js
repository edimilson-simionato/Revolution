require('dotenv').config();

const app = require('./src/app');

const PORT = Number(process.env.PORT);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
