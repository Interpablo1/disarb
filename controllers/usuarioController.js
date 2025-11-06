const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const { generateToken } = require('../middleware/auth');

async function register(req, res) {
  try {
    const { nombre, apellido, correo, contrasena, rol_id } = req.body;
    if (!nombre || !apellido || !correo || !contrasena) {
      return res.status(400).json({ message: 'Faltan campos requeridos' });
    }
    const hashed = await bcrypt.hash(contrasena, 10);
    const [result] = await pool.execute(
      'INSERT INTO usuario (nombre, apellido, correo, contrasena, rol_id) VALUES (?, ?, ?, ?, ?)',
      [nombre, apellido, correo, hashed, rol_id || null]
    );
    return res.status(201).json({ id: result.insertId, nombre, apellido, correo });
  } catch (err) {
    if (err && err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Correo ya registrado' });
    }
    console.error(err);
    return res.status(500).json({ message: 'Error interno' });
  }
}

async function login(req, res) {
  try {
    const { correo, contrasena } = req.body;
    if (!correo || !contrasena) return res.status(400).json({ message: 'Correo y contraseña requeridos' });
    const [rows] = await pool.execute('SELECT u.*, r.nombre_rol FROM usuario u LEFT JOIN rol r ON u.rol_id = r.id_rol WHERE u.correo = ?', [correo]);
    if (!rows || rows.length === 0) return res.status(401).json({ message: 'Credenciales inválidas' });
    const user = rows[0];
    const match = await bcrypt.compare(contrasena, user.contrasena);
    if (!match) return res.status(401).json({ message: 'Credenciales inválidas' });
    const payload = { id_usuario: user.id_usuario, correo: user.correo, nombre: user.nombre, rol_id: user.rol_id, rol_nombre: user.nombre_rol };
    const token = generateToken(payload);
    // Devolver token y datos básicos del usuario (nombre, correo y rol)
    return res.json({
      token,
      id_usuario: user.id_usuario,
      nombre: user.nombre,
      apellido: user.apellido,
      correo: user.correo,
      rol: user.nombre_rol
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Error interno' });
  }
}

async function getAll(req, res) {
  try {
    const [rows] = await pool.execute('SELECT id_usuario, nombre, apellido, correo, rol_id, creado_en, actualizado_en FROM usuario');
    return res.json(rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Error interno' });
  }
}

async function getById(req, res) {
  try {
    const { id } = req.params;
    const [rows] = await pool.execute('SELECT id_usuario, nombre, apellido, correo, rol_id, creado_en, actualizado_en FROM usuario WHERE id_usuario = ?', [id]);
    if (!rows || rows.length === 0) return res.status(404).json({ message: 'Usuario no encontrado' });
    return res.json(rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Error interno' });
  }
}

async function update(req, res) {
  try {
    const { id } = req.params;
    const { nombre, apellido, correo, contrasena, rol_id } = req.body;
    const fields = [];
    const values = [];
    if (nombre) { fields.push('nombre = ?'); values.push(nombre); }
    if (apellido) { fields.push('apellido = ?'); values.push(apellido); }
    if (correo) { fields.push('correo = ?'); values.push(correo); }
    if (rol_id !== undefined) { fields.push('rol_id = ?'); values.push(rol_id); }
    if (contrasena) {
      const hashed = await bcrypt.hash(contrasena, 10);
      fields.push('contrasena = ?');
      values.push(hashed);
    }
    if (fields.length === 0) return res.status(400).json({ message: 'Nada para actualizar' });
    values.push(id);
    const sql = `UPDATE usuario SET ${fields.join(', ')} WHERE id_usuario = ?`;
    const [result] = await pool.execute(sql, values);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Usuario no encontrado' });
    return res.json({ message: 'Actualizado' });
  } catch (err) {
    if (err && err.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'Correo ya registrado' });
    console.error(err);
    return res.status(500).json({ message: 'Error interno' });
  }
}

async function remove(req, res) {
  try {
    const { id } = req.params;
    const [result] = await pool.execute('DELETE FROM usuario WHERE id_usuario = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Usuario no encontrado' });
    return res.json({ message: 'Eliminado' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Error interno' });
  }
}

module.exports = { register, login, getAll, getById, update, remove };
