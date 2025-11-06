# Guía Completa de APIs - DISAR Backend

## Índice
- [Configuración Inicial](#configuración-inicial)
- [Autenticación](#autenticación)
- [Usuarios](#usuarios)
- [Roles](#roles)
- [Proyectos](#proyectos)
- [Tareas](#tareas)
- [Asignaciones](#asignaciones)
- [Reportes de Avance](#reportes-de-avance)
- [Registro de Horas](#registro-de-horas)
- [Gastos](#gastos)
- [Categorías de Gasto](#categorías-de-gasto)
- [Archivos](#archivos)

---

## Configuración Inicial

### URL Base
```
http://localhost:3001
```

### Headers Requeridos
Para endpoints protegidos, incluir:
```json
{
  "Authorization": "Bearer <tu_token_jwt>",
  "Content-Type": "application/json"
}
```

---

## Autenticación

### 1. Registro de Usuario
**Endpoint:** `POST /api/usuarios/register`

**Request Body:**
```json
{
  "nombre": "Juan",
  "apellido": "Pérez",
  "correo": "juan.perez@example.com",
  "contrasena": "Password123!",
  "rol_id": 1
}
```

**Respuesta Exitosa (201):**
```json
{
  "id": 1,
  "nombre": "Juan",
  "apellido": "Pérez",
  "correo": "juan.perez@example.com"
}
```

**Errores Posibles:**
```json
// 400 - Campos faltantes
{
  "message": "Faltan campos requeridos"
}

// 409 - Correo duplicado
{
  "message": "Correo ya registrado"
}
```

---

### 2. Login
**Endpoint:** `POST /api/usuarios/login`

**Request Body:**
```json
{
  "correo": "juan.perez@example.com",
  "contrasena": "Password123!"
}
```

**Respuesta Exitosa (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZF91c3VhcmlvIjoxLCJjb3JyZW8iOiJqdWFuLnBlcmV6QGV4YW1wbGUuY29tIiwibm9tYnJlIjoiSnVhbiIsInJvbF9pZCI6MSwicm9sX25vbWJyZSI6IkFkbWluaXN0cmFkb3IiLCJpYXQiOjE2OTk5MjAwMDAsImV4cCI6MTY5OTkyMzYwMH0.abc123",
  "nombre": "Juan",
  "apellido": "Pérez",
  "correo": "juan.perez@example.com",
  "rol": "Administrador"
}
```

**Errores Posibles:**
```json
// 400 - Campos faltantes
{
  "message": "Correo y contraseña requeridos"
}

// 401 - Credenciales incorrectas
{
  "message": "Credenciales inválidas"
}
```

**Nota:** Guarda el token recibido para usarlo en los siguientes requests.

---

## Usuarios

### 3. Listar Usuarios
**Endpoint:** `GET /api/usuarios`

**Headers:** Requiere token

**Respuesta Exitosa (200):**
```json
[
  {
    "id_usuario": 1,
    "nombre": "Juan",
    "apellido": "Pérez",
    "correo": "juan.perez@example.com",
    "rol_id": 1,
    "creado_en": "2024-11-05T10:30:00.000Z",
    "actualizado_en": "2024-11-05T10:30:00.000Z"
  },
  {
    "id_usuario": 2,
    "nombre": "María",
    "apellido": "García",
    "correo": "maria.garcia@example.com",
    "rol_id": 2,
    "creado_en": "2024-11-05T11:00:00.000Z",
    "actualizado_en": "2024-11-05T11:00:00.000Z"
  }
]
```

---

### 4. Obtener Usuario por ID
**Endpoint:** `GET /api/usuarios/:id`

**Ejemplo:** `GET /api/usuarios/1`

**Headers:** Requiere token

**Respuesta Exitosa (200):**
```json
{
  "id_usuario": 1,
  "nombre": "Juan",
  "apellido": "Pérez",
  "correo": "juan.perez@example.com",
  "rol_id": 1,
  "creado_en": "2024-11-05T10:30:00.000Z",
  "actualizado_en": "2024-11-05T10:30:00.000Z"
}
```

**Errores Posibles:**
```json
// 404 - Usuario no existe
{
  "message": "Usuario no encontrado"
}
```

---

### 5. Actualizar Usuario
**Endpoint:** `PUT /api/usuarios/:id`

**Ejemplo:** `PUT /api/usuarios/1`

**Headers:** Requiere token

**Request Body (todos los campos son opcionales):**
```json
{
  "nombre": "Juan Carlos",
  "apellido": "Pérez López",
  "correo": "juancarlos.perez@example.com",
  "contrasena": "NewPassword456!",
  "rol_id": 2
}
```

**Respuesta Exitosa (200):**
```json
{
  "message": "Actualizado"
}
```

**Errores Posibles:**
```json
// 400 - Sin campos para actualizar
{
  "message": "Nada para actualizar"
}

// 404 - Usuario no existe
{
  "message": "Usuario no encontrado"
}

// 409 - Correo duplicado
{
  "message": "Correo ya registrado"
}
```

---

### 6. Eliminar Usuario
**Endpoint:** `DELETE /api/usuarios/:id`

**Ejemplo:** `DELETE /api/usuarios/5`

**Headers:** Requiere token

**Respuesta Exitosa (200):**
```json
{
  "message": "Eliminado"
}
```

**Errores Posibles:**
```json
// 404 - Usuario no existe
{
  "message": "Usuario no encontrado"
}
```

---

## Roles

### 7. Listar Roles
**Endpoint:** `GET /api/roles`

**Headers:** Requiere token

**Respuesta Exitosa (200):**
```json
[
  {
    "id_rol": 1,
    "nombre_rol": "Administrador"
  },
  {
    "id_rol": 2,
    "nombre_rol": "Arquitecto"
  },
  {
    "id_rol": 3,
    "nombre_rol": "Supervisor"
  },
  {
    "id_rol": 4,
    "nombre_rol": "Obrero"
  }
]
```

---

## Proyectos

### 8. Crear Proyecto
**Endpoint:** `POST /api/proyectos`

**Headers:** Requiere token + Rol: Administrador o Arquitecto

**Request Body:**
```json
{
  "nombre_proyecto": "Construcción Edificio Central",
  "descripcion": "Edificio de oficinas de 5 pisos en zona centro",
  "ubicacion": "Av. Principal #123, Ciudad de México",
  "fecha_inicio": "2024-12-01",
  "fecha_fin_estimada": "2025-06-30",
  "presupuesto_total": 5000000.00,
  "id_usuario_creador": 1
}
```

**Respuesta Exitosa (201):**
```json
{
  "id_proyecto": 1,
  "nombre_proyecto": "Construcción Edificio Central"
}
```

**Errores Posibles:**
```json
// 400 - Falta nombre
{
  "message": "Nombre del proyecto requerido"
}

// 403 - Sin permisos
{
  "message": "Acceso denegado"
}
```

---

### 9. Listar Proyectos
**Endpoint:** `GET /api/proyectos`

**Headers:** Requiere token

**Respuesta Exitosa (200):**
```json
[
  {
    "id_proyecto": 1,
    "nombre_proyecto": "Construcción Edificio Central",
    "descripcion": "Edificio de oficinas de 5 pisos en zona centro",
    "ubicacion": "Av. Principal #123, Ciudad de México",
    "fecha_inicio": "2024-12-01",
    "fecha_fin_estimada": "2025-06-30",
    "presupuesto_total": 5000000.00,
    "id_usuario_creador": 1,
    "estado": "Pendiente",
    "creado_en": "2024-11-05T12:00:00.000Z",
    "actualizado_en": "2024-11-05T12:00:00.000Z"
  }
]
```

---

### 10. Obtener Proyecto por ID
**Endpoint:** `GET /api/proyectos/:id`

**Ejemplo:** `GET /api/proyectos/1`

**Headers:** Requiere token

**Respuesta Exitosa (200):**
```json
{
  "id_proyecto": 1,
  "nombre_proyecto": "Construcción Edificio Central",
  "descripcion": "Edificio de oficinas de 5 pisos en zona centro",
  "ubicacion": "Av. Principal #123, Ciudad de México",
  "fecha_inicio": "2024-12-01",
  "fecha_fin_estimada": "2025-06-30",
  "presupuesto_total": 5000000.00,
  "id_usuario_creador": 1,
  "estado": "En proceso",
  "creado_en": "2024-11-05T12:00:00.000Z",
  "actualizado_en": "2024-11-05T15:30:00.000Z"
}
```

**Errores Posibles:**
```json
// 404 - Proyecto no existe
{
  "message": "Proyecto no encontrado"
}
```

---

### 11. Actualizar Proyecto
**Endpoint:** `PUT /api/proyectos/:id`

**Ejemplo:** `PUT /api/proyectos/1`

**Headers:** Requiere token + Rol: Administrador o Arquitecto

**Request Body (campos opcionales):**
```json
{
  "nombre_proyecto": "Construcción Edificio Central - Fase 2",
  "descripcion": "Edificio actualizado a 6 pisos",
  "estado": "En proceso",
  "presupuesto_total": 5500000.00
}
```

**Respuesta Exitosa (200):**
```json
{
  "message": "Actualizado"
}
```

**Errores Posibles:**
```json
// 400 - Sin campos
{
  "message": "Nada para actualizar"
}

// 403 - Sin permisos
{
  "message": "Acceso denegado"
}

// 404 - Proyecto no existe
{
  "message": "Proyecto no encontrado"
}
```

---

### 12. Eliminar Proyecto
**Endpoint:** `DELETE /api/proyectos/:id`

**Ejemplo:** `DELETE /api/proyectos/5`

**Headers:** Requiere token + Rol: Administrador

**Respuesta Exitosa (200):**
```json
{
  "message": "Eliminado"
}
```

**Errores Posibles:**
```json
// 403 - Sin permisos
{
  "message": "Acceso denegado"
}

// 404 - Proyecto no existe
{
  "message": "Proyecto no encontrado"
}
```

---

## Tareas

### 13. Crear Tarea
**Endpoint:** `POST /api/tareas`

**Headers:** Requiere token + Rol: Administrador o Arquitecto

**Request Body:**
```json
{
  "id_proyecto": 1,
  "nombre_tarea": "Excavación de cimientos",
  "descripcion": "Excavación para cimientos del edificio con profundidad de 3 metros",
  "fecha_inicio": "2024-12-01",
  "fecha_fin_estimada": "2024-12-15",
  "porcentaje_avance": 0
}
```

**Respuesta Exitosa (201):**
```json
{
  "id_tarea": 1,
  "nombre_tarea": "Excavación de cimientos"
}
```

**Errores Posibles:**
```json
// 400 - Campos faltantes
{
  "message": "id_proyecto y nombre_tarea son requeridos"
}

// 403 - Sin permisos
{
  "message": "Acceso denegado"
}
```

---

### 14. Listar Tareas
**Endpoint:** `GET /api/tareas` o `GET /api/tareas?proyecto=1`

**Headers:** Requiere token

**Query Params (opcionales):**
- `proyecto`: ID del proyecto para filtrar

**Respuesta Exitosa (200):**
```json
[
  {
    "id_tarea": 1,
    "id_proyecto": 1,
    "nombre_tarea": "Excavación de cimientos",
    "descripcion": "Excavación para cimientos del edificio con profundidad de 3 metros",
    "fecha_inicio": "2024-12-01",
    "fecha_fin_estimada": "2024-12-15",
    "estado": "En proceso",
    "porcentaje_avance": 45.00,
    "creado_en": "2024-11-05T13:00:00.000Z",
    "actualizado_en": "2024-11-08T09:30:00.000Z"
  }
]
```

---

### 15. Obtener Tarea por ID
**Endpoint:** `GET /api/tareas/:id`

**Ejemplo:** `GET /api/tareas/1`

**Headers:** Requiere token

**Respuesta Exitosa (200):**
```json
{
  "id_tarea": 1,
  "id_proyecto": 1,
  "nombre_tarea": "Excavación de cimientos",
  "descripcion": "Excavación para cimientos del edificio con profundidad de 3 metros",
  "fecha_inicio": "2024-12-01",
  "fecha_fin_estimada": "2024-12-15",
  "estado": "En proceso",
  "porcentaje_avance": 45.00,
  "creado_en": "2024-11-05T13:00:00.000Z",
  "actualizado_en": "2024-11-08T09:30:00.000Z"
}
```

**Errores Posibles:**
```json
// 404 - Tarea no existe
{
  "message": "Tarea no encontrada"
}
```

---

### 16. Actualizar Tarea
**Endpoint:** `PUT /api/tareas/:id`

**Ejemplo:** `PUT /api/tareas/1`

**Headers:** Requiere token + Rol: Administrador, Arquitecto o Supervisor

**Request Body (campos opcionales):**
```json
{
  "nombre_tarea": "Excavación de cimientos - Actualizado",
  "estado": "En proceso",
  "porcentaje_avance": 65.50,
  "fecha_fin_estimada": "2024-12-20"
}
```

**Respuesta Exitosa (200):**
```json
{
  "message": "Actualizado"
}
```

**Errores Posibles:**
```json
// 400 - Sin campos
{
  "message": "Nada para actualizar"
}

// 403 - Sin permisos
{
  "message": "Acceso denegado"
}

// 404 - Tarea no existe
{
  "message": "Tarea no encontrada"
}
```

---

### 17. Eliminar Tarea
**Endpoint:** `DELETE /api/tareas/:id`

**Ejemplo:** `DELETE /api/tareas/5`

**Headers:** Requiere token + Rol: Administrador

**Respuesta Exitosa (200):**
```json
{
  "message": "Eliminado"
}
```

---

## Asignaciones

### 18. Asignar Tarea a Usuario
**Endpoint:** `POST /api/asignaciones`

**Headers:** Requiere token + Rol: Administrador o Arquitecto

**Request Body:**
```json
{
  "id_tarea": 1,
  "id_usuario": 3,
  "fecha_asignacion": "2024-11-05"
}
```

**Respuesta Exitosa (201):**
```json
{
  "id_asignacion": 1
}
```

**Errores Posibles:**
```json
// 400 - Campos faltantes
{
  "message": "id_tarea e id_usuario requeridos"
}

// 403 - Sin permisos
{
  "message": "Acceso denegado"
}
```

---

### 19. Listar Asignaciones de un Usuario
**Endpoint:** `GET /api/asignaciones/usuario/:userId`

**Ejemplo:** `GET /api/asignaciones/usuario/3`

**Headers:** Requiere token

**Respuesta Exitosa (200):**
```json
[
  {
    "id_asignacion": 1,
    "id_tarea": 1,
    "id_usuario": 3,
    "fecha_asignacion": "2024-11-05",
    "nombre_tarea": "Excavación de cimientos"
  },
  {
    "id_asignacion": 2,
    "id_tarea": 5,
    "id_usuario": 3,
    "fecha_asignacion": "2024-11-06",
    "nombre_tarea": "Instalación eléctrica"
  }
]
```

---

### 20. Listar Usuarios Asignados a una Tarea
**Endpoint:** `GET /api/asignaciones/tarea/:tareaId`

**Ejemplo:** `GET /api/asignaciones/tarea/1`

**Headers:** Requiere token

**Respuesta Exitosa (200):**
```json
[
  {
    "id_asignacion": 1,
    "id_tarea": 1,
    "id_usuario": 3,
    "fecha_asignacion": "2024-11-05",
    "nombre": "Carlos",
    "apellido": "Rodríguez"
  },
  {
    "id_asignacion": 3,
    "id_tarea": 1,
    "id_usuario": 4,
    "fecha_asignacion": "2024-11-05",
    "nombre": "Ana",
    "apellido": "Martínez"
  }
]
```

---

### 21. Eliminar Asignación
**Endpoint:** `DELETE /api/asignaciones/:id`

**Ejemplo:** `DELETE /api/asignaciones/1`

**Headers:** Requiere token + Rol: Administrador o Arquitecto

**Respuesta Exitosa (200):**
```json
{
  "message": "Eliminado"
}
```

**Errores Posibles:**
```json
// 404 - Asignación no existe
{
  "message": "Asignación no encontrada"
}
```

---

## Reportes de Avance

### 22. Crear Reporte de Avance
**Endpoint:** `POST /api/reportes`

**Headers:** Requiere token

**Request Body:**
```json
{
  "id_tarea": 1,
  "fecha_reporte": "2024-11-08",
  "descripcion_avance": "Se completó el 50% de la excavación. Encontramos roca sólida a 2.5m de profundidad.",
  "porcentaje_avance": 50.00,
  "foto_evidencia": "https://storage.example.com/proyecto1/tarea1/foto_20241108.jpg"
}
```

**Respuesta Exitosa (201):**
```json
{
  "id_reporte": 1
}
```

**Errores Posibles:**
```json
// 400 - Falta id_tarea
{
  "message": "id_tarea requerido"
}
```

---

### 23. Listar Reportes de una Tarea
**Endpoint:** `GET /api/reportes/tarea/:tareaId`

**Ejemplo:** `GET /api/reportes/tarea/1`

**Headers:** Requiere token

**Respuesta Exitosa (200):**
```json
[
  {
    "id_reporte": 2,
    "id_tarea": 1,
    "fecha_reporte": "2024-11-09",
    "descripcion_avance": "Excavación al 75%. Preparando para siguiente fase.",
    "porcentaje_avance": 75.00,
    "foto_evidencia": "https://storage.example.com/proyecto1/tarea1/foto_20241109.jpg",
    "creado_en": "2024-11-09T16:30:00.000Z",
    "actualizado_en": "2024-11-09T16:30:00.000Z"
  },
  {
    "id_reporte": 1,
    "id_tarea": 1,
    "fecha_reporte": "2024-11-08",
    "descripcion_avance": "Se completó el 50% de la excavación.",
    "porcentaje_avance": 50.00,
    "foto_evidencia": "https://storage.example.com/proyecto1/tarea1/foto_20241108.jpg",
    "creado_en": "2024-11-08T14:00:00.000Z",
    "actualizado_en": "2024-11-08T14:00:00.000Z"
  }
]
```

---

## Registro de Horas

### 24. Registrar Horas Trabajadas
**Endpoint:** `POST /api/registros`

**Headers:** Requiere token

**Request Body:**
```json
{
  "id_usuario": 3,
  "id_tarea": 1,
  "horas_trabajadas": 8.5,
  "fecha_trabajo": "2024-11-08"
}
```

**Respuesta Exitosa (201):**
```json
{
  "id_registro": 1
}
```

**Errores Posibles:**
```json
// 400 - Campos faltantes
{
  "message": "id_usuario, id_tarea y horas_trabajadas requeridos"
}
```

---

### 25. Listar Registros de Horas de un Usuario
**Endpoint:** `GET /api/registros/usuario/:userId`

**Ejemplo:** `GET /api/registros/usuario/3`

**Headers:** Requiere token

**Respuesta Exitosa (200):**
```json
[
  {
    "id_registro": 2,
    "id_usuario": 3,
    "id_tarea": 1,
    "horas_trabajadas": 7.00,
    "fecha_trabajo": "2024-11-09",
    "creado_en": "2024-11-09T18:00:00.000Z",
    "actualizado_en": "2024-11-09T18:00:00.000Z"
  },
  {
    "id_registro": 1,
    "id_usuario": 3,
    "id_tarea": 1,
    "horas_trabajadas": 8.50,
    "fecha_trabajo": "2024-11-08",
    "creado_en": "2024-11-08T17:30:00.000Z",
    "actualizado_en": "2024-11-08T17:30:00.000Z"
  }
]
```

---

## Gastos

### 26. Crear Gasto
**Endpoint:** `POST /api/gastos`

**Headers:** Requiere token + Rol: Administrador, Arquitecto o Supervisor

**Request Body:**
```json
{
  "id_proyecto": 1,
  "descripcion": "Compra de cemento y arena para cimientos",
  "monto": 25000.00,
  "fecha_gasto": "2024-11-08",
  "id_categoria_gasto": 1
}
```

**Respuesta Exitosa (201):**
```json
{
  "id_gasto": 1
}
```

**Errores Posibles:**
```json
// 400 - Campos faltantes
{
  "message": "id_proyecto y monto requeridos"
}

// 403 - Sin permisos
{
  "message": "Acceso denegado"
}
```

---

### 27. Listar Gastos de un Proyecto
**Endpoint:** `GET /api/gastos/proyecto/:proyectoId`

**Ejemplo:** `GET /api/gastos/proyecto/1`

**Headers:** Requiere token

**Respuesta Exitosa (200):**
```json
[
  {
    "id_gasto": 1,
    "id_proyecto": 1,
    "descripcion": "Compra de cemento y arena para cimientos",
    "monto": 25000.00,
    "fecha_gasto": "2024-11-08",
    "id_categoria_gasto": 1,
    "nombre_categoria": "Materiales",
    "creado_en": "2024-11-08T10:00:00.000Z",
    "actualizado_en": "2024-11-08T10:00:00.000Z"
  },
  {
    "id_gasto": 2,
    "id_proyecto": 1,
    "descripcion": "Pago de maquinaria pesada - Excavadora",
    "monto": 15000.00,
    "fecha_gasto": "2024-11-09",
    "id_categoria_gasto": 3,
    "nombre_categoria": "Maquinaria",
    "creado_en": "2024-11-09T11:30:00.000Z",
    "actualizado_en": "2024-11-09T11:30:00.000Z"
  }
]
```

---

## Categorías de Gasto

### 28. Listar Categorías
**Endpoint:** `GET /api/categorias`

**Headers:** Requiere token

**Respuesta Exitosa (200):**
```json
[
  {
    "id_categoria_gasto": 1,
    "nombre_categoria": "Materiales"
  },
  {
    "id_categoria_gasto": 2,
    "nombre_categoria": "Mano de obra"
  },
  {
    "id_categoria_gasto": 3,
    "nombre_categoria": "Maquinaria"
  },
  {
    "id_categoria_gasto": 4,
    "nombre_categoria": "Transporte"
  }
]
```

---

### 29. Crear Categoría
**Endpoint:** `POST /api/categorias`

**Headers:** Requiere token + Rol: Administrador, Arquitecto o Supervisor

**Request Body:**
```json
{
  "nombre_categoria": "Herramientas"
}
```

**Respuesta Exitosa (201):**
```json
{
  "id_categoria_gasto": 5
}
```

**Errores Posibles:**
```json
// 400 - Campo faltante
{
  "message": "nombre_categoria requerido"
}

// 403 - Sin permisos
{
  "message": "Acceso denegado"
}
```

---

## Archivos

### 30. Registrar Archivo
**Endpoint:** `POST /api/archivos`

**Headers:** Requiere token

**Request Body:**
```json
{
  "bucket": "disar-storage",
  "tipo_archivo": "Plano",
  "ruta_archivo": "https://storage.example.com/proyecto1/planos/plano_estructural.pdf"
}
```

**Respuesta Exitosa (201):**
```json
{
  "id_archivo": 1
}
```

**Errores Posibles:**
```json
// 400 - Campo faltante
{
  "message": "ruta_archivo requerida"
}
```

---

### 31. Listar Archivos
**Endpoint:** `GET /api/archivos`

**Headers:** Requiere token

**Respuesta Exitosa (200):**
```json
[
  {
    "id_archivo": 2,
    "bucket": "disar-storage",
    "tipo_archivo": "Fotografía",
    "ruta_archivo": "https://storage.example.com/proyecto1/fotos/foto_avance_nov09.jpg",
    "creado_en": "2024-11-09T15:00:00.000Z"
  },
  {
    "id_archivo": 1,
    "bucket": "disar-storage",
    "tipo_archivo": "Plano",
    "ruta_archivo": "https://storage.example.com/proyecto1/planos/plano_estructural.pdf",
    "creado_en": "2024-11-08T09:00:00.000Z"
  }
]
```

---

## Errores Generales

### Error de Autenticación
```json
// 401 - Token no proporcionado o inválido
{
  "message": "Token requerido"
}

{
  "message": "Token inválido o expirado"
}
```

### Error de Autorización
```json
// 403 - Sin permisos para la acción
{
  "message": "Acceso denegado"
}

{
  "message": "Rol no disponible en token"
}
```

---

## Ejemplos con cURL

### Login
```bash
curl -X POST http://localhost:3001/api/usuarios/login \
  -H "Content-Type: application/json" \
  -d '{"correo":"juan.perez@example.com","contrasena":"Password123!"}'
```

### Crear Proyecto (con token)
```bash
curl -X POST http://localhost:3001/api/proyectos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -d '{
    "nombre_proyecto":"Construcción Edificio Central",
    "descripcion":"Edificio de oficinas de 5 pisos",
    "ubicacion":"Av. Principal #123",
    "fecha_inicio":"2024-12-01",
    "fecha_fin_estimada":"2025-06-30",
    "presupuesto_total":5000000.00,
    "id_usuario_creador":1
  }'
```

### Listar Tareas de un Proyecto
```bash
curl -X GET "http://localhost:3001/api/tareas?proyecto=1" \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

---

## Ejemplos con PowerShell

### Login
```powershell
$body = @{
    correo = "juan.perez@example.com"
    contrasena = "Password123!"
} | ConvertTo-Json

$response = Invoke-RestMethod -Method Post -Uri "http://localhost:3001/api/usuarios/login" -Body $body -ContentType "application/json"
$token = $response.token
```

### Crear Proyecto
```powershell
$headers = @{
    Authorization = "Bearer $token"
    "Content-Type" = "application/json"
}

$body = @{
    nombre_proyecto = "Construcción Edificio Central"
    descripcion = "Edificio de oficinas de 5 pisos"
    ubicacion = "Av. Principal #123"
    fecha_inicio = "2024-12-01"
    fecha_fin_estimada = "2025-06-30"
    presupuesto_total = 5000000.00
    id_usuario_creador = 1
} | ConvertTo-Json

Invoke-RestMethod -Method Post -Uri "http://localhost:3001/api/proyectos" -Headers $headers -Body $body
```

### Listar Proyectos
```powershell
$headers = @{
    Authorization = "Bearer $token"
}

Invoke-RestMethod -Method Get -Uri "http://localhost:3001/api/proyectos" -Headers $headers
```

---

## Notas Importantes

1. **Tokens JWT**: Los tokens expiran en 1 hora. Debes hacer login nuevamente para obtener un nuevo token.

2. **Roles y Permisos**:
   - **Administrador**: Acceso completo a todos los endpoints
   - **Arquitecto**: Puede crear/editar proyectos y tareas
   - **Supervisor**: Puede actualizar tareas, crear gastos y reportes
   - **Obrero**: Puede ver sus tareas, crear reportes y registrar horas

3. **Fechas**: Usar formato ISO `YYYY-MM-DD`

4. **Decimales**: Para montos y porcentajes, usar punto decimal (no coma)

5. **IDs**: Todos los IDs son numéricos enteros

6. **Cascada**: Al eliminar un proyecto, se eliminan automáticamente todas sus tareas, gastos y registros relacionados.
