import pool from './db.js'

const createTables = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(50) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      role ENUM('admin', 'shopkeeper') DEFAULT 'shopkeeper',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS customers (
      id INT AUTO_INCREMENT PRIMARY KEY,
      card_number VARCHAR(20) UNIQUE NOT NULL,
      name VARCHAR(100) NOT NULL,
      category ENUM('APL', 'BPL', 'AAY') NOT NULL,
      family_size INT NOT NULL,
      phone VARCHAR(15),
      address TEXT,
      status ENUM('Active', 'Inactive') DEFAULT 'Active',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS stock (
      id INT AUTO_INCREMENT PRIMARY KEY,
      item VARCHAR(50) NOT NULL,
      unit VARCHAR(10) NOT NULL,
      available DECIMAL(10,2) DEFAULT 0,
      threshold DECIMAL(10,2) DEFAULT 0,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS distribution (
      id INT AUTO_INCREMENT PRIMARY KEY,
      card_number VARCHAR(20) NOT NULL,
      customer_name VARCHAR(100),
      category ENUM('APL', 'BPL', 'AAY'),
      rice DECIMAL(10,2) DEFAULT 0,
      wheat DECIMAL(10,2) DEFAULT 0,
      sugar DECIMAL(10,2) DEFAULT 0,
      oil DECIMAL(10,2) DEFAULT 0,
      month VARCHAR(20),
      status ENUM('Completed', 'Partial', 'Pending') DEFAULT 'Pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS payments (
      id INT AUTO_INCREMENT PRIMARY KEY,
      card_number VARCHAR(20) NOT NULL,
      customer_name VARCHAR(100),
      amount DECIMAL(10,2) NOT NULL,
      method ENUM('Cash', 'UPI', 'Card') DEFAULT 'Cash',
      status ENUM('Paid', 'Pending') DEFAULT 'Paid',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `)

  console.log('Tables created ✅')
}

export default createTables