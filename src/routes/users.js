import { Router } from 'express';
import { getUsers, getUserByEmail, addUser, updateUser, removeUser } from '../controllers/usersController.js';

// 1. Importamos el validador
import { validateUser } from '../middlewares/validators.js';

const router = Router();

router.get('/', getUsers);
router.get('/email/:email', getUserByEmail);

// 2. Colocamos 'validateUser' justo en medio de la ruta y el controlador
router.post('/', validateUser, addUser);

router.put('/:id', updateUser);
router.delete('/:id', removeUser);

export default router;