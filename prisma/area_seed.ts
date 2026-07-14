import 'dotenv/config'
import { prisma } from '../src/lib/prisma'

async function main() {
  console.log('A criar a Área base (Curso) "Redes de Computadores - HCIA"...')

  let area = await prisma.area.findUnique({
    where: { slug: 'redes-hcia' }
  })

  if (!area) {
    area = await prisma.area.create({
      data: {
        title: 'Redes de Computadores - HCIA',
        description: 'Curso completo preparatório para certificação HCIA-Datacom.',
        slug: 'redes-hcia',
        color: '#40c4ff'
      }
    })
    console.log('Área criada:', area.title)
  } else {
    console.log('Área já existe:', area.title)
  }

  console.log('A associar todas as Trilhas órfãs a esta Área...')
  const result = await prisma.track.updateMany({
    where: { areaId: null },
    data: { areaId: area.id }
  })

  console.log(`Atualizadas ${result.count} trilhas para pertencerem à Área ${area.title}.`)
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect()
  })
