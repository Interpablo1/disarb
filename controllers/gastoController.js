const pool = require('../config/db');

async function createGasto(req, res) {
  try {
    const { id_proyecto, descripcion, monto, fecha_gasto, id_categoria_gasto } = req.body;
    if (!id_proyecto || monto === undefined) return res.status(400).json({ message: 'id_proyecto y monto requeridos' });
    
    // Validar monto
    const montoNum = parseFloat(monto);
    if (isNaN(montoNum) || montoNum < 0) {
      return res.status(400).json({ message: 'El monto debe ser un número positivo' });
    }
    
    // Verificar que el proyecto existe
    const [proyectoExists] = await pool.execute('SELECT id_proyecto FROM proyecto WHERE id_proyecto = ?', [id_proyecto]);
    if (!proyectoExists || proyectoExists.length === 0) {
      return res.status(404).json({ message: 'El proyecto especificado no existe' });
    }
    
    // Si se especifica categoría, verificar que existe
    if (id_categoria_gasto) {
      const [catExists] = await pool.execute('SELECT id_categoria_gasto FROM categoria_gasto WHERE id_categoria_gasto = ?', [id_categoria_gasto]);
      if (!catExists || catExists.length === 0) {
        return res.status(404).json({ message: 'La categoría de gasto especificada no existe' });
      }
    }
    
    const [result] = await pool.execute('INSERT INTO gasto (id_proyecto, descripcion, monto, fecha_gasto, id_categoria_gasto) VALUES (?, ?, ?, ?, ?)', [id_proyecto, descripcion || null, monto, fecha_gasto || null, id_categoria_gasto || null]);
    return res.status(201).json({ id_gasto: result.insertId });
  } catch (err) {
    console.error('Error al crear gasto:', err);
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({ message: 'El proyecto o la categoría especificados no existen' });
    }
    return res.status(500).json({ message: 'Error al crear gasto', error: err.message });
  }
}

async function listGastosByProyecto(req, res) {
  try {
    const { proyectoId } = req.params;
    if (!proyectoId || isNaN(proyectoId)) return res.status(400).json({ message: 'ID de proyecto inválido' });
    const [rows] = await pool.execute('SELECT g.*, c.nombre_categoria FROM gasto g LEFT JOIN categoria_gasto c ON g.id_categoria_gasto = c.id_categoria_gasto WHERE g.id_proyecto = ?', [proyectoId]);
    return res.json(rows);
  } catch (err) {
    console.error('Error al listar gastos:', err);
    return res.status(500).json({ message: 'Error al obtener los gastos del proyecto', error: err.message });
  }
}

module.exports = { createGasto, listGastosByProyecto };
