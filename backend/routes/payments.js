import express from 'express'
import pool from '../config/db.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM payments ORDER BY created_at DESC')
    res.json(rows)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/', async (req, res) => {
  const { card_number, customer_name, amount, method } = req.body
  try {
    await pool.query(
      'INSERT INTO payments (card_number, customer_name, amount, method) VALUES (?, ?, ?, ?)',
      [card_number, customer_name, amount, method]
    )
    res.json({ message: 'Payment recorded ✅' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router