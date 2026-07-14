import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '@prisma/client'

import { track1 } from './data/track1'
import { track2 } from './data/track2'
import { track3 } from './data/track3'
import { track4 } from './data/track4'
import { track5 } from './data/track5'

const connectionString = "postgresql://postgres:@localhost:5432/hcia_gaming?schema=public"
const pool = new Pool({ connectionString })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('Cleaning up existing curriculum data...')
  await prisma.track.deleteMany()

  console.log('Seeding MEGA HCIA-Datacom Curriculum (60 Labs, 20 Quizzes, 200 Questions)...')

  const allTracks = [track1, track2, track3, track4, track5]

  for (let i = 0; i < allTracks.length; i++) {
    const trackData = allTracks[i]
    console.log(`Seeding Track ${i + 1}: ${trackData.title}`)
    
    await prisma.track.create({
      data: {
        title: trackData.title,
        slug: trackData.slug,
        description: trackData.description,
        color: trackData.color,
        orderIndex: i + 1,
        modules: {
          create: trackData.modules.map((mod, modIndex) => ({
            title: mod.title,
            description: mod.description,
            orderIndex: modIndex + 1,
            labs: {
              create: mod.labs.map((lab, labIndex) => ({
                title: lab.title,
                theoryContent: lab.theoryContent,
                xpReward: lab.xpReward,
                type: lab.type,
                orderIndex: labIndex + 1,
                labSteps: {
                  create: lab.steps.map((step, stepIndex) => ({
                    instruction: step.instruction,
                    expectedCommand: step.expectedCommand,
                    hint: step.hint,
                    outputText: step.outputText,
                    orderIndex: stepIndex + 1
                  }))
                }
              }))
            },
            quizzes: {
              create: mod.quizzes.map((quiz, quizIndex) => ({
                question: quiz.question,
                orderIndex: quizIndex + 1,
                options: {
                  create: quiz.options.map(opt => ({
                    optionText: opt.text,
                    isCorrect: opt.isCorrect
                  }))
                }
              }))
            }
          }))
        }
      }
    })
  }

  console.log('Seeding concluído com sucesso! Pode verificar as novas informações na plataforma.')
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
