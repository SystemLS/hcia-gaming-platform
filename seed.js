require('dotenv').config({ path: '.env' })
const { Pool } = require('pg')
const { PrismaPg } = require('@prisma/adapter-pg')
const { PrismaClient } = require('@prisma/client')

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  await prisma.track.upsert({
    where: { slug: 'hcia-datacom' },
    update: {},
    create: {
      id: 'track-hcia-123',
      title: 'HCIA Datacom',
      description: 'Trilha oficial para a certificação Huawei HCIA Datacom.',
      slug: 'hcia-datacom',
      icon: '🌐',
      color: '#e74c3c',
      orderIndex: 1,
    }
  })

  await prisma.module.upsert({
    where: { id: 'b3016a65-8b20-4107-94d0-43edb10ff56a' },
    update: {},
    create: {
      id: 'b3016a65-8b20-4107-94d0-43edb10ff56a',
      trackId: 'track-hcia-123',
      title: 'VRP & Configurações Básicas',
      description: 'Aprende os fundamentos do sistema VRP.',
      icon: '🖥️',
      color: '#e74c3c',
      orderIndex: 1,
    },
  })

  await prisma.lab.upsert({
    where: { id: '5dc7a28e-5b12-4cf4-91b6-9bbbcbe3f92d' },
    update: {},
    create: {
      id: '5dc7a28e-5b12-4cf4-91b6-9bbbcbe3f92d',
      moduleId: 'b3016a65-8b20-4107-94d0-43edb10ff56a',
      title: 'Introdução ao VRP',
      theoryContent: '<h3>O que é o VRP?</h3><p>O Versatile Routing Platform é o sistema operativo base usado nos equipamentos Huawei...</p>',
      xpReward: 100,
      orderIndex: 1,
      type: 'VRP'
    },
  })

  await prisma.labStep.deleteMany({ where: { labId: '5dc7a28e-5b12-4cf4-91b6-9bbbcbe3f92d' } })
  await prisma.labStep.createMany({
    data: [
      {
        labId: '5dc7a28e-5b12-4cf4-91b6-9bbbcbe3f92d',
        instruction: 'Entra na System View',
        expectedCommand: '^(system-view|sys)$',
        hint: 'Usa o comando system-view ou sys',
        outputText: 'Enter system view, return user view with Ctrl+Z.\n[Huawei]',
        orderIndex: 1,
      },
      {
        labId: '5dc7a28e-5b12-4cf4-91b6-9bbbcbe3f92d',
        instruction: 'Muda o nome do router para R1',
        expectedCommand: '^(sysname R1|sys R1)$',
        hint: 'Usa sysname R1',
        outputText: '[R1]',
        orderIndex: 2,
      }
    ]
  })

  console.log('Seed completo com Tracks e Regex suportado!')
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
