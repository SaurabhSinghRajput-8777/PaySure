'use server'

import { currentUser } from '@clerk/nextjs/server'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'

export async function syncUser() {
  const user = await currentUser()
  
  if (!user) return null

  // Check if user exists in DB
  const dbUser = await prisma.user.findUnique({
    where: { clerkId: user.id }
  })

  // If not, create them
  if (!dbUser) {
    await prisma.user.create({
      data: {
        clerkId: user.id,
        email: user.emailAddresses[0].emailAddress,
        name: `${user.firstName} ${user.lastName}`,
        avatarUrl: user.imageUrl,
        role: "FREELANCER" // Default role, they can change it later
      }
    })
  }

  return dbUser
}