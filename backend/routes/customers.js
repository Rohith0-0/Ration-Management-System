import express from 'express'
import pool from '../config/db.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM customers')
    res.json(rows)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/', async (req, res) => {
  const { card_number, name, category, family_size, phone, address } = req.body
  try {
    await pool.query(
      'INSERT INTO customers (card_number, name, category, family_size, phone, address) VALUES (?, ?, ?, ?, ?, ?)',
      [card_number, name, category, family_size, phone, address]
    )
    res.json({ message: 'Customer added ✅' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.put('/:id', async (req, res) => {
  const { name, category, family_size, phone, address, status } = req.body
  try {
    await pool.query(
      'UPDATE customers SET name=?, category=?, family_size=?, phone=?, address=?, status=? WHERE id=?',
      [name, category, family_size, phone, address, status, req.params.id]
    )
    res.json({ message: 'Customer updated ✅' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM customers WHERE id=?', [req.params.id])
    res.json({ message: 'Customer deleted ✅' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router