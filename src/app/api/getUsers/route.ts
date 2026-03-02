import { NextResponse } from 'next/server'
import { getAllUsers } from '@/app/lib/data'

export async function GET() {
  try {
    const users = await getAllUsers()
    return NextResponse.json(users, { status: 200 })
  } catch (error) {
    console.error('GET /api/getUsers failed:', error)
    return NextResponse.json({ message: 'Failed to fetch users' }, { status: 500 })
  }
}