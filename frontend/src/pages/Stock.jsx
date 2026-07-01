import React, { useState, useEffect } from 'react'
import Badge from '../components/Badge.jsx'
import { getStock, createStock, updateStock } from '../Api/stock.js'

export default function Stock() {
  const [data, setData] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ item: '', unit: 'kg', available: '', threshold: '' })
  const [message, setMessage] = useState('')

  useEffect(() => { loadStock() }, [])

  const loadStock = async () => {
    try {
      const res = await getStock()
      setData(res)
    } catch (err) {
      console.error(err)
    }
  }

  const handleAdd = async () => {
    try {
      await createStock(form)
      setMessage('Stock added ✅')
      setShowForm(false)
      loadStock()
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage('Error adding stock ❌')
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
        <span style={{ fontSize: '13px', color: '#64748b' }}>Manage current inventory levels</span>
        <button onClick={() => setShowForm(!showForm)} style={{ background: '#1D9E75', color: '#fff', border: 'none', borderRadius: '8px', padding: '8px 16px', fontSize: '13px', cursor: 'pointer' }}>
          {showForm ? 'Cancel' : '+ Add stock'}
        </button>
      </div>

      {showForm && (
        <div style={{ background: '#1e2433', border: '1px solid #2a2f3e', borderRadius: '12px', padding: '1.25rem', marginBottom: '1rem' }}>
          <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '1rem', color: '#e2e8f0' }}>Add stock item</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>Item name</label>
              <input style={inputStyle} placeholder="Rice" value={form.item} onChange={e => setForm({ ...form, item: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>Unit</label>
              <select style={inputStyle} value={form.unit} onChange={e => setForm({ ...form, unit: e.target.value })}>
                <option>kg</option>
                <option>L</option>
                <option>g</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>Available quantity</label>
              <input style={inputStyle} type="number" placeholder="100" value={form.available} onChange={e => setForm({ ...form, available: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>Threshold</label>
              <input style={inputStyle} type="number" placeholder="20" value={form.threshold} onChange={e => setForm({ ...form, threshold: e.target.value })} />
            </div>
          </div>
          <button onClick={handleAdd} style={{ background: '#1D9E75', color: '#fff', border: 'none', borderRadius: '8px', padding: '8px 20px', fontSize: '13px', cursor: 'pointer' }}>
            Save stock
          </button>
        </div>
      )}

      <div style={{ background: '#1e2433', border: '1px solid #2a2f3e', borderRadius: '12px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
          <thead>
            <tr>
              {['Item', 'Unit', 'Available', 'Threshold', 'Level', 'Status', 'Last updated'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '12px 14px', borderBottom: '1px solid #2a2f3e', fontSize: '11px', color: '#475569', textTransform: 'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr><td colSpan="7" style={{ padding: '2rem', textAlign: 'center', color: '#475569' }}>No stock items found</td></tr>
            ) : data.map(s => {
              const pct = Math.min(100, Math.round(s.available / (s.threshold * 6) * 100))
              const isLow = s.available < s.threshold
              const isMid = !isLow && s.available < s.threshold * 2
              const color = isLow ? '#f87171' : isMid ? '#fbbf24' : '#34d399'
              const badgeType = isLow ? 'red' : isMid ? 'amber' : 'green'
              const badgeLabel = isLow ? 'Low stock' : isMid ? 'Moderate' : 'Sufficient'
              return (
                <tr key={s.id} style={{ borderBottom: '1px solid #2a2f3e' }}>
                  <td style={{ padding: '10px 14px', fontWeight: 500, color: '#e2e8f0' }}>{s.item}</td>
                  <td style={{ padding: '10px 14px', color: '#94a3b8' }}>{s.unit}</td>
                  <td style={{ padding: '10px 14px', color: '#e2e8f0' }}>{s.available}</td>
                  <td style={{ padding: '10px 14px', color: '#64748b' }}>{s.threshold}</td>
                  <td style={{ padding: '10px 14px' }}>
                    <div style={{ background: '#2a2f3e', borderRadius: '3px', height: '6px', width: '100px' }}>
                      <div style={{ width: `${pct}%`, height: '6px', borderRadius: '3px', background: color }} />
                    </div>
                  </td>
                  <td style={{ padding: '10px 14px' }}><Badge label={badgeLabel} type={badgeType} /></td>
                  <td style={{ padding: '10px 14px', color: '#475569', fontSize: '12px' }}>
                    {new Date(s.updated_at).toLocaleDateString()}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}