# Albergue de Perritos - API (fixme)

API REST hecha con NestJS + Prisma + PostgreSQL, con autenticación JWT y un
CRUD para 3 tablas: usuarios, perros y adopciones.

> Este repositorio se usa como ejercicio de práctica: a propósito tiene
> errores regados en el código. Esta vez son de otro nivel: la mayoría son
> errores de LÓGICA (condiciones invertidas, campos cruzados, filtros que
> no deberían estar, orden de guards, etc.), **no hay comentarios que los
> delaten** y el proyecto compila sin problemas. Hay que leer el código
> con calma y probar cada endpoint, no solo mirar lo que marca el editor
> en rojo.

## Requisitos

- Node.js 20+
- PostgreSQL corriendo localmente (o accesible por red)

## Cómo levantar el proyecto

1. Las dependencias ya están instaladas (`node_modules` incluido). Si
   hiciera falta, `npm install`.

2. El archivo `.env` ya viene con credenciales de ejemplo para un
   PostgreSQL local. Ajústalas si tu base de datos usa otras:

   ```
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/perritos_fixme?schema=public"
   JWT_SECRET="cambia-este-secreto"
   ```

3. Genera el cliente de Prisma y corre las migraciones:

   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   ```

4. (Opcional) Siembra datos de ejemplo (usuario admin + un par de perros):

   ```bash
   npm run prisma:seed
   ```

   Usuario admin: `admin@albergue.com` / `Admin123!`

5. Levanta el servidor en modo desarrollo:

   ```bash
   npm run start:dev
   ```

   Esta vez el proyecto sí levanta sin problemas. Eso no significa que
   esté bien: hay que probarlo a fondo.

## Estructura del proyecto

```
src/
  prisma/        conexión a la base de datos (PrismaService/PrismaModule)
  auth/           registro, login y JWT (guards, decorators, dto)
  users/          usuarios
  perros/         perros del albergue
  adopciones/     solicitudes de adopción
  main.ts         arranque de la app (aquí se configura el ValidationPipe)
prisma/
  schema.prisma   modelo de datos (User, Perro, Adopcion)
  seed.ts         datos de ejemplo
```

## Recursos

- `POST /auth/register`, `POST /auth/login`
- `GET /users/me` (requiere estar logueado)
- `GET /perros`, `GET /perros/:id` (público)
- `POST /perros`, `PATCH /perros/:id`, `DELETE /perros/:id` (requiere rol
  `ADMIN`)
- `POST /adopciones`, `GET /adopciones/mias` (requiere estar logueado)
- `GET /adopciones`, `PATCH /adopciones/:id` (requiere rol `ADMIN`)

## Reto

Hay **10 bugs** escondidos en distintas capas (dto, services, controllers,
guards), todos de comportamiento (nada que truene la compilación). Prueba
cada endpoint con Postman, Insomnia, Thunder Client o el REST Client de tu
editor, incluyendo el flujo completo: registrarte, loguearte, crear un
perro como admin, pedir una adopción como usuario normal, y aprobarla como
admin.

Tips:

- No te confíes de que "no marca error": son bugs de lógica pura.
- Prueba con un usuario normal Y con un usuario admin para cada endpoint
  protegido; algunos bugs solo se notan comparando ambos casos.
- Revisa el orden en el que se aplican los guards (`@UseGuards(...)`): a
  veces importa más de lo que parece.
- Si un endpoint responde con datos "raros" (vacíos, incompletos, o del
  usuario equivocado), revisa con qué campo se está filtrando o pasando
  el dato en el controller y en el service.
- Compara el comportamiento contra la sección "Recursos" de este README:
  ahí está descrito lo que cada endpoint debería hacer.
