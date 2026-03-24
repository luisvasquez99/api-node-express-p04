import { getAllUsers, getUsersByEmail, createUser, updateUserInfo, deleteUserInfo } from '../services/usersServices.js';

export const getUsers = async (req, res) => {
    try {
        const users = await getAllUsers();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getUserByEmail = async (req, res) => {
    try {
        const { email } = req.params;
        const user = await getUsersByEmail(email);
        if (user) res.json(user);
        else res.status(404).json({ message: 'Usuario no encontrado' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const addUser = async (req, res) => {
    try {
        const newUser = await createUser(req.body);
        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// NUEVOS MÉTODOS PARA EL CONTROLADOR
export const updateUser = async (req, res) => {
    try {
        const user = await updateUserInfo(req.params.id, req.body);
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const removeUser = async (req, res) => {
    try {
        const user = await deleteUserInfo(req.params.id);
        res.json({ message: 'Usuario eliminado', user });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};