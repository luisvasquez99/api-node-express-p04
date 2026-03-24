import { Router } from 'express';
// Importamos las funciones con los nombres exactos que pusiste en el controlador
import { 
    getUsers, 
    getUserByEmail, 
    addUser, 
    updateUser, 
    removeUser 
} from '../controllers/usersController.js';

const router = Router();

// Definición de rutas (Endpoints)
router.get('/', getUsers);
router.get('/email/:email', getUserByEmail);
router.post('/', addUser);
router.put('/:id', updateUser);
router.delete('/:id', removeUser);

export default router;