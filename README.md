# DISAR Backend

Backend del sistema de gestión de proyectos DISAR con MySQL y JWT.

## Requisitos
- Node.js 16+
- MySQL con la base de datos `disar` (ver esquema SQL del proyecto)

## Instalación

1. Copiar `.env.example` a `.env`:
```powershell
Copy-Item .env.example .env
```

2. Instalar dependencias:
```powershell
npm install
```

3. Crear la base de datos ejecutando el script SQL proporcionado en MySQL

4. Iniciar el servidor:
```powershell
npm start
```

El servidor escuchará en http://localhost:3001

## Endpoints Principales

### Autenticación
- `POST /api/usuarios/register` - Registro de usuario
- `POST /api/usuarios/login` - Login (retorna token JWT)

### Usuarios
- `GET /api/usuarios` - Listar usuarios (requiere token)
- `GET /api/usuarios/:id` - Obtener usuario (requiere token)
- `PUT /api/usuarios/:id` - Actualizar usuario (requiere token)
- `DELETE /api/usuarios/:id` - Eliminar usuario (requiere token)

### Roles
- `GET /api/roles` - Listar roles (requiere token)

### Proyectos
- `POST /api/proyectos` - Crear proyecto (Admin/Arquitecto)
- `GET /api/proyectos` - Listar proyectos
- `GET /api/proyectos/:id` - Obtener proyecto
- `PUT /api/proyectos/:id` - Actualizar proyecto (Admin/Arquitecto)
- `DELETE /api/proyectos/:id` - Eliminar proyecto (Admin)

### Tareas
- `POST /api/tareas` - Crear tarea (Admin/Arquitecto)
- `GET /api/tareas?proyecto=:id` - Listar tareas (filtrar por proyecto)
- `GET /api/tareas/:id` - Obtener tarea
- `PUT /api/tareas/:id` - Actualizar tarea (Admin/Arquitecto/Supervisor)
- `DELETE /api/tareas/:id` - Eliminar tarea (Admin)

### Asignaciones
- `POST /api/asignaciones` - Asignar tarea a usuario (Admin/Arquitecto)
- `GET /api/asignaciones/usuario/:userId` - Listar asignaciones de un usuario
- `GET /api/asignaciones/tarea/:tareaId` - Listar usuarios asignados a una tarea
- `DELETE /api/asignaciones/:id` - Eliminar asignación (Admin/Arquitecto)

### Reportes de Avance
- `POST /api/reportes` - Crear reporte de avance
- `GET /api/reportes/tarea/:tareaId` - Listar reportes de una tarea

### Registro de Horas
- `POST /api/registros` - Registrar horas trabajadas
- `GET /api/registros/usuario/:userId` - Listar registros de un usuario

### Gastos
- `POST /api/gastos` - Crear gasto (Admin/Arquitecto/Supervisor)
- `GET /api/gastos/proyecto/:proyectoId` - Listar gastos de un proyecto

### Categorías de Gasto
- `GET /api/categorias` - Listar categorías
- `POST /api/categorias` - Crear categoría (Admin/Arquitecto/Supervisor)

### Archivos
- `POST /api/archivos` - Registrar archivo
- `GET /api/archivos` - Listar archivos

## Autenticación

El sistema usa JWT con secreto `disar_pg2_2025` (configurable en `.env`) y expiración de 1 hora.

Para endpoints protegidos, incluir el header:
```
Authorization: Bearer <token>
```

## Variables de Entorno

```
DB_NAME2=cobros
DB_USER2=root
DB_PASS2=admin
DB_HOST2=localhost
JWT_SECRET=disar_pg2_2025
PORT=3001
```

## Roles

- **Administrador**: Acceso completo
- **Arquitecto**: Crear y gestionar proyectos y tareas
- **Supervisor**: Actualizar tareas, crear gastos y reportes
- **Obrero**: Ver tareas asignadas, crear reportes y registros de horas

## Seguridad

- Contraseñas hasheadas con bcrypt (10 rounds)
- Tokens JWT válidos por 1 hora
- Autorización basada en roles
- Validación de entrada en todos los endpoints
