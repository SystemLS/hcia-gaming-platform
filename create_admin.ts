import 'dotenv/config';
import { prisma } from './src/lib/prisma';
import bcrypt from 'bcryptjs';

async function main() {
  const email = 'admin@hcia.com';
  const password = 'AdminPassword123!';
  
  console.log('A gerar hash da password...');
  const passwordHash = await bcrypt.hash(password, 10);

  console.log('A criar utilizador...');
  const admin = await prisma.user.create({
    data: {
      email,
      passwordHash,
      displayName: 'Administrador Principal',
      role: 'teacher',
    }
  });
  
  console.log('Admin criado com sucesso!');
  console.log('Email:', email);
  console.log('Password:', password);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
