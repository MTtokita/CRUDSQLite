const express = require('express');
const router = express.Router();
const produtoController = require('../controllers/produtoController');

// Definição das rotas exigidas
router.get('/', produtoController.listarTodos);
router.get('/:id', produtoController.buscarPorId);
router.post('/', produtoController.criar);
router.put('/:id', produtoController.atualizar);
router.delete('/:id', produtoController.remover);

module.exports = router;