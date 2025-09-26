// import express
const express = require('express');

//create a new express app
require('dotenv').config();
const app = express();
const { init, pool } = require('./db');

//create a new port
const PORT = process.env.PORT || 3000;


// middleware to parse the body of the request JSON
app.use(express.json());

// Inicialización de base de datos (PostgreSQL)
init().then(() => console.log('DB ready')).catch((e) => {
    console.error('DB init error', e);
    process.exit(1);
});

// GET /users
app.get('/users', async (req, res) => {
    try {
        const { rows } = await pool.query('SELECT id, name, email, created_at FROM users ORDER BY id ASC');
        res.json(rows);
    } catch (e) {
        res.status(500).json({ error: 'DB error' });
    }
});

// GET /users/:id
app.get('/users/:id', async (req, res) => {
    const id = Number(req.params.id);
    try {
        const { rows } = await pool.query('SELECT id, name, email, created_at FROM users WHERE id = $1', [id]);
        const user = rows[0];
        if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
        res.json(user);
    } catch (e) {
        res.status(500).json({ error: 'DB error' });
    }
});

// POST /users
// Crear un nuevo usuario
// Body JSON esperado: { name: string, email: string }

app.post('/users', async (req, res) => {
    const { name, email } = req.body || {};
    if (!name || !email) {
        return res.status(400).json({ error: 'Nombre y email son requeridos' });
    }
    try {
        const { rows } = await pool.query(
            'INSERT INTO users(name, email) VALUES ($1, $2) RETURNING id, name, email, created_at',
            [name, email]
        );
        res.status(201).json(rows[0]);
    } catch (e) {
        if (e.code === '23505') return res.status(409).json({ error: 'Email ya existe' });
        res.status(500).json({ error: 'DB error' });
    }
});

/**
 * DELETE /users/:id
 * Elimina un usuario por id
 */
app.delete('/users/:id', async (req, res) => {
    const id = Number(req.params.id);
    try {
        const { rowCount } = await pool.query('DELETE FROM users WHERE id = $1', [id]);
        if (rowCount === 0) return res.status(404).json({ error: 'Usuario no encontrado' });
        return res.status(204).send();
    } catch (e) {
        res.status(500).json({ error: 'DB error' });
    }
});




//start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});