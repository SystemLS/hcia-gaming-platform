import { prisma } from './src/lib/prisma';

async function main() {
  try {
    const user = await prisma.user.findUnique({
      where: { email: 'naulilia.neto@gmail.com' }
    });
    console.log('User found:', user);
  } catch (e) {
    console.error('DB Error:', e);
  }
}
main();
