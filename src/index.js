import express from 'express';
import dotenv from 'dotenv';
// Comentamos esta línea temporalmente para ver si el servidor arranca solo
import usersRouter from './routes/users.js'; 

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/users', usersRouter); 

app.get('/', (req, res) => {
    res.send('Servidor vivo y sin errores.');
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor en http://localhost:${PORT}`);
});