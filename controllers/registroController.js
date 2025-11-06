const pool = require('../config/db');

async function createRegistro(req, res) {
  try {
    const { id_usuario, id_tarea, horas_trabajadas, fecha_trabajo } = req.body;
    if (!id_usuario || !id_tarea || horas_trabajadas === undefined) {
      return res.status(400).json({ message: 'id_usuario, id_tarea y horas_trabajadas requeridos' });
    }
    
    // Validar horas trabajadas
    const horas = parseFloat(horas_trabajadas);
    if (isNaN(horas) || horas < 0 || horas > 24) {
      return res.status(400).json({ message: 'Las horas trabajadas deben estar entre 0 y 24' });
    }
    
    // Verificar que el usuario existe
    const [userExists] = await pool.execute('SELECT id_usuario FROM usuario WHERE id_usuario = ?', [id_usuario]);
    if (!userExists || userExists.length === 0) {
      return res.status(404).json({ message: 'El usuario especificado no existe' });
    }
    
    // Verificar que la tarea existe
    const [tareaExists] = await pool.execute('SELECT id_tarea FROM tarea WHERE id_tarea = ?', [id_tarea]);
    if (!tareaExists || tareaExists.length === 0) {
      return res.status(404).json({ message: 'La tarea especificada no existe' });
    }
    
    const [result] = await pool.execute('INSERT INTO registro_horas (id_usuario, id_tarea, horas_trabajadas, fecha_trabajo) VALUES (?, ?, ?, ?)', [id_usuario, id_tarea, horas_trabajadas, fecha_trabajo || null]);
    return res.status(201).json({ id_registro: result.insertId });
  } catch (err) {
    console.error('Error al crear registro de horas:', err);
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({ message: 'El usuario o la tarea especificados no existen' });
    }
    return res.status(500).json({ message: 'Error al registrar horas trabajadas', error: err.message });
  }
}

async function listRegistroByUser(req, res) {
  try {
    const { userId } = req.params;
    if (!userId || isNaN(userId)) return res.status(400).json({ message: 'ID de usuario inválido' });
    const [rows] = await pool.execute('SELECT * FROM registro_horas WHERE id_usuario = ? ORDER BY creado_en DESC', [userId]);
    return res.json(rows);
  } catch (err) {
    console.error('Error al listar registros de horas:', err);
    return res.status(500).json({ message: 'Error al obtener los registros de horas', error: err.message });
  }
}

module.exports = { createRegistro, listRegistroByUser };
