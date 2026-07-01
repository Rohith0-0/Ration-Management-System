import express from 'express'
import pool from '../config/db.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM distribution ORDER BY created_at DESC')
    res.json(rows)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/', async (req, res) => {
  const { card_number, customer_name, category, rice, wheat, sugar, oil, month, status } = req.body
  try {
    await pool.query(
      'INSERT INTO distribution (card_number, customer_name, category, rice, wheat, sugar, oil, month, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [card_number, customer_name, category, rice, wheat, sugar, oil, month, status]
    )
    res.json({ message: 'Distribution recorded ✅' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.put('/:id', async (req, res) => {
  const { status } = req.body
  try {
    await pool.query('UPDATE distribution SET status=? WHERE id=?', [status, req.params.id])
    res.json({ message: 'Distribution updated ✅' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router