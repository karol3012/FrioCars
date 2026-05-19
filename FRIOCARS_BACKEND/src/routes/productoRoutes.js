import express from 'express';
import {
    crear,
    listar,
    obtenerPorId,
    actualizar,
    eliminar
} from '../controllers/productoController.js';

const router = express.Router();

router.post('/productos', crear);
router.get('/productos', listar);
router.get('/productos/:id', obtenerPorId);
router.put('/productos/:id', actualizar);
router.delete('/productos/:id', eliminar);

export default router;