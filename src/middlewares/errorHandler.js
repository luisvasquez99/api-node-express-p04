// src/middlewares/errorHandler.js

export const errorHandler = (err, req, res, next) => {
    // Imprimimos el error en consola para nosotros los desarrolladores
    console.error(err.stack);

    // Revisamos si el error ya trae un código de estado (ej. 404), si no, usamos 500
    const statusCode = err.status || 500;

    // Respondemos al cliente con un formato estándar JSON
    res.status(statusCode).json({
        error: err.message || 'Error interno del servidor'
    });
};