const pool = require('../config/db');

async function createArchivo(req, res) {
  try {
    const { bucket, tipo_archivo, ruta_archivo } = req.body;
    if (!ruta_archivo) return res.status(400).json({ message: 'ruta_archivo requerido' });
    
    // Validar formato de ruta_archivo (debe ser URL o path válido)
    if (typeof ruta_archivo !== 'string' || ruta_archivo.trim().length === 0) {
      return res.status(400).json({ message: 'La ruta del archivo debe ser una cadena válida' });
    }
    
    const [result] = await pool.execute('INSERT INTO archivo (bucket, tipo_archivo, ruta_archivo) VALUES (?, ?, ?)', [bucket || null, tipo_archivo || null, ruta_archivo]);
    return res.status(201).json({ id_archivo: result.insertId });
  } catch (err) {
    console.error('Error al crear archivo:', err);
    return res.status(500).json({ message: 'Error al registrar archivo', error: err.message });
  }
}

async function listArchivos(req, res) {
  try {
    const [rows] = await pool.execute('SELECT * FROM archivo');
    return res.json(rows);
  } catch (err) {
    console.error('Error al listar archivos:', err);
    return res.status(500).json({ message: 'Error al obtener los archivos', error: err.message });
  }
}

module.exports = { createArchivo, listArchivos };
