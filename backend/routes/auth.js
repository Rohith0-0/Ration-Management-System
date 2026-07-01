import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import pool from '../config/db.js'

const router = express.Router()

router.post('/login', async (req, res) => {
  const { username, password } = req.body
  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE username = ?', [username])
    if (rows.length === 0) return res.status(401).json({ message: 'Invalid credentials' })
    const valid = await bcrypt.compare(password, rows[0].password)
    if (!valid) return res.status(401).json({ message: 'Invalid credentials' })
    const token = jwt.sign({ id: rows[0].id, username }, process.env.JWT_SECRET, { expiresIn: '1d' })
    res.json({ token, username })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/register', async (req, res) => {
  const { username, password, role } = req.body
  try {
    const hashed = await bcrypt.hash(password, 10)
    await pool.query('INSERT INTO users (username, password, role) VALUES (?, ?, ?)', [username, hashed, role || 'shopkeeper'])
    res.json({ message: 'User created ✅' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router