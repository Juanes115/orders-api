# 🛒 Orders API REST

API REST para la gestión de pedidos desarrollada con **Node.js + Express**.  
Proyecto de la Actividad 1 — Programa ADSO, SENA — Grupo B.

## 📋 Descripción

API que gestiona el dominio de pedidos (Customer → Order → OrderItem → Product → Supplier), construida sobre la colección `orders.json` como fuente de datos en memoria.

## ⚙️ Requisitos previos

- **Node.js** v18 o superior
- **npm** v8 o superior

## 🚀 Instalación y ejecución

```bash
# 1. Clonar el repositorio
git clone <URL_DEL_REPO>
cd orders-api

# 2. Instalar dependencias
npm install

# 3. Ejecutar en modo desarrollo (con recarga automática)
npm run dev

# 4. Ejecutar en producción
npm start
```

La API queda disponible en: `http://localhost:3000`

## 📌 Endpoints disponibles

| Método   | Endpoint                                    | Descripción                              |
|----------|---------------------------------------------|------------------------------------------|
| GET      | `/api/v1/health`                            | Verificar disponibilidad del servicio    |
| GET      | `/api/v1/docs`                              | Documentación Swagger/OpenAPI            |
| GET      | `/api/v1/orders`                            | Listar pedidos (paginación + filtros)    |
| GET      | `/api/v1/orders/:orderId`                   | Detalle de un pedido                     |
| POST     | `/api/v1/orders`                            | Crear un pedido                          |
| PUT      | `/api/v1/orders/:orderId`                   | Reemplazar completamente un pedido       |
| PATCH    | `/api/v1/orders/:orderId`                   | Actualizar parcialmente un pedido        |
| DELETE   | `/api/v1/orders/:orderId`                   | Eliminar un pedido                       |
| GET      | `/api/v1/orders/:orderId/items`             | Listar items de un pedido                |
| POST     | `/api/v1/orders/:orderId/items`             | Agregar item a un pedido                 |
| PATCH    | `/api/v1/orders/:orderId/items/:itemId`     | Actualizar item (cantidad o precio)      |
| DELETE   | `/api/v1/orders/:orderId/items/:itemId`     | Eliminar item de un pedido               |
| GET      | `/api/v1/products`                          | Listar productos                         |
| GET      | `/api/v1/products/:productId`               | Detalle de un producto con proveedor     |

## 📦 Ejemplos de uso

### Crear un pedido
```http
POST /api/v1/orders
Content-Type: application/json

{
  "customerId": 1,
  "items": [
    { "productId": 1, "quantity": 2 },
    { "productId": 3, "quantity": 1 }
  ]
}
```

### Listar pedidos con filtros
```http
GET /api/v1/orders?page=1&limit=5&customerId=1
GET /api/v1/orders?dateFrom=2026-04-01&dateTo=2026-04-05
GET /api/v1/orders?sort=totalAmount:desc
```

### Actualizar cantidad de un item
```http
PATCH /api/v1/orders/1/items/2
Content-Type: application/json

{
  "quantity": 5
}
```

## 🏗️ Arquitectura por capas

```
src/
├── app.js               → Punto de entrada, configuración Express
├── openapi.yaml         → Documentación OpenAPI/Swagger
├── routes/              → Definición de rutas HTTP
├── controllers/         → Manejo de req/res, delegación a servicios
├── services/            → Lógica de negocio y validaciones
├── repositories/        → Acceso a datos (CRUD sobre la base en memoria)
├── data/
│   ├── orders.json      → Datos base
│   └── database.js      → Base de datos en memoria
└── middlewares/
    └── errorHandler.js  → Manejo global de errores
```

## 🔍 Filtros disponibles en /api/v1/orders

| Parámetro    | Tipo    | Descripción                              |
|-------------|---------|------------------------------------------|
| `page`       | integer | Número de página (default: 1)            |
| `limit`      | integer | Resultados por página (default: 10)      |
| `customerId` | integer | Filtrar por cliente                      |
| `dateFrom`   | date    | Fecha de inicio (YYYY-MM-DD)             |
| `dateTo`     | date    | Fecha de fin (YYYY-MM-DD)                |
| `sort`       | string  | Campo y dirección: `totalAmount:desc`    |

## ⚠️ Códigos de respuesta

| Código | Significado                        |
|--------|------------------------------------|
| 200    | OK                                 |
| 201    | Creado exitosamente                |
| 204    | Sin contenido (eliminación exitosa)|
| 400    | Datos inválidos                    |
| 404    | Recurso no encontrado              |
| 409    | Conflicto                          |
| 500    | Error interno del servidor         |

## 🌿 Gitflow

```
main       → Versión estable (tag: v1.0.0)
develop    → Integración
feature/*  → Nuevas funcionalidades
```

## 📝 Commits semánticos

```
feat:     nueva funcionalidad
fix:      corrección de error
docs:     documentación
refactor: refactorización sin cambio funcional
test:     pruebas
chore:    tareas de mantenimiento
```
