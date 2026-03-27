import { pool } from '../db.js';
// 1. Importamos la librería de encriptación arriba de todo
import bcrypt from 'bcryptjs';

export const getAllUsers = async () => {
    const result = await pool.query('SELECT * FROM doc.usuarios');
    return result.rows;
};

export const getUsersByEmail = async (email) => {
    const result = await pool.query('SELECT * FROM doc.usuarios WHERE email = $1', [email]);
    return result.rows[0];
};

// 2. MODIFICAMOS ESTA FUNCIÓN para encriptar la contraseña antes de guardarla
export const createUser = async (userData) => {
    const { nombre, email, password } = userData;
    
    // Generamos una "sal" (texto aleatorio para hacer la encriptación más fuerte)
    const salt = await bcrypt.genSalt(10);
    // Encriptamos la contraseña mezclándola con la sal
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // Guardamos en la BD, ¡pero pasamos 'hashedPassword' en lugar de 'password'!
    const result = await pool.query(
        'INSERT INTO doc.usuarios (nombre, email, password) VALUES ($1, $2, $3) RETURNING *',
        [nombre, email, hashedPassword] 
    );
    return result.rows[0];
};

export const updateUserInfo = async (id, userData) => {
    const { nombre, email, password } = userData;
    const result = await pool.query(
        'UPDATE doc.usuarios SET nombre = $1, email = $2, password = $3 WHERE id = $4 RETURNING *',
        [nombre, email, password, id]
    );
    return result.rows[0];
};

export const deleteUserInfo = async (id) => {
    const result = await pool.query('DELETE FROM doc.usuarios WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
};