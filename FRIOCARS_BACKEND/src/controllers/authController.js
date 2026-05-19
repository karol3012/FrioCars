import { obtenerUsuarioPorUsername } 
from '../models/usuarioModel.js';

export const login = async (req, res) => {

    try {

        const { username, password } = req.body;

        const usuario = await 
        obtenerUsuarioPorUsername(username);

        if (!usuario) {

            return res.status(401).json({
                message: 'Usuario no encontrado'
            });

        }

        if (usuario.password !== password) {

            return res.status(401).json({
                message: 'Contraseña incorrecta'
            });

        }

        res.json({
            message: 'Login exitoso',
            usuario: {
                id: usuario.id_usuario,
                username: usuario.username,
                rol: usuario.rol
            }
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Error en login'
        });

    }

};