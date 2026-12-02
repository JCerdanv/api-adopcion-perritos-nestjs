# Errores encontrados

**Nombre:** Jesus Nicomedes Cerdan Valenzuela
**Fecha:** 01/12/2026

> Tipos válidos: `Typo` (editor en rojo) · `Sintaxis` · `Terminal` (prisma / arranque / endpoint / tests) · `Lógica`

| # | Archivo | Línea | Tipo | ¿Qué estaba mal? | ¿Cómo lo detectaste? | ¿Cómo lo solucionaste? |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `prisma/seed.ts` (`users.service.ts` y `auth.service.ts`) | 2 | Terminal | Se importaba `import * as bcrypt from 'bcryptjs'` en un proyecto con `"type": "module"`, causando `TypeError: bcrypt.hash is not a function` | Al ejecutar `npm run prisma:seed` en la terminal | Cambié la importación a default import: `import bcrypt from 'bcryptjs'` |
| 2 | `src/users/users.service.ts` | 13 | Lógica | La condición `if (!existing)` lanzaba `ConflictException('El correo ya está registrado')` cuando el correo **no** existía | Al intentar registrar un usuario nuevo en `POST /auth/register` devolvía error 409 | Invertí la condición a `if (existing)` |
| 3 | `src/auth/auth.service.ts` | 30 | Lógica | Los argumentos en `bcrypt.compare(user.password, loginDto.password)` estaban invertidos (el hash iba primero y la clave plana después) | Al probar `POST /auth/login` con credenciales válidas siempre devolvía 401 | Invertí el orden a `bcrypt.compare(loginDto.password, user.password)` |
| 4 | `src/auth/guards/jwt-auth.guard.ts` | 31 | Lógica | `authHeader?.split(',')` dividía el encabezado `Authorization` por coma en lugar de espacio | Al enviar `Bearer <token>` en endpoints protegidos devolvía `Token no proporcionado` | Cambié el separador a `authHeader?.split(' ')` |
| 5 | `src/auth/guards/roles.guard.ts` | 27 | Lógica | La condición `if (hasRole)` bloqueaba con `ForbiddenException` a los usuarios que **sí** tenían el rol requerido | Al acceder como `ADMIN` a rutas protegidas devolvía error 403 | Invertí la condición a `if (!hasRole)` |
| 6 | `src/perros/perros.controller.ts` | 33, 40 | Lógica | `@UseGuards(RolesGuard, JwtAuthGuard)` ejecutaba `RolesGuard` antes que `JwtAuthGuard`, cuando `request.user` aún era `undefined` | Al llamar a `POST /perros` y `PATCH /perros/:id` con token de admin rechazaba el acceso | Invertí el orden a `@UseGuards(JwtAuthGuard, RolesGuard)` |
| 7 | `src/perros/dto/create-perro.dto.ts` | 8 | Lógica | La propiedad opcional `raza?: string` tenía `@IsString()` pero le faltaba `@IsOptional()` | Al crear un perro en `POST /perros` sin enviar el campo `raza` fallaba la validación (400) | Agregué el decorador `@IsOptional()` encima de `@IsString()` |
| 8 | `src/adopciones/dto/create-adopcion.dto.ts` | 4 | Lógica | `perroId: number` tenía el decorador `@IsString()` en lugar de validar un entero | Al enviar `{ "perroId": 1 }` en `POST /adopciones` fallaba el `ValidationPipe` (400) | Reemplacé `@IsString()` por `@IsInt()` |
| 9 | `src/adopciones/adopciones.controller.ts` | 43 | Lógica | Se pasaba `createAdopcionDto.perroId` como primer argumento a `adopcionesService.create()` en vez de `user.id` | Al crear una solicitud en `POST /adopciones` la adopción se asignaba a otro usuario o fallaba por llave foránea | Pasé `user.id` como primer argumento: `this.adopcionesService.create(user.id, createAdopcionDto)` |
| 10 | `src/adopciones/adopciones.service.ts` | 47 | Lógica | `if (updateAdopcionDto.estado !== 'APROBADA')` marcaba al perro como `ADOPTADO` cuando la solicitud era rechazada o pendiente, y no al aprobarla | Al aprobar una adopción con `PATCH /adopciones/:id` el perro seguía apareciendo `DISPONIBLE` | Cambié la condición a `if (updateAdopcionDto.estado === 'APROBADA')` |
| 11 | `src/adopciones/adopciones.service.ts` | 35 | Lógica | `create()` no verificaba si el perro existía ni si su estado era `DISPONIBLE` antes de registrar la solicitud | Permitía solicitar adopción para perros inexistentes o ya adoptados | Agregué validación previa con `findUnique` para lanzar `NotFoundException` o `BadRequestException` |


