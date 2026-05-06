// Middleware global de manejo de errores
function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  const message = err.message || 'Error interno del servidor';

  res.status(status).json({
    error: {
      status,
      message,
      timestamp: new Date().toISOString(),
      path: req.originalUrl,
    },
  });
}

// Middleware para rutas no encontradas (404)
function notFound(req, res) {
  res.status(404).json({
    error: {
      status: 404,
      message: `Ruta ${req.originalUrl} no encontrada`,
      timestamp: new Date().toISOString(),
    },
  });
}

module.exports = { errorHandler, notFound };
