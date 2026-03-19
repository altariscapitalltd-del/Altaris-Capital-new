import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'

export async function GET(req: NextRequest) {
  const token = req.cookies.get('token')?.value
  if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const payload = await verifyToken(token)
  if (!payload?.userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  return NextResponse.json({
    user: {
      id: payload.userId,
      role: payload.role || 'USER',
      name: typeof payload.name === 'string' ? payload.name : 'User',
      email: '',
      kycStatus: 'NOT_SUBMITTED',
      bonusClaimed: false,
      notifications: [],
    },
  })
}
