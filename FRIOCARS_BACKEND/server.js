import express from 'express';
import cors from 'cors';
import pool from './src/config/db.js';
import authRoutes from './src/routes/authRoutes.js';
import productoRoutes from './src/routes/productoRoutes.js';
import ventaRoutes from './src/routes/ventaRoutes.js';
import clienteRoutes from './src/routes/clienteRoutes.js';

const app = express(); // 🔥 PRIMERO SE CREA

app.use('/api', clienteRoutes);
app.use(cors());
app.use(express.json());
app.use('/api', ventaRoutes);

app.use('/api', authRoutes);
app.use('/api', productoRoutes); // 🔥 DESPUÉS

app.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');

        res.json({
            message: 'Servidor funcionando correctamente',
            time: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({
            error: 'Error conectando a la base de datos'
        });
    }
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});