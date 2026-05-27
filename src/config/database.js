const { createClient } = require('@supabase/supabase-js');
const ws = require('ws'); // 👈 Importamos el paquete que acabas de instalar
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

// Inicializamos el cliente pasándole "ws" como transporte de Realtime
const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: false
  },
  realtime: {
    transport: ws // 👈 Aquí le damos el WebSocket que Node v20 no trae nativo
  }
});

console.log('===================================================');
console.log('📡 Cliente de Supabase (PostgreSQL) Inicializado');
console.log('===================================================');

module.exports = supabase;