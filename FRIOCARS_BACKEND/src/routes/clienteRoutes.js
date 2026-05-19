import express from 'express';
import pool from '../config/db.js';

const router = express.Router();

router.get('/clientes', async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM cliente");
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: "Error obteniendo clientes" });
    }
});

export default router;