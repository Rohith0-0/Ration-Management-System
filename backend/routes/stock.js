import express from 'express'
import pool from '../config/db.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM stock')
    res.json(rows)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/', async (req, res) => {
  const { item, unit, available, threshold } = req.body
  try {
    await pool.query(
      'INSERT INTO stock (item, unit, available, threshold) VALUES (?, ?, ?, ?)',
      [item, unit, available, threshold]
    )
    res.json({ message: 'Stock added ✅' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.put('/:id', async (req, res) => {
  const { available, threshold } = req.body
  try {
    await pool.query(
      'UPDATE stock SET available=?, threshold=? WHERE id=?',
      [available, threshold, req.params.id]
    )
    res.json({ message: 'Stock updated ✅' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router