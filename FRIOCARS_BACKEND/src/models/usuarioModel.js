import pool from '../config/db.js';

export const obtenerUsuarioPorUsername = async (username) => {

    const query = `
        SELECT 
            U.ID_USUARIO,
            U.USERNAME,
            U.PASSWORD,
            R.NOMBRE AS ROL
        FROM USUARIO U
        INNER JOIN USUARIO_ROL UR 
            ON U.ID_USUARIO = UR.ID_USUARIO
        INNER JOIN ROL R 
            ON UR.ID_ROL = R.ID_ROL
        WHERE U.USERNAME = $1
    `;

    const result = await pool.query(query, [username]);

    return result.rows[0];

};