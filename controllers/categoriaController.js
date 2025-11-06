const pool = require('../config/db');

async function listCategorias(req, res) {
  try {
    const [rows] = await pool.execute('SELECT * FROM categoria_gasto');
    return res.json(rows);
  } catch (err) {
    console.error('Error al listar categorías:', err);
    return res.status(500).json({ message: 'Error al obtener las categorías de gasto', error: err.message });
  }
}

async function createCategoria(req, res) {
  try {
    const { nombre_categoria } = req.body;
    if (!nombre_categoria) return res.status(400).json({ message: 'nombre_categoria requerido' });
    
    // Verificar si ya existe una categoría con ese nombre
    const [exists] = await pool.execute('SELECT id_categoria_gasto FROM categoria_gasto WHERE nombre_categoria = ?', [nombre_categoria]);
    if (exists && exists.length > 0) {
      return res.status(409).json({ message: 'Ya existe una categoría con ese nombre' });
    }
    
    const [result] = await pool.execute('INSERT INTO categoria_gasto (nombre_categoria) VALUES (?)', [nombre_categoria]);
    return res.status(201).json({ id_categoria_gasto: result.insertId });
  } catch (err) {
    console.error('Error al crear categoría:', err);
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Ya existe una categoría con ese nombre' });
    }
    return res.status(500).json({ message: 'Error al crear categoría de gasto', error: err.message });
  }
}

module.exports = { listCategorias, createCategoria };
