const supabase = require('../config/database');

// 📝 REGISTRO DE USUARIOS
exports.register = async (req, res) => {
    const { name, email, password } = req.body;
    
    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Todos los campos son obligatorios.' });
    }

    try {
        console.log(`🔎 Verificando si existe el correo: ${email}`);
        
        // 1. Validar si ya existe
        const { data: existingUser, error: checkError } = await supabase
            .from('users')
            .select('email')
            .eq('email', email)
            .maybeSingle(); // Evita que truene si no encuentra nada

        if (existingUser) {
            console.log(`⚠️ El correo ${email} ya existe en Supabase.`);
            return res.status(400).json({ message: 'Este correo electrónico ya está registrado.' });
        }

        console.log(`🚀 Insertando nuevo usuario en Supabase...`);

        // 2. Insertar en la base de datos remota
        const { data, error } = await supabase
            .from('users')
            .insert([{ name, email, password }])
            .select(); // 👈 Obligatorio para que devuelva el registro creado

        if (error) {
            console.error("❌ Error directo de Supabase al insertar:", error);
            throw error;
        }

        console.log(`✅ Usuario creado exitosamente en la nube:`, data[0]);

        res.status(201).json({ 
            message: 'Usuario creado con éxito en Supabase.', 
            user: data[0] 
        });
    } catch (error) {
        console.error("❌ Falló el catch de registro:", error.message);
        res.status(500).json({ message: 'Error en el servidor al registrar', error: error.message });
    }
};

// 🔐 INICIO DE SESIÓN (LOGIN)
exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        console.log(`🔑 Intentando validar login para: ${email}`);

        // Buscar el usuario que coincida exactamente en correo Y contraseña
        const { data: user, error } = await supabase
            .from('users')
            .select('*')
            .eq('email', email)
            .eq('password', password)
            .maybeSingle(); // Retorna el objeto o null si no coincide

        if (error) {
            console.error("❌ Error de Supabase en el Login:", error);
            throw error;
        }

        if (!user) {
            console.log(`❌ No se encontró ningún usuario con esas credenciales.`);
            return res.status(401).json({ message: 'El correo o la contraseña son incorrectos.' });
        }

        console.log(`🎯 Login Exitoso para: ${user.name}`);

        res.status(200).json({ 
            message: 'Acceso concedido.', 
            user: { id: user.id, name: user.name, email: user.email } 
        });
    } catch (error) {
        console.error("❌ Falló el catch de login:", error.message);
        res.status(500).json({ message: 'Error en el servidor al iniciar sesión', error: error.message });
    }
};