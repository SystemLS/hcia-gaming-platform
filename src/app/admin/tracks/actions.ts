'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function exportTrack(trackId: string) {
  try {
    const trackData = await prisma.track.findUnique({
      where: { id: trackId },
      include: {
        modules: {
          include: {
            labs: { include: { labSteps: true } },
            quizzes: { include: { options: true } }
          }
        }
      }
    })

    if (!trackData) throw new Error('Trilha não encontrada.')
    
    // Cleanup IDs so it can be imported cleanly
    const cleanData = {
      title: trackData.title,
      description: trackData.description,
      slug: trackData.slug + '-' + Date.now().toString().slice(-4), // avoid slug collision
      modules: trackData.modules.map(m => ({
        title: m.title,
        description: m.description,
        orderIndex: m.orderIndex,
        labs: m.labs.map(l => ({
          title: l.title,
          theoryContent: l.theoryContent,
          xpReward: l.xpReward,
          orderIndex: l.orderIndex,
          type: l.type,
          labSteps: l.labSteps.map(s => ({
            instruction: s.instruction,
            expectedCommand: s.expectedCommand,
            hint: s.hint,
            outputText: s.outputText,
            orderIndex: s.orderIndex
          }))
        })),
        quizzes: m.quizzes.map(q => ({
          question: q.question,
          category: q.category,
          explanation: q.explanation,
          orderIndex: q.orderIndex,
          options: q.options.map(o => ({
            optionText: o.optionText,
            isCorrect: o.isCorrect
          }))
        }))
      }))
    }

    return { success: true, jsonStr: JSON.stringify(cleanData, null, 2) }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}

export async function importTrack(jsonStr: string) {
  try {
    const data = JSON.parse(jsonStr)

    if (!data.title || !data.modules) {
      throw new Error('Ficheiro JSON inválido ou corrompido.')
    }

    // Insert everything nested using Prisma create
    await prisma.track.create({
      data: {
        title: data.title + ' (Imported)',
        description: data.description,
        slug: data.slug || 'imported-' + Date.now(),
        modules: {
          create: data.modules.map((m: any) => ({
            title: m.title,
            description: m.description,
            orderIndex: m.orderIndex,
            labs: {
              create: m.labs.map((l: any) => ({
                title: l.title,
                theoryContent: l.theoryContent,
                xpReward: l.xpReward,
                orderIndex: l.orderIndex,
                type: l.type,
                labSteps: {
                  create: l.labSteps.map((s: any) => ({
                    instruction: s.instruction,
                    expectedCommand: s.expectedCommand,
                    hint: s.hint,
                    outputText: s.outputText,
                    orderIndex: s.orderIndex
                  }))
                }
              }))
            },
            quizzes: {
              create: m.quizzes.map((q: any) => ({
                question: q.question,
                category: q.category,
                explanation: q.explanation,
                orderIndex: q.orderIndex,
                options: {
                  create: q.options.map((o: any) => ({
                    optionText: o.optionText,
                    isCorrect: o.isCorrect
                  }))
                }
              }))
            }
          }))
        }
      }
    })

    revalidatePath('/admin/tracks')
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
}
