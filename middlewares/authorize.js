/**
 * Middleware para autorización por roles
 * Verifica que el usuario tenga uno de los roles permitidos
 * @param  {...string} roles - Roles permitidos (ej: 'admin', 'user')
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    // Verificar que el usuario existe (debe pasar por protect primero)
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'No autorizado'
      });
    }

    // Verificar si el rol del usuario está en los roles permitidos
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `El rol '${req.user.role}' no tiene permiso para acceder a este recurso`
      });
    }

    next();
  };
};

module.exports = { authorize };
