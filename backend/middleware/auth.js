import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export const COOKIE_NAME = 'token'

// Reads the login cookie and returns the logged-in user, or null.
export async function getUserFromRequest(req) {
  const token = req.cookies?.[COOKIE_NAME]
  if (!token) return null

  try {
    // verify() checks the token was signed with OUR secret and has not expired.
    // If someone edits or fakes a token, this throws an error.
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    return await User.findById(payload.userId)
  } catch {
    return null
  }
}

// Middleware for routes that need a logged-in user.
// Usage later: app.get('/api/orders', requireAuth, handler)
export async function requireAuth(req, res, next) {
  const user = await getUserFromRequest(req)

  if (!user) {
    return res.status(401).json({ message: 'Please log in first' })
  }

  req.user = user // make the user available to the route handler
  next()
}
