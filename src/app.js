const express = require('express');
const cors = require('cors');
require('dotenv').config();

// 1. Importar el cliente de Supabase ya inicializado
const supabase = require('./config/database'); 

const authRoutes = require('./routes/auth.routes');
const transactionRoutes = require('./routes/transaction.routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
    console.log(`📡 [CONEXIÓN ENTRANTE] -> Método: ${req.method} | Endpoint: ${req.originalUrl}`);
    if (req.method === 'POST') {
        console.log(`📦 Datos enviados por el celular:`, JSON.stringify(req.body, null, 2));
    }
    console.log(`---------------------------------------------------`);
    next();
});

app.use('/api/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);

app.get('/', (req, res) => {
    res.status(200).send('API RESTful con Node.js y Supabase Funcionando Correctamente.');
});

app.listen(PORT, () => {
    console.log(` Servidor levantado exitosamente en el puerto ${PORT}`);
    console.log(` URL de transacciones: http://localhost:${PORT}/api/transactions`);
    console.log(`------------------------------------------------`);
});