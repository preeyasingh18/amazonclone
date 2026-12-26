import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { COOKIE_NAME, getUserFromRequest } from '../middleware/auth.js'

const router = express.Router()

const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000 // in milliseconds

// true on Render (where NODE_ENV=production), false on your own computer
const isProduction = process.env.NODE_ENV === 'production'

// Settings for the login cookie.
//
// Locally the frontend and backend are both on "localhost", which the browser
// treats as one site, so sameSite 'lax' works and blocks other websites.
//
// In production they live on DIFFERENT domains (Vercel and Render). The browser
// only sends a cookie across domains when it is sameSite 'none', and it only
// accepts sameSite 'none' when the cookie is also secure (HTTPS only).
// Because 'none' no longer blocks other websites, server.js checks the Origin
// of every request that changes data.
const baseCookieOptions = {
  httpOnly: true, // JavaScript in the browser cannot read it (protects against XSS)
  sameSite: isProduction ? 'none' : 'lax',
  secure: isProduction, // HTTPS only once deployed
}

const cookieOptions = { ...baseCookieOptions, maxAge: SEVEN_DAYS }

// Creates a signed token that says "this is user X" and stores it in a cookie
function sendLoginCookie(res, user) {
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })
  res.cookie(COOKIE_NAME, token, cookieOptions)
}

// Only these fields are ever sent to the browser. Never the password hash.
function publicUser(user) {
  return { id: user._id, name: user.name, email: user.email }
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// POST /api/auth/signup  { name, email, password }
router.post('/signup', async (req, res) => {
  const body = req.body || {}
  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const password = typeof body.password === 'string' ? body.password : ''

  // 1. Check the input
  if (!name) {
    return res.status(400).json({ message: 'Please enter your name' })
  }
  if (!EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ message: 'Please enter a valid email address' })
  }
  if (password.length < 8 || password.length > 72) {
    return res.status(400).json({ message: 'Password must be 8 to 72 characters long' })
  }

  try {
    // 2. Make sure the email is not already used
    const existing = await User.findOne({ email })
    if (existing) {
      return res.status(409).json({ message: 'An account with this email already exists' })
    }

    // 3. Hash the password. 10 is the "cost": how much work each hash takes.
    const hashedPassword = await bcrypt.hash(password, 10)

    // 4. Save the user with the HASH, not the real password
    const user = await User.create({ name, email, password: hashedPassword })

    // 5. Log them in straight away
    sendLoginCookie(res, user)
    res.status(201).json({ user: publicUser(user) })
  } catch (error) {
    // Two signups with the same email at the same moment: the database's unique rule catches it
    if (error.code === 11000) {
      return res.status(409).json({ message: 'An account with this email already exists' })
    }
    console.error('Signup error:', error.message)
    res.status(500).json({ message: 'Could not create your account. Please try again.' })
  }
})

// POST /api/auth/login  { email, password }
router.post('/login', async (req, res) => {
  const body = req.body || {}
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const password = typeof body.password === 'string' ? body.password : ''

  if (!email || !password) {
    return res.status(400).json({ message: 'Please enter your email and password' })
  }

  try {
    // "+password" asks for the hash, which is hidden by default (see models/User.js)
    const user = await User.findOne({ email }).select('+password')

    // compare() hashes the typed password the same way and checks it matches the stored hash
    const passwordMatches = user ? await bcrypt.compare(password, user.password) : false

    // Same message for "no such email" and "wrong password",
    // so nobody can use this form to find out which emails have accounts.
    if (!passwordMatches) {
      return res.status(401).json({ message: 'Incorrect email or password' })
    }

    sendLoginCookie(res, user)
    res.json({ user: publicUser(user) })
  } catch (error) {
    console.error('Login error:', error.message)
    res.status(500).json({ message: 'Could not log you in. Please try again.' })
  }
})

// POST /api/auth/logout
router.post('/logout', (req, res) => {
  // Tell the browser to delete the cookie. Without it, the user is logged out.
  // The options must match the ones used to set it, or the browser keeps the cookie.
  res.clearCookie(COOKIE_NAME, baseCookieOptions)
  res.json({ message: 'Logged out' })
})

// GET /api/auth/me -> who is logged in right now? (user is null if nobody)
router.get('/me', async (req, res) => {
  try {
    const user = await getUserFromRequest(req)
    res.json({ user: user ? publicUser(user) : null })
  } catch (error) {
    console.error('Auth check error:', error.message)
    res.status(500).json({ message: 'Could not check your login' })
  }
})

export default router
