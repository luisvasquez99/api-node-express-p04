import { pool } from '../db.js';

export const getAllUsers = async () => {
    const result = await pool.query('SELECT * FROM doc.usuarios');
    return result.rows;
};

export const getUsersByEmail = async (email) => {
    const result = await pool.query('SELECT * FROM doc.usuarios WHERE email = $1', [email]);
    return result.rows[0];
};

// Asegúrate de tener esta función:
export const createUser = async (userData) => {
    const { nombre, email, password } = userData;
    const result = await pool.query(
        'INSERT INTO doc.usuarios (nombre, email, password) VALUES ($1, $2, $3) RETURNING *',
        [nombre, email, password]
    );
    return result.rows[0];
};
// Paso 14: Actualizar usuario
export const updateUserInfo = async (id, userData) => {
    const { nombre, email, password } = userData;
    const result = await pool.query(
        'UPDATE doc.usuarios SET nombre = $1, email = $2, password = $3 WHERE id = $4 RETURNING *',
        [nombre, email, password, id]
    );
    return result.rows[0];
};

// Paso 15: Eliminar usuario
export const deleteUserInfo = async (id) => {
    const result = await pool.query('DELETE FROM doc.usuarios WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
};