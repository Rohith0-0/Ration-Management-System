import React, { useState, useEffect } from 'react'
import Badge from '../components/Badge.jsx'
import axios from 'axios'

const BASE_URL = 'http://localhost:8000/api'

export default function Dashboard() {
  const [customers, setCustomers] = useState([])
  const [stock, setStock] = useState([])
  const [distributions, setDistributions] = useState([])
  const [payments, setPayments] = useState([])

  useEffect(() => {
    axios.get(`${BASE_URL}/customers`).then(r => setCustomers(r.data)).catch(console.error)
    axios.get(`${BASE_URL}/stock`).then(r => setStock(r.data)).catch(console.error)
    axios.get(`${BASE_URL}/distribution`).then(r => setDistributions(r.data)).catch(console.error)
    axios.get(`${BASE_URL}/payments`).then(r => setPayments(r.data)).catch(console.error)
  }, [])

  const lowStock = stock.filter(s => s.available < s.threshold)
  const completed = distributions.filter(d => d.status === 'Completed').length
  const pending = distributions.filter(d => d.status === 'Pending').length

  const metrics = [
    { label: 'Total customers', value: customers.length, sub: 'All cards', color: '#1D9E75' },
    { label: 'Distributed this month', value: completed, sub: 'Completed', color: '#60a5fa' },
    { label: 'Low stock alerts', value: lowStock.length, sub: 'Items low', color: '#fbbf24' },
    { label: 'Pending distributions', value: pending, sub: 'Due this month', color: '#f87171' },
  ]

  return (
    <div>
      {lowStock.length > 0 && (
        <div style={{ background: 'rgba(251,191,36,0.1)', border: '1px solid rgba(251,191,36,0.2)', borderRadius: '8px', padding: '10px 14px', marginBottom: '1.5rem', fontSize: '13px', color: '#fbbf24' }}>
          ⚠ Stock alert: {lowStock.map(s => s.item).join(', ')} {lowStock.length === 1 ? 'is' : 'are'} below threshold. Reorder soon.
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px', marginBottom: '1.5rem' }}>
        {metrics.map(m => (
          <div key={m.label} style={{ background: '#1e2433', border: '1px solid #2a2f3e', borderRadius: '12px', padding: '1rem' }}>
            <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '6px' }}>{m.label}</div>
            <div style={{ fontSize: '26px', fontWeight: 700, color: m.color }}>{m.value}</div>
            <div style={{ fontSize: '11px', color: '#475569', marginTop: '4px' }}>{m.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        <div style={{ background: '#1e2433', border: '1px solid #2a2f3e', borderRadius: '12px', padding: '1.25rem' }}>
          <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '1rem', color: '#e2e8f0' }}>Stock levels</div>
          {stock.length === 0 ? (
            <p style={{ color: '#475569', fontSize: '13px' }}>No stock items found</p>
          ) : stock.map(s => {
            const pct = Math.min(100, Math.round(s.available / (s.threshold * 6) * 100))
            const color = s.available < s.threshold ? '#f87171' : s.available < s.threshold * 2 ? '#fbbf24' : '#34d399'
            return (
              <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <span style={{ fontSize: '12px', color: '#e2e8f0', flex: 1 }}>{s.item}</span>
                <div style={{ flex: 2, background: '#2a2f3e', borderRadius: '3px', height: '6px' }}>
                  <div style={{ width: `${pct}%`, height: '6px', borderRadius: '3px', background: color }} />
                </div>
                <span style={{ fontSize: '12px', color: '#64748b', minWidth: '50px', textAlign: 'right' }}>{s.available}{s.unit}</span>
              </div>
            )
          })}
        </div>

        <div style={{ background: '#1e2433', border: '1px solid #2a2f3e', borderRadius: '12px', padding: '1.25rem' }}>
          <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '1rem', color: '#e2e8f0' }}>Recent payments</div>
          {payments.length === 0 ? (
            <p style={{ color: '#475569', fontSize: '13px' }}>No payments recorded</p>
          ) : payments.slice(0, 5).map(p => (
            <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <div>
                <div style={{ fontSize: '13px', color: '#e2e8f0' }}>{p.customer_name}</div>
                <div style={{ fontSize: '11px', color: '#475569' }}>{p.method} · {new Date(p.created_at).toLocaleDateString()}</div>
              </div>
              <span style={{ fontSize: '14px', fontWeight: 600, color: '#34d399' }}>₹{p.amount}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: '#1e2433', border: '1px solid #2a2f3e', borderRadius: '12px', padding: '1.25rem' }}>
        <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '1rem', color: '#e2e8f0' }}>Recent distributions</div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
          <thead>
            <tr>
              {['Card no.', 'Name', 'Category', 'Rice', 'Wheat', 'Date', 'Status'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '0 10px 10px', borderBottom: '1px solid #2a2f3e', fontSize: '11px', color: '#475569', textTransform: 'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {distributions.length === 0 ? (
              <tr><td colSpan="7" style={{ padding: '2rem', textAlign: 'center', color: '#475569' }}>No distributions recorded</td></tr>
            ) : distributions.slice(0, 5).map(d => (
              <tr key={d.id} style={{ borderBottom: '1px solid #2a2f3e' }}>
                <td style={{ padding: '10px', color: '#94a3b8', fontSize: '12px' }}>{d.card_number}</td>
                <td style={{ padding: '10px', color: '#e2e8f0' }}>{d.customer_name}</td>
                <td style={{ padding: '10px' }}>
                  <Badge label={d.category} type={d.category === 'APL' ? 'blue' : d.category === 'BPL' ? 'amber' : 'red'} />
                </td>
                <td style={{ padding: '10px', color: '#94a3b8' }}>{d.rice}</td>
                <td style={{ padding: '10px', color: '#94a3b8' }}>{d.wheat}</td>
                <td style={{ padding: '10px', color: '#475569', fontSize: '12px' }}>{new Date(d.created_at).toLocaleDateString()}</td>
                <td style={{ padding: '10px' }}>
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