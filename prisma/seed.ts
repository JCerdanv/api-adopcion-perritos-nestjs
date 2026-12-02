import { PrismaClient } from '@prisma/client';
// import * as bcrypt from 'bcryptjs'; 
import bcrypt from 'bcryptjs';
const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash('Admin123!', 10);

  await prisma.user.upsert({
    where: { email: 'admin@albergue.com' },
    update: {},
    create: {
      name: 'Administrador',
      email: 'admin@albergue.com',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  await prisma.perro.createMany({
    data: [
      {
        nombre: 'Firulais',
        raza: 'Criollo',
        edad: 3,
        descripcion: 'Muy juguetón y cariñoso.',
      },
      {
        nombre: 'Luna',
        raza: 'Labrador',
        edad: 2,
        descripcion: 'Tranquila, le encanta dormir al sol.',
      },
    ],
    skipDuplicates: true,
  });

  console.log('Seed completado. Usuario admin: admin@albergue.com / Admin123!');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
