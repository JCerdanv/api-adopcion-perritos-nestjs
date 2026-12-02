# Albergue de Perritos - API

API REST hecha con **NestJS + Prisma + PostgreSQL**, con autenticación JWT, control de acceso basado en roles (`USER` / `ADMIN`) y CRUD completo para 3 entidades: usuarios, perros y adopciones.

> **Estado del proyecto:** Todos los bugs de lógica, validación, seguridad (guards/JWT) e importación ESM han sido resueltos y verificados mediante pruebas end-to-end. Consulta el detalle técnico en [`errores_logicos_encontrados.md`](./errores_logicos_encontrados.md).

## Requisitos

- Node.js 20+
- PostgreSQL corriendo localmente (o accesible por red)

## Cómo levantar el proyecto

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Crea el archivo `.env` a partir de `.env.example` y ajusta las credenciales de tu base de datos PostgreSQL:

   ```bash
   cp .env.example .env
   ```

   ```env
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/perritos_fixme?schema=public"
   JWT_SECRET="cambia-este-secreto"
   ```

3. Genera el cliente de Prisma y corre las migraciones:

   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   ```

4. Siembra datos de ejemplo (usuario admin + perros iniciales):

   ```bash
   npm run prisma:seed
   ```

   Usuario admin por defecto: `admin@albergue.com` / `Admin123!`

5. Levanta el servidor en modo desarrollo:

   ```bash
   npm run start:dev
   ```

## Estructura del proyecto

```text
src/
  prisma/        conexión a la base de datos (PrismaService/PrismaModule)
  auth/          registro, login y JWT (guards, decorators, dto)
  users/         usuarios
  perros/        perros del albergue
  adopciones/    solicitudes de adopción
  main.ts        arranque de la app (ValidationPipe global)
prisma/
  schema.prisma  modelo de datos (User, Perro, Adopcion)
  seed.ts         datos de ejemplo
```

## Recursos (Endpoints)

- `POST /auth/register`, `POST /auth/login` — Registro e inicio de sesión (público)
- `GET /users/me` — Perfil del usuario autenticado (requiere JWT)
- `GET /perros`, `GET /perros/:id` — Listado y detalle de perros disponibles (público)
- `POST /perros`, `PATCH /perros/:id`, `DELETE /perros/:id` — Gestión de perros (requiere JWT + rol `ADMIN`)
- `POST /adopciones`, `GET /adopciones/mias` — Crear solicitud y consultar mis adopciones (requiere JWT)
- `GET /adopciones`, `PATCH /adopciones/:id` — Listar todas las solicitudes y aprobar/rechazar adopciones (requiere JWT + rol `ADMIN`)

## Resumen de correcciones realizadas

Se identificaron y corrigieron **11 incidencias** (1 error de compatibilidad ESM en terminal y 10 bugs de lógica en DTOs, Guards, Controllers y Services):

- **Importación ESM (`prisma/seed.ts`, `users.service.ts`, `auth.service.ts`):** Ajuste de `bcryptjs` a importación por defecto (`import bcrypt from 'bcryptjs'`).
- **Autenticación y Usuarios (`users.service.ts`, `auth.service.ts`):** Corrección de condición invertida en registro duplicado y orden de argumentos en `bcrypt.compare`.
- **Seguridad y Roles (`jwt-auth.guard.ts`, `roles.guard.ts`, `perros.controller.ts`):** Extracción correcta del token `Bearer`, inversión de validación de rol y orden correcto `@UseGuards(JwtAuthGuard, RolesGuard)`.
- **Validaciones y Adopciones (`create-perro.dto.ts`, `create-adopcion.dto.ts`, `adopciones.controller.ts`, `adopciones.service.ts`):** Decoradores `@IsOptional()` e `@IsInt()`, asignación de `user.id` desde el token, validación de existencia/disponibilidad del perro y actualización del estado a `ADOPTADO` solo al aprobar la solicitud.

El desglose línea por línea se encuentra documentado en [`errores_logicos_encontrados.md`](./errores_logicos_encontrados.md).
