# Taskly API

API REST para **Taskly**, una aplicación de gestión de tareas. Permite crear, completar y borrar tareas, y organizarlas en proyectos con nombre y color. Los datos se guardan en PostgreSQL.

Es el backend de un frontend hecho con HTML, CSS y JavaScript sin frameworks, que antes guardaba los datos en `localStorage` y ahora los pide a esta API con `fetch`.

## Tecnologías

| Herramienta | Uso |
|---|---|
| [Bun](https://bun.com) | Entorno de ejecución de TypeScript |
| [Hono](https://hono.dev) | Rutas HTTP y middleware (CORS) |
| [Drizzle ORM](https://orm.drizzle.team) | Esquema de la base de datos y consultas con tipos |
| [PostgreSQL](https://www.postgresql.org) | Base de datos |

## Funcionalidades

- CRUD de tareas: listar, crear, marcar como hecha o pendiente, y borrar.
- Proyectos: listar, crear y borrar.
- Al borrar un proyecto, sus tareas no se pierden: se quedan sin proyecto (`ON DELETE SET NULL`).
- Validación de los datos de entrada, con errores `400` y un mensaje claro.
- Respuestas `404` cuando el recurso no existe.
- CORS limitado al origen del frontend.
- Configuración mediante variables de entorno: las credenciales no están en el código.

## Endpoints

### Tareas

| Método | Ruta | Descripción | Respuesta |
|---|---|---|---|
| `GET` | `/tareas` | Lista las tareas, ordenadas por fecha | `200` |
| `POST` | `/tareas` | Crea una tarea | `201` · `400` |
| `PATCH` | `/tareas/:id` | Marca una tarea como hecha o pendiente | `200` · `404` |
| `DELETE` | `/tareas/:id` | Borra una tarea | `200` · `404` |

Ejemplo para crear una tarea (solo `texto` es obligatorio):

```json
POST /tareas
{
  "texto": "Comprar pan",
  "fecha": "2026-12-16",
  "hora": "18:30",
  "prioridad": "Alta",
  "proyectoId": 1
}
```

Para marcarla como hecha:

```json
PATCH /tareas/1
{ "hecha": true }
```

### Proyectos

| Método | Ruta | Descripción | Respuesta |
|---|---|---|---|
| `GET` | `/proyectos` | Lista los proyectos | `200` |
| `POST` | `/proyectos` | Crea un proyecto | `201` · `400` |
| `DELETE` | `/proyectos/:id` | Borra un proyecto (sus tareas pasan a no tener proyecto) | `200` · `404` |

```json
POST /proyectos
{ "nombre": "Casa", "color": "#e74c3c" }
```

### Otros

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/ping` | Comprueba que la API está en marcha (responde `pong`) |

## Modelo de datos

**proyectos**: `id`, `nombre`, `color`

**tareas**: `id`, `proyecto_id` (opcional, referencia a `proyectos`), `texto`, `fecha` (por defecto, hoy), `hora` (opcional), `prioridad` (`Alta`, `Media` o `Baja`; por defecto `Media`), `hecha` (por defecto `false`)

El esquema está definido en [`schema.ts`](schema.ts) y Drizzle lo aplica a la base de datos.

## Estructura

```
├── index.ts            # Arranque de la app, CORS y montaje de las rutas
├── db.ts               # Conexión a PostgreSQL con Drizzle
├── schema.ts           # Definición de las tablas
├── drizzle.config.ts   # Configuración de drizzle-kit
└── rutas/
    ├── tareas.ts       # Endpoints de /tareas
    └── proyectos.ts    # Endpoints de /proyectos
```

## Instalación

Requisitos: [Bun](https://bun.com) y PostgreSQL.

1. Instala las dependencias:
   ```bash
   bun install
   ```
2. Crea una base de datos vacía en PostgreSQL, por ejemplo `taskly`.
3. Copia `.env.example` a `.env` y pon tus credenciales:
   ```
   DATABASE_URL=postgres://usuario:contraseña@localhost:5432/taskly
   ```
4. Crea las tablas a partir del esquema:
   ```bash
   bun run db:push
   ```
5. Arranca la API (se reinicia sola al guardar cambios):
   ```bash
   bun run dev
   ```

La API queda disponible en `http://localhost:3000`.

Para ver y editar los datos en el navegador:

```bash
bun run db:studio
```

## Próximos pasos

- Registro, inicio de sesión y sesiones con Better Auth.
- Tareas y proyectos asociados a cada usuario.
- Despliegue.
