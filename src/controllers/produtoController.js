const db = require('../config/database');

// 1. Listar todos os registros (GET /produtos)
exports.listarTodos = (req, res) => {
    const sql = 'SELECT * FROM produtos';
    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
};

// 2. Buscar um registro por ID (GET /produtos/:id)
exports.buscarPorId = (req, res) => {
    const { id } = req.params;
    const sql = 'SELECT * FROM produtos WHERE id = ?';
    db.get(sql, [id], (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (!row) {
            return res.status(404).json({ message: 'Produto não encontrado.' });
        }
        res.json(row);
    });
};

// 3. Criar um novo registro (POST /produtos)
exports.criar = (req, res) => {
    const { nome, preco, quantidade } = req.body;
    
    if (!nome || !preco || !quantidade) {
        return res.status(400).json({ message: 'Por favor, preencha todos os campos (nome, preco, quantidade).' });
    }

    const sql = 'INSERT INTO produtos (nome, preco, quantidade) VALUES (?, ?, ?)';
    db.run(sql, [nome, preco, quantidade], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({
            id: this.lastID,
            nome,
            preco,
            quantidade
        });
    });
};

// 4. Atualizar um registro existente (PUT /produtos/:id)
exports.atualizar = (req, res) => {
    const { id } = req.params;
    const { nome, preco, quantidade } = req.body;

    if (!nome || !preco || !quantidade) {
        return res.status(400).json({ message: 'Por favor, preencha todos os campos.' });
    }

    const sql = 'UPDATE produtos SET nome = ?, preco = ?, quantidade = ? WHERE id = ?';
    db.run(sql, [nome, preco, quantidade, id], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ message: 'Produto não encontrado para atualização.' });
        }
        res.json({ message: 'Produto atualizado com sucesso!', id, nome, preco, quantidade });
    });
};

// 5. Remover um registro (DELETE /produtos/:id)
exports.remover = (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM produtos WHERE id = ?';

    db.run(sql, [id], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ message: 'Produto não encontrado para exclusão.' });
        }
        res.json({ message: `Produto com ID ${id} deletado com sucesso.` });
    });
};