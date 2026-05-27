const supabase = require('../config/database');

// GET - Obtener todas las transacciones
exports.getAll = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('transactions')
            .select('*');

        if (error) throw error;
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener transacciones', error: error.message });
    }
};

// POST - Crear transacción
exports.create = async (req, res) => {
    const { description, amount, type } = req.body;
    try {
        const { data, error } = await supabase
            .from('transactions')
            .insert([{ description, amount, type }])
            .select();

        if (error) throw error;
        res.status(201).json({ message: 'Creado con éxito', data: data[0] });
    } catch (error) {
        res.status(500).json({ message: 'Error al crear transacción', error: error.message });
    }
};

// PUT - Actualizar transacción
exports.update = async (req, res) => {
    const { id } = req.params;
    const { description, amount, type } = req.body;
    try {
        const { data, error } = await supabase
            .from('transactions')
            .update({ description, amount, type })
            .eq('id', id)
            .select();

        if (error) throw error;
        res.status(200).json({ message: 'Actualizado con éxito', data: data[0] });
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar', error: error.message });
    }
};

// DELETE - Eliminar transacción
exports.delete = async (req, res) => {
    const { id } = req.params;
    try {
        const { error } = await supabase
            .from('transactions')
            .delete()
            .eq('id', id);

        if (error) throw error;
        res.status(200).json({ message: 'Eliminado con éxito' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar', error: error.message });
    }
};