const pool = require('../config/db');

async function createTarea(req, res) {
  try {
    const { id_proyecto, nombre_tarea, descripcion, fecha_inicio, fecha_fin_estimada, porcentaje_avance } = req.body;
    if (!id_proyecto || !nombre_tarea) return res.status(400).json({ message: 'id_proyecto y nombre_tarea son requeridos' });
    
    // Validar que el proyecto existe
    const [proyectoExists] = await pool.execute('SELECT id_proyecto FROM proyecto WHERE id_proyecto = ?', [id_proyecto]);
    if (!proyectoExists || proyectoExists.length === 0) {
      return res.status(404).json({ message: 'El proyecto especificado no existe' });
    }
    
    const [result] = await pool.execute(
      'INSERT INTO tarea (id_proyecto, nombre_tarea, descripcion, fecha_inicio, fecha_fin_estimada, porcentaje_avance) VALUES (?, ?, ?, ?, ?, ?)',
      [id_proyecto, nombre_tarea, descripcion || null, fecha_inicio || null, fecha_fin_estimada || null, porcentaje_avance || 0]
    );
    return res.status(201).json({ id_tarea: result.insertId, nombre_tarea });
  } catch (err) {
    console.error('Error al crear tarea:', err);
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({ message: 'El proyecto especificado no existe' });
    }
    return res.status(500).json({ message: 'Error al crear tarea', error: err.message });
  }
}

async function listTareas(req, res) {
  try {
    const { proyecto } = req.query;
    let rows;
    if (proyecto) {
      if (isNaN(proyecto)) return res.status(400).json({ message: 'ID de proyecto inválido' });
      [rows] = await pool.execute('SELECT * FROM tarea WHERE id_proyecto = ?', [proyecto]);
    } else {
      [rows] = await pool.execute('SELECT * FROM tarea');
    }
    return res.json(rows);
  } catch (err) {
    console.error('Error al listar tareas:', err);
    return res.status(500).json({ message: 'Error al obtener la lista de tareas', error: err.message });
  }
}

async function getTarea(req, res) {
  try {
    const { id } = req.params;
    if (!id || isNaN(id)) return res.status(400).json({ message: 'ID de tarea inválido' });
    const [rows] = await pool.execute('SELECT * FROM tarea WHERE id_tarea = ?', [id]);
    if (!rows || rows.length === 0) return res.status(404).json({ message: 'Tarea no encontrada' });
    return res.json(rows[0]);
  } catch (err) {
    console.error('Error al obtener tarea:', err);
    return res.status(500).json({ message: 'Error al obtener la tarea', error: err.message });
  }
}

async function updateTarea(req, res) {
  try {
    const { id } = req.params;
    if (!id || isNaN(id)) return res.status(400).json({ message: 'ID de tarea inválido' });
    
    const fields = [];
    const values = [];
    const allowed = ['nombre_tarea','descripcion','fecha_inicio','fecha_fin_estimada','estado','porcentaje_avance'];
    for (const k of allowed) {
      if (req.body[k] !== undefined) { fields.push(`${k} = ?`); values.push(req.body[k]); }
    }
    if (fields.length === 0) return res.status(400).json({ message: 'Nada para actualizar' });
    
    // Validar estado si está presente
    if (req.body.estado && !['Pendiente', 'En proceso', 'Finalizada'].includes(req.body.estado)) {
      return res.status(400).json({ message: 'Estado inválido. Debe ser: Pendiente, En proceso o Finalizada' });
    }
    
    // Validar porcentaje_avance
    if (req.body.porcentaje_avance !== undefined) {
      const porcentaje = parseFloat(req.body.porcentaje_avance);
      if (isNaN(porcentaje) || porcentaje < 0 || porcentaje > 100) {
        return res.status(400).json({ message: 'El porcentaje de avance debe estar entre 0 y 100' });
      }
    }
    
    values.push(id);
    const sql = `UPDATE tarea SET ${fields.join(', ')} WHERE id_tarea = ?`;
    const [result] = await pool.execute(sql, values);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Tarea no encontrada' });
    return res.json({ message: 'Actualizado' });
  } catch (err) {
    console.error('Error al actualizar tarea:', err);
    return res.status(500).json({ message: 'Error al actualizar tarea', error: err.message });
  }
}

async function deleteTarea(req, res) {
  try {
    const { id } = req.params;
    if (!id || isNaN(id)) return res.status(400).json({ message: 'ID de tarea inválido' });
    const [result] = await pool.execute('DELETE FROM tarea WHERE id_tarea = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Tarea no encontrada' });
    return res.json({ message: 'Eliminado' });
  } catch (err) {
    console.error('Error al eliminar tarea:', err);
    return res.status(500).json({ message: 'Error al eliminar tarea. Puede tener registros asociados', error: err.message });
  }
}

module.exports = { createTarea, listTareas, getTarea, updateTarea, deleteTarea };
