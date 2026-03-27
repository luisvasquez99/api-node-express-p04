import { body, validationResult } from 'express-validator';

export const runValidations = (req, res, next) => {
    // 1. Mensaje para saber si entramos al escudo
    console.log("🛡️ --> Entrando al middleware de validaciones..."); 
    console.log("📦 --> Datos recibidos:", req.body);

    const errors = validationResult(req);
    
    if (!errors.isEmpty()) {
        // 2. Mensaje si atrapa errores
        console.log("❌ --> ¡Alto ahí! Se encontraron errores:", errors.array()); 
        return res.status(400).json({
            status: 'error',
            errors: errors.array()
        });
    }
    
    // 3. Mensaje si todo está bien
    console.log("✅ --> Todo correcto, dejando pasar hacia la base de datos...");
    next();
};

export const validateUser = [
    body('nombre').notEmpty().withMessage('El nombre no puede estar vacío'),
    body('email').isEmail().withMessage('Debe proporcionar un email válido'),
    body('password').isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),
    runValidations 
];