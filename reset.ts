import dotenv from 'dotenv';
dotenv.config();

import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient();

async function main() {
  const email = 'leonardorafa83@gmail.com';
  const newPassword = 'LilStrong24@';
  
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    console.log(`User with email ${email} not found!`);
    return;
  }
  
  const hash = await bcrypt.hash(newPassword, 10);
  await prisma.user.update({
    where: { email },
    data: { passwordHash: hash }
  });
  console.log('Password updated successfully for ' + email);
}

main().catch(console.error).finally(() => prisma.$disconnect());
