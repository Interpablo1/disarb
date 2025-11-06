const pool = require('../config/db');

async function assignTarea(req, res) {
  try {
    const { id_tarea, id_usuario, fecha_asignacion } = req.body;
    if (!id_tarea || !id_usuario) return res.status(400).json({ message: 'id_tarea e id_usuario requeridos' });
    
    // Verificar que la tarea existe
    const [tareaExists] = await pool.execute('SELECT id_tarea FROM tarea WHERE id_tarea = ?', [id_tarea]);
    if (!tareaExists || tareaExists.length === 0) {
      return res.status(404).json({ message: 'La tarea especificada no existe' });
    }
    
    // Verificar que el usuario existe
    const [userExists] = await pool.execute('SELECT id_usuario FROM usuario WHERE id_usuario = ?', [id_usuario]);
    if (!userExists || userExists.length === 0) {
      return res.status(404).json({ message: 'El usuario especificado no existe' });
    }
    
    // Verificar si ya existe la asignación
    const [existing] = await pool.execute('SELECT id_asignacion FROM tarea_asignacion WHERE id_tarea = ? AND id_usuario = ?', [id_tarea, id_usuario]);
    if (existing && existing.length > 0) {
      return res.status(409).json({ message: 'El usuario ya está asignado a esta tarea' });
    }
    
    const [result] = await pool.execute('INSERT INTO tarea_asignacion (id_tarea, id_usuario, fecha_asignacion) VALUES (?, ?, ?)', [id_tarea, id_usuario, fecha_asignacion || null]);
    return res.status(201).json({ id_asignacion: result.insertId });
  } catch (err) {
    console.error('Error al asignar tarea:', err);
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({ message: 'La tarea o el usuario especificado no existen' });
    }
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'El usuario ya está asignado a esta tarea' });
    }
    return res.status(500).json({ message: 'Error al asignar tarea', error: err.message });
  }
}

async function listAsignacionesByUser(req, res) {
  try {
    const { userId } = req.params;
    if (!userId || isNaN(userId)) return res.status(400).json({ message: 'ID de usuario inválido' });
    const [rows] = await pool.execute('SELECT ta.*, t.nombre_tarea FROM tarea_asignacion ta JOIN tarea t ON ta.id_tarea = t.id_tarea WHERE ta.id_usuario = ?', [userId]);
    return res.json(rows);
  } catch (err) {
    console.error('Error al listar asignaciones del usuario:', err);
    return res.status(500).json({ message: 'Error al obtener las asignaciones del usuario', error: err.message });
  }
}

async function listAsignacionesByTarea(req, res) {
  try {
    const { tareaId } = req.params;
    if (!tareaId || isNaN(tareaId)) return res.status(400).json({ message: 'ID de tarea inválido' });
    const [rows] = await pool.execute('SELECT ta.*, u.nombre, u.apellido FROM tarea_asignacion ta JOIN usuario u ON ta.id_usuario = u.id_usuario WHERE ta.id_tarea = ?', [tareaId]);
    return res.json(rows);
  } catch (err) {
    console.error('Error al listar asignaciones de la tarea:', err);
    return res.status(500).json({ message: 'Error al obtener las asignaciones de la tarea', error: err.message });
  }
}

async function removeAsignacion(req, res) {
  try {
    const { id } = req.params;
    if (!id || isNaN(id)) return res.status(400).json({ message: 'ID de asignación inválido' });
    const [result] = await pool.execute('DELETE FROM tarea_asignacion WHERE id_asignacion = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Asignación no encontrada' });
    return res.json({ message: 'Eliminado' });
  } catch (err) {
    console.error('Error al eliminar asignación:', err);
    return res.status(500).json({ message: 'Error al eliminar asignación', error: err.message });
  }
}

module.exports = { assignTarea, listAsignacionesByUser, listAsignacionesByTarea, removeAsignacion };
