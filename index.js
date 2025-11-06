require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

// Rutas
const usuarioRoutes   = require('./routes/usuario');
const rolRoutes       = require('./routes/rol');
const proyectoRoutes  = require('./routes/proyecto');
const tareaRoutes     = require('./routes/tarea');
const asignacionRoutes= require('./routes/asignacion');
const reporteRoutes   = require('./routes/reporte');
const registroRoutes  = require('./routes/registro');
const gastoRoutes     = require('./routes/gasto');
const categoriaRoutes = require('./routes/categoria');
const archivoRoutes   = require('./routes/archivo');

// DB (tu pool actual)
const pool = require('./config/db');

/* ──────────────────────────────────────────────────────────
   CORS: permitir desde cualquier origen (con credenciales)
   - origin: true  → refleja el Origin recibido (requerido si hay cookies/tokens)
   - app.options('*', cors(...)) habilita preflight para todas las rutas
   ────────────────────────────────────────────────────────── */
const corsOptions = {
  origin: true, // permite "cualquiera" reflejando el origen
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 204,
};
app.use(cors(corsOptions));
app.options('*', cors(corsOptions)); // preflight para todas

app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Endpoints
app.use('/api/usuarios',     usuarioRoutes);
app.use('/api/roles',        rolRoutes);
app.use('/api/proyectos',    proyectoRoutes);
app.use('/api/tareas',       tareaRoutes);
app.use('/api/asignaciones', asignacionRoutes);
app.use('/api/reportes',     reporteRoutes);
app.use('/api/registros',    registroRoutes);
app.use('/api/gastos',       gastoRoutes);
app.use('/api/categorias',   categoriaRoutes);
app.use('/api/archivos',     archivoRoutes);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`DISAR Backend listening on port ${PORT}`);

  // Prueba rápida de conexión a la DB al iniciar
  (async () => {
    try {
      const [rows] = await pool.execute('SELECT 1 + 1 AS result');
      if (rows && rows.length > 0) {
        console.log(`DB connection OK - test query result: ${JSON.stringify(rows[0])}`);
      } else {
        console.warn('DB connection established but test query returned no rows');
      }
    } catch (err) {
      console.error('DB connection FAILED at server start:', err.message || err);
    }
  })();
});
