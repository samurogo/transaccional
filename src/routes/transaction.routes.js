const express = require('express');
const router = express.Router();
const txController = require('../controllers/transaction.controller');

// Endpoints del CRUD Transaccional
router.get('/', txController.getAll);          // GET -> Obtener todo
router.post('/', txController.create);        // POST -> Crear uno nuevo
router.put('/:id', txController.update);      // PUT -> Modificar por ID
router.delete('/:id', txController.delete);   // DELETE -> Eliminar por ID

module.exports = router;