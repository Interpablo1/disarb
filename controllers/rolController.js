const pool = require('../config/db');

async function listRoles(req, res) {
  try {
    const [rows] = await pool.execute('SELECT id_rol, nombre_rol FROM rol');
    return res.json(rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Error interno' });
  }
}

async function createRole(req, res) {
  try {
    const { nombre_rol } = req.body
    if (!nombre_rol) return res.status(400).json({ message: 'nombre_rol requerido' })
    const [result] = await pool.execute('INSERT INTO rol (nombre_rol) VALUES (?)', [nombre_rol])
    const insertId = result.insertId
    return res.status(201).json({ id_rol: insertId, nombre_rol })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ message: 'Error interno' })
  }
}

module.exports = { listRoles, createRole };
