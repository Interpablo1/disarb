// middleware to permit access based on role names present in the JWT payload
function permit(...allowedRoles) {
  const allowed = allowedRoles.map(String);
  return (req, res, next) => {
    const user = req.user;
    if (!user) return res.status(401).json({ message: 'No autenticado' });
    // Build a list of candidate role identifiers (id and names) that may be present in the token
    const candidates = [];
    if (user.rol_id !== undefined && user.rol_id !== null) candidates.push(String(user.rol_id));
    if (user.rol !== undefined && user.rol !== null) candidates.push(String(user.rol));
    if (user.rol_nombre !== undefined && user.rol_nombre !== null) candidates.push(String(user.rol_nombre));

    if (candidates.length === 0) return res.status(403).json({ message: 'Rol no disponible en token' });

    const ok = candidates.some(c => allowed.includes(c));
    if (!ok) return res.status(403).json({ message: 'Acceso denegado' });
    next();
  };
}

module.exports = { permit };
