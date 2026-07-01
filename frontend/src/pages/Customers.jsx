import React, { useState, useEffect } from 'react'
import Badge from '../components/Badge.jsx'
import { getCustomers, createCustomer } from '../Api/customers.js'

export default function Customers() {
  const [data, setData] = useState([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ card_number: '', name: '', category: 'APL', family_size: '', phone: '', address: '' })
  const [message, setMessage] = useState('')

  useEffect(() => {
    loadCustomers()
  }, [])

  const loadCustomers = async () => {
    try {
      const res = await getCustomers()
      setData(res)
    } catch (err) {
      console.error(err)
    }
  }

  const handleAdd = async () => {
    try {
      await createCustomer(form)
      setMessage('Customer added ✅')
      setShowForm(false)
      loadCustomers()
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage('Error adding customer ❌')
    }
  }

  const filtered = data.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.card_number.toLowerCase().includes(search.toLowerCase())
  )

  const inputStyle = { width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #2a2f3e', background: '#0f1117', color: '#e2e8f0', fontSize: '13px', marginBottom: '12px' }

  return (
    <div>
      {message && (
        <div style={{ background: 'rgba(29,158,117,0.1)', border: '1px solid rgba(29,158,117,0.2)', borderRadius: '8px', padding: '10px 14px', marginBottom: '1rem', fontSize: '13px', color: '#34d399' }}>
          {message}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <input
          placeholder="Search by name or card number..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding: '7px 12px', borderRadius: '8px', border: '1px solid #2a2f3e', fontSize: '13px', width: '280px', background: '#1e2433', color: '#e2e8f0' }}
        />
        <button onClick={() => setShowForm(!showForm)} style={{ background: '#1D9E75', color: '#fff', border: 'none', borderRadius: '8px', padding: '8px 16px', fontSize: '13px', cursor: 'pointer' }}>
          {showForm ? 'Cancel' : '+ Add customer'}
        </button>
      </div>

      {showForm && (
        <div style={{ background: '#1e2433', border: '1px solid #2a2f3e', borderRadius: '12px', padding: '1.25rem', marginBottom: '1rem' }}>
          <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '1rem', color: '#e2e8f0' }}>Add new customer</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>Card number</label>
              <input style={inputStyle} placeholder="RC-0001" value={form.card_number} onChange={e => setForm({ ...form, card_number: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>Name</label>
              <input style={inputStyle} placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>Category</label>
              <select style={inputStyle} value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                <option>APL</option>
                <option>BPL</option>
                <option>AAY</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>Family size</label>
              <input style={inputStyle} type="number" placeholder="4" value={form.family_size} onChange={e => setForm({ ...form, family_size: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>Phone</label>
              <input style={inputStyle} placeholder="Phone number" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>Address</label>
              <input style={inputStyle} placeholder="Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
            </div>
          </div>
          <button onClick={handleAdd} style={{ background: '#1D9E75', color: '#fff', border: 'none', borderRadius: '8px', padding: '8px 20px', fontSize: '13px', cursor: 'pointer' }}>
            Save customer
          </button>
        </div>
      )}

      <div style={{ background: '#1e2433', border: '1px solid #2a2f3e', borderRadius: '12px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
          <thead>
            <tr>
              {['Card no.', 'Name', 'Category', 'Family size', 'Phone', 'Status'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '12px 14px', borderBottom: '1px solid #2a2f3e', fontSize: '11px', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: '#475569' }}>No customers found</td></tr>
            ) : filtered.map(c => (
              <tr key={c.id} style={{ borderBottom: '1px solid #2a2f3e' }}>
                <td style={{ padding: '10px 14px', fontWeight: 500, color: '#34d399', fontSize: '12px' }}>{c.card_number}</td>
                <td style={{ padding: '10px 14px', color: '#60a5fa' }}>{c.name}</td>
                <td style={{ padding: '10px 14px' }}>
                  <Badge label={c.category} type={c.category === 'APL' ? 'blue' : c.category === 'BPL' ? 'amber' : 'red'} />
                </td>
                <td style={{ padding: '10px 14px', color: '#e2e8f0' }}>{c.family_size}</td>
                <td style={{ padding: '10px 14px', color: '#94a3b8' }}>{c.phone}</td>
                <td style={{ padding: '10px 14px' }}>
                  <Badge label={c.status} type={c.status === 'Active' ? 'green' : 'amber'} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}