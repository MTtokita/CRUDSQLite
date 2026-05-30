const express = require('express');
const produtoRoutes = require('./src/routes/produtoRoutes');

const app = express();
const PORT = 3000;

// Middleware para tratar requisições JSON (substituto do body-parser)
app.use(express.json());

// Rotas da API
app.use('/produtos', produtoRoutes);

// Inicialização do servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando com sucesso na porta ${PORT}`);
});