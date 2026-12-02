-- CreateEnum
CREATE TYPE "Role" AS ENUM ('ADMIN', 'USER');

-- CreateEnum
CREATE TYPE "EstadoPerro" AS ENUM ('DISPONIBLE', 'EN_PROCESO', 'ADOPTADO');

-- CreateEnum
CREATE TYPE "EstadoAdopcion" AS ENUM ('PENDIENTE', 'APROBADA', 'RECHAZADA');

-- CreateTable
CREATE TABLE "users" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'USER',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "perros" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "raza" TEXT,
    "edad" INTEGER,
    "descripcion" TEXT,
    "fotoUrl" TEXT,
    "estado" "EstadoPerro" NOT NULL DEFAULT 'DISPONIBLE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "perros_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "adopciones" (
    "id" SERIAL NOT NULL,
    "estado" "EstadoAdopcion" NOT NULL DEFAULT 'PENDIENTE',
    "mensaje" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "userId" INTEGER NOT NULL,
    "perroId" INTEGER NOT NULL,

    CONSTRAINT "adopciones_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- AddForeignKey
ALTER TABLE "adopciones" ADD CONSTRAINT "adopciones_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "adopciones" ADD CONSTRAINT "adopciones_perroId_fkey" FOREIGN KEY ("perroId") REFERENCES "perros"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
