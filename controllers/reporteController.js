const pool = require('../config/db');

async function createReporte(req, res) {
  try {
    const { id_tarea, fecha_reporte, descripcion_avance, porcentaje_avance, foto_evidencia } = req.body;
    if (!id_tarea) return res.status(400).json({ message: 'id_tarea requerido' });
    
    // Verificar que la tarea existe
    const [tareaExists] = await pool.execute('SELECT id_tarea FROM tarea WHERE id_tarea = ?', [id_tarea]);
    if (!tareaExists || tareaExists.length === 0) {
      return res.status(404).json({ message: 'La tarea especificada no existe' });
    }
    
    // Validar porcentaje_avance
    if (porcentaje_avance !== undefined && porcentaje_avance !== null) {
      const porcentaje = parseFloat(porcentaje_avance);
      if (isNaN(porcentaje) || porcentaje < 0 || porcentaje > 100) {
        return res.status(400).json({ message: 'El porcentaje de avance debe estar entre 0 y 100' });
      }
    }
    
    const [result] = await pool.execute('INSERT INTO reporte_avance (id_tarea, fecha_reporte, descripcion_avance, porcentaje_avance, foto_evidencia) VALUES (?, ?, ?, ?, ?)', [id_tarea, fecha_reporte || null, descripcion_avance || null, porcentaje_avance || 0, foto_evidencia || null]);
    return res.status(201).json({ id_reporte: result.insertId });
  } catch (err) {
    console.error('Error al crear reporte:', err);
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({ message: 'La tarea especificada no existe' });
    }
    return res.status(500).json({ message: 'Error al crear reporte de avance', error: err.message });
  }
}

async function listReportesByTarea(req, res) {
  try {
    const { tareaId } = req.params;
    if (!tareaId || isNaN(tareaId)) return res.status(400).json({ message: 'ID de tarea inválido' });
    const [rows] = await pool.execute('SELECT * FROM reporte_avance WHERE id_tarea = ? ORDER BY creado_en DESC', [tareaId]);
    return res.json(rows);
  } catch (err) {
    console.error('Error al listar reportes:', err);
    return res.status(500).json({ message: 'Error al obtener los reportes de avance', error: err.message });
  }
}

module.exports = { createReporte, listReportesByTarea };
