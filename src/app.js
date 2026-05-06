const express = require('express');
const path = require('path');
const YAML = require('yamljs');
const swaggerUi = require('swagger-ui-express');

const orderRoutes = require('./routes/orderRoutes');
const productRoutes = require('./routes/productRoutes');
const customerRoutes = require('./routes/customerRoutes');
const { errorHandler, notFound } = require('./middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middlewares globales ────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS simple para desarrollo
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

// ─── Swagger / OpenAPI ───────────────────────────────────────────────────────
const swaggerDocument = YAML.load(path.join(__dirname, 'openapi.yaml'));
app.use('/api/v1/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// ─── Health ──────────────────────────────────────────────────────────────────
app.get('/api/v1/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

// ─── Rutas principales ───────────────────────────────────────────────────────
app.use('/api/v1/orders', orderRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/customers', customerRoutes);

// ─── Ruta raíz de bienvenida ─────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    message: '🚀 Orders API REST - ADSO SENA Grupo B',
    version: '1.0.0',
    docs: `http://localhost:${PORT}/api/v1/docs`,
    health: `http://localhost:${PORT}/api/v1/health`,
    endpoints: {
      orders: `http://localhost:${PORT}/api/v1/orders`,
      products: `http://localhost:${PORT}/api/v1/products`,
    },
  });
});

// ─── Error handlers (deben ir al final) ─────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─── Iniciar servidor ────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✅ Orders API corriendo en http://localhost:${PORT}`);
  console.log(`📄 Documentación Swagger: http://localhost:${PORT}/api/v1/docs`);
  console.log(`❤️  Health check: http://localhost:${PORT}/api/v1/health\n`);
});

module.exports = app;
