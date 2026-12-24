const rateLimitStore = {}

export function checkRateLimit(key, limit = 5, windowMs = 60000) {
  const now = Date.now()
  if (!rateLimitStore[key] || now > rateLimitStore[key].resetTime) {
    rateLimitStore[key] = { count: 1, resetTime: now + windowMs }
    return true
  }
  if (rateLimitStore[key].count >= limit) return false
  rateLimitStore[key].count++
  return true
}

export function sanitizeInput(str) {
  if (typeof str !== 'string') return ''
  return str.replace(/[<>]/g, '').replace(/javascript:/gi, '').replace(/on\w+\s*=/gi, '').trim().slice(0, 5000)
}

export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function getClientIP(req) {
  return req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.headers['x-real-ip'] || 'unknown'
}

// 90 days — Brian stays signed in so he rarely needs the password
const TOKEN_TTL_MS = 90 * 24 * 60 * 60 * 1000

function getSigningKey(password) {
  return crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  )
}

async function signToken(timestamp, password) {
  const key = await getSigningKey(password)
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(String(timestamp)))
  const bytes = new Uint8Array(sig)
  let hex = ''
  for (const b of bytes) hex += b.toString(16).padStart(2, '0')
  return hex
}

export async function createAdminToken(password, now = Date.now()) {
  const timestamp = now.toString(36)
  return `${timestamp}.${await signToken(timestamp, password)}`
}

export async function verifyAdminToken(request, password, now = Date.now()) {
  if (!password) return { ok: false, status: 500, message: 'Admin not configured' }

  const raw = (request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '').trim()
  if (!raw) return { ok: false, status: 401, message: 'Unauthorized' }

  const parts = raw.split('.')
  if (parts.length !== 2) return { ok: false, status: 401, message: 'Invalid token' }

  const [timestamp, providedSig] = parts
  const issuedAt = parseInt(timestamp, 36)
  if (!issuedAt || Number.isNaN(issuedAt)) return { ok: false, status: 401, message: 'Invalid token' }

  if (now - issuedAt > TOKEN_TTL_MS || issuedAt - now > 60000) {
    return { ok: false, status: 401, message: 'Invalid or expired token' }
  }

  const expectedSig = await signToken(timestamp, password)
  const provided = new TextEncoder().encode(providedSig)
  const expected = new TextEncoder().encode(expectedSig)
  if (provided.length !== expected.length) {
    return { ok: false, status: 401, message: 'Invalid or expired token' }
  }
  let diff = 0
  for (let i = 0; i < expected.length; i++) diff |= provided[i] ^ expected[i]
  if (diff !== 0) return { ok: false, status: 401, message: 'Invalid or expired token' }

  return { ok: true }
}
