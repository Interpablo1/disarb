const pool = require('../config/db');

async function createProyecto(req, res) {
  try {
    const { nombre_proyecto, descripcion, ubicacion, fecha_inicio, fecha_fin_estimada, presupuesto_total, id_usuario_creador } = req.body;
    if (!nombre_proyecto) return res.status(400).json({ message: 'Nombre del proyecto requerido' });
    const [result] = await pool.execute(
      'INSERT INTO proyecto (nombre_proyecto, descripcion, ubicacion, fecha_inicio, fecha_fin_estimada, presupuesto_total, id_usuario_creador) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [nombre_proyecto, descripcion, ubicacion, fecha_inicio || null, fecha_fin_estimada || null, presupuesto_total || null, id_usuario_creador || null]
    );
    return res.status(201).json({ id_proyecto: result.insertId, nombre_proyecto });
  } catch (err) {
    console.error('Error al crear proyecto:', err);
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({ message: 'El usuario creador especificado no existe' });
    }
    if (err.code === 'ER_BAD_NULL_ERROR') {
      return res.status(400).json({ message: 'Campo requerido faltante en la base de datos' });
    }
    return res.status(500).json({ message: 'Error al crear proyecto', error: err.message });
  }
}

async function listProyectos(req, res) {
  try {
    const [rows] = await pool.execute('SELECT * FROM proyecto');
    return res.json(rows);
  } catch (err) {
    console.error('Error al listar proyectos:', err);
    return res.status(500).json({ message: 'Error al obtener la lista de proyectos', error: err.message });
  }
}

async function getProyecto(req, res) {
  try {
    const { id } = req.params;
    if (!id || isNaN(id)) return res.status(400).json({ message: 'ID de proyecto inválido' });
    const [rows] = await pool.execute('SELECT * FROM proyecto WHERE id_proyecto = ?', [id]);
    if (!rows || rows.length === 0) return res.status(404).json({ message: 'Proyecto no encontrado' });
    return res.json(rows[0]);
  } catch (err) {
    console.error('Error al obtener proyecto:', err);
    return res.status(500).json({ message: 'Error al obtener el proyecto', error: err.message });
  }
}

async function updateProyecto(req, res) {
  try {
    const { id } = req.params;
    if (!id || isNaN(id)) return res.status(400).json({ message: 'ID de proyecto inválido' });
    const fields = [];
    const values = [];
    const allowed = ['nombre_proyecto','descripcion','ubicacion','fecha_inicio','fecha_fin_estimada','presupuesto_total','id_usuario_creador','estado'];
    for (const k of allowed) {
      if (req.body[k] !== undefined) { fields.push(`${k} = ?`); values.push(req.body[k]); }
    }
    if (fields.length === 0) return res.status(400).json({ message: 'Nada para actualizar' });
    
    // Validar estado si está presente
    if (req.body.estado && !['Pendiente', 'En proceso', 'Finalizado'].includes(req.body.estado)) {
      return res.status(400).json({ message: 'Estado inválido. Debe ser: Pendiente, En proceso o Finalizado' });
    }
    
    values.push(id);
    const sql = `UPDATE proyecto SET ${fields.join(', ')} WHERE id_proyecto = ?`;
    const [result] = await pool.execute(sql, values);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Proyecto no encontrado' });
    return res.json({ message: 'Actualizado' });
  } catch (err) {
    console.error('Error al actualizar proyecto:', err);
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({ message: 'El usuario creador especificado no existe' });
    }
    return res.status(500).json({ message: 'Error al actualizar proyecto', error: err.message });
  }
}

async function deleteProyecto(req, res) {
  try {
    const { id } = req.params;
    if (!id || isNaN(id)) return res.status(400).json({ message: 'ID de proyecto inválido' });
    const [result] = await pool.execute('DELETE FROM proyecto WHERE id_proyecto = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Proyecto no encontrado' });
    return res.json({ message: 'Eliminado' });
  } catch (err) {
    console.error('Error al eliminar proyecto:', err);
    return res.status(500).json({ message: 'Error al eliminar proyecto', error: err.message });
  }
}

module.exports = { createProyecto, listProyectos, getProyecto, updateProyecto, deleteProyecto };
