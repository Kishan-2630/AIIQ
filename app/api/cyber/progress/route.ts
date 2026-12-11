import { NextRequest } from 'next/server'
import { getSessionFromRequest } from '@/lib/auth'
import { apiResponse, apiError } from '@/lib/utils'
import { getProgress } from '@/lib/cyber/progress'

// GET /api/cyber/progress — the learner's status for every module, points and badges
export async function GET(req: NextRequest) {
  try {
    const payload = await getSessionFromRequest(req)
    if (!payload) return apiError('Unauthorized', 401)
    return apiResponse(await getProgress(payload.sub))
  } catch (error) {
    console.error('[cyber/progress]', error)
    return apiError('Failed to load progress', 500)
  }
}
