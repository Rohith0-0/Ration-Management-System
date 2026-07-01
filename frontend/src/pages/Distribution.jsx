import React, { useState, useEffect } from 'react'
import Badge from '../components/Badge.jsx'
import { getDistributions, createDistribution } from '../Api/distribution.js'

export default function Distribution() {
  const [data, setData] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [message, setMessage] = useState('')
  const [form, setForm] = useState({
    card_number: '', customer_name: '', category: 'APL',
    rice: '', wheat: '', sugar: '', oil: '',
    month: 'April 2026', status: 'Completed'
  })

  useEffect(() => { loadDistributions() }, [])

  const loadDistributions = async () => {
    try {
      const res = await getDistributions()
      setData(res)
    } catch (err) {
      console.error(err)
    }
  }

  const handleAdd = async () => {
    try {
      await createDistribution(form)
      setMessage('Distribution recorded ✅')
      setShowForm(false)
      loadDistributions()
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage('Error recording distribution ❌')
    }
  }

  const inputStyle = { width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #2a2f3e', background: '#0f1117', color: '#e2e8f0', fontSize: '13px', marginBottom: '12px' }

  return (
    <div>
      {message && (
        <div style={{ background: 'rgba(29,158,117,0.1)', border: '1px solid rgba(29,158,117,0.2)', borderRadius: '8px', padding: '10px 14px', marginBottom: '1rem', fontSize: '13px', color: '#34d399' }}>
          {message}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <select style={{ padding: '7px 12px', borderRadius: '8px', border: '1px solid #2a2f3e', fontSize: '13px', background: '#1e2433', color: '#e2e8f0' }}>
          <option>April 2026</option>
          <option>March 2026</option>
        </select>
        <button onClick={() => setShowForm(!showForm)} style={{ background: '#1D9E75', color: '#fff', border: 'none', borderRadius: '8px', padding: '8px 16px', fontSize: '13px', cursor: 'pointer' }}>
          {showForm ? 'Cancel' : '+ Record distribution'}
        </button>
      </div>

      {showForm && (
        <div style={{ background: '#1e2433', border: '1px solid #2a2f3e', borderRadius: '12px', padding: '1.25rem', marginBottom: '1rem' }}>
          <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '1rem', color: '#e2e8f0' }}>Record distribution</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>Card number</label>
              <input style={inputStyle} placeholder="RC-0001" value={form.card_number} onChange={e => setForm({ ...form, card_number: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>Customer name</label>
              <input style={inputStyle} placeholder="Full name" value={form.customer_name} onChange={e => setForm({ ...form, customer_name: e.target.value })} />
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
              <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>Status</label>
              <select style={inputStyle} value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                <option>Completed</option>
                <option>Partial</option>
                <option>Pending</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>Rice (kg)</label>
              <input style={inputStyle} type="number" placeholder="0" value={form.rice} onChange={e => setForm({ ...form, rice: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>Wheat (kg)</label>
              <input style={inputStyle} type="number" placeholder="0" value={form.wheat} onChange={e => setForm({ ...form, wheat: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>Sugar (kg)</label>
              <input style={inputStyle} type="number" placeholder="0" value={form.sugar} onChange={e => setForm({ ...form, sugar: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>Oil (L)</label>
              <input style={inputStyle} type="number" placeholder="0" value={form.oil} onChange={e => setForm({ ...form, oil: e.target.value })} />
            </div>
          </div>
          <button onClick={handleAdd} style={{ background: '#1D9E75', color: '#fff', border: 'none', borderRadius: '8px', padding: '8px 20px', fontSize: '13px', cursor: 'pointer' }}>
            Save distribution
          </button>
        </div>
      )}

      <div style={{ background: '#1e2433', border: '1px solid #2a2f3e', borderRadius: '12px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
          <thead>
            <tr>
              {['Card no.', 'Name', 'Category', 'Rice', 'Wheat', 'Sugar', 'Oil', 'Date', 'Status'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '12px 14px', borderBottom: '1px solid #2a2f3e', fontSize: '11px', color: '#475569', textTransform: 'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr><td colSpan="9" style={{ padding: '2rem', textAlign: 'center', color: '#475569' }}>No distributions recorded</td></tr>
            ) : data.map(d => (
              <tr key={d.id} style={{ borderBottom: '1px solid #2a2f3e' }}>
                <td style={{ padding: '10px 14px', fontWeight: 500, fontSize: '12px', color: '#94a3b8' }}>{d.card_number}</td>
                <td style={{ padding: '10px 14px', color: '#e2e8f0' }}>{d.customer_name}</td>
                <td style={{ padding: '10px 14px' }}>
                  <Badge label={d.category} type={d.category === 'APL' ? 'blue' : d.category === 'BPL' ? 'amber' : 'red'} />
                </td>
                <td style={{ padding: '10px 14px', color: '#94a3b8' }}>{d.rice}</td>
                <td style={{ padding: '10px 14px', color: '#94a3b8' }}>{d.wheat}</td>
                <td style={{ padding: '10px 14px', color: '#94a3b8' }}>{d.sugar}</td>
                <td style={{ padding: '10px 14px', color: '#94a3b8' }}>{d.oil}</td>
                <td style={{ padding: '10px 14px', color: '#475569', fontSize: '12px' }}>
                  {new Date(d.created_at).toLocaleDateString()}
                </td>
                <td style={{ padding: '10px 14px' }}>
                  <Badge label={d.status} type={d.status === 'Completed' ? 'green' : d.status === 'Partial' ? 'amber' : 'blue'} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}