import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const DEMO_ACCOUNT = {
  full_name: 'sadiwantoro',
  email: 'hai@sociolizy.com',
  password: 'Sadiwantoro@95',
  level: 'Admin',
};

async function main() {
  const passwordHash = await bcrypt.hash(DEMO_ACCOUNT.password, 10);

  const user = await prisma.user.upsert({
    where: { email: DEMO_ACCOUNT.email },
    update: {
      full_name: DEMO_ACCOUNT.full_name,
      password: passwordHash,
      level: DEMO_ACCOUNT.level,
    },
    create: {
      full_name: DEMO_ACCOUNT.full_name,
      email: DEMO_ACCOUNT.email,
      password: passwordHash,
      level: DEMO_ACCOUNT.level,
    },
  });

  console.log(`✓ Akun demo siap: ${user.email} (${user.level}) — uuid: ${user.uuid}`);
}

main()
  .catch((error) => {
    console.error('✗ Gagal menjalankan seed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
