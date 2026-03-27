import { getAllUsers, getUsersByEmail, createUser, updateUserInfo, deleteUserInfo } from '../services/usersServices.js';

// Agregamos "next" como tercer parámetro en todas las funciones
export const getUsers = async (req, res, next) => {
    try {
        const users = await getAllUsers();
        res.json(users);
    } catch (error) {
        next(error); // Le pasamos el error al errorHandler
    }
};

export const getUserByEmail = async (req, res, next) => {
    try {
        const { email } = req.params;
        const user = await getUsersByEmail(email);
        if (user) res.json(user);
        else {
            const err = new Error('Usuario no encontrado');
            err.status = 404;
            next(err);
        }
    } catch (error) {
        next(error);
    }
};

export const addUser = async (req, res, next) => {
    try {
        const newUser = await createUser(req.body);
        res.status(201).json(newUser);
    } catch (error) {
        next(error);
    }
};

export const updateUser = async (req, res, next) => {
    try {
        const user = await updateUserInfo(req.params.id, req.body);
        res.json(user);
    } catch (error) {
        next(error);
    }
};

export const removeUser = async (req, res, next) => {
    try {
        const user = await deleteUserInfo(req.params.id);
        res.json({ message: 'Usuario eliminado', user });
    } catch (error) {
        next(error);
    }
};                        