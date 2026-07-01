import React, { useState, useEffect } from 'react'
import Badge from '../components/Badge.jsx'
import { getPayments, createPayment } from '../Api/payments.js'
import { getCustomers } from '../Api/customers.js'

export default function Payment() {
  const [payments, setPayments] = useState([])
  const [customers, setCustomers] = useState([])
  const [selected, setSelected] = useState('')
  const [method, setMethod] = useState('Cash')
  const [amount, setAmount] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    loadPayments()
    loadCustomers()
  }, [])

  const loadPayments = async () => {
    try {
      const res = await getPayments()
      setPayments(res)
    } catch (err) {
      console.error(err)
    }
  }

  const loadCustomers = async () => {
    try {
      const res = await getCustomers()
      setCustomers(res)
    } catch (err) {
      console.error(err)
    }
  }

  const handlePayment = async () => {
    if (!selected || !amount) return
    const customer = customers.find(c => c.card_number === selected)
    try {
      await createPayment({
        card_number: selected,
        customer_name: customer?.name,
        amount,
        method
      })
      setMessage('Payment recorded ✅')
      setSelected('')
      setAmount('')
      loadPayments()
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage('Error recording payment ❌')
    }
  }

  const card = { background: '#1e2433', border: '1px solid #2a2f3e', borderRadius: '12px', padding: '1.25rem' }
  const inputStyle = { width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #2a2f3e', background: '#0f1117', color: '#e2e8f0', fontSize: '13px' }

  const totalCollected = payments.reduce((sum, p) => sum + parseFloat(p.amount || 0), 0)

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>

        <div style={card}>
          <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '1rem', color: '#e2e8f0' }}>Record payment</div>

          {message && (
            <div style={{ background: message.includes('✅') ? 'rgba(29,158,117,0.1)' : 'rgba(239,68,68,0.1)', border: `1px solid ${message.includes('✅') ? 'rgba(29,158,117,0.2)' : 'rgba(239,68,68,0.2)'}`, borderRadius: '8px', padding: '10px 14px', marginBottom: '1rem', fontSize: '13px', color: message.includes('✅') ? '#34d399' : '#f87171' }}>
              {message}
            </div>
          )}

          <div style={{ marginBottom: '12px' }}>
            <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>Select customer</label>
            <select style={inputStyle} value={selected} onChange={e => setSelected(e.target.value)}>
              <option value="">-- Select customer --</option>
              {customers.map(c => (
                <option key={c.card_number} value={c.card_number}>
                  {c.card_number} — {c.name}
                </option>
              ))}
            </select>
          </div>

          {selected && (() => {
            const c = customers.find(x => x.card_number === selected)
            return c ? (
              <div style={{ background: '#0f1117', borderRadius: '8px', padding: '12px', marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ fontSize: '12px', color: '#64748b' }}>Customer</span>
                  <span style={{ fontSize: '13px', color: '#e2e8f0' }}>{c.name}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '12px', color: '#64748b' }}>Category</span>
                  <Badge label={c.category} type={c.category === 'APL' ? 'blue' : c.category === 'BPL' ? 'amber' : 'red'} />
                </div>
              </div>
            ) : null
          })()}

          <div style={{ marginBottom: '12px' }}>
            <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>Payment method</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['Cash', 'UPI', 'Card'].map(m => (
                <button key={m} onClick={() => setMethod(m)} style={{
                  flex: 1, padding: '8px', borderRadius: '8px', fontSize: '13px', cursor: 'pointer',
                  border: method === m ? '1px solid #1D9E75' : '1px solid #2a2f3e',
                  background: method === m ? 'rgba(29,158,117,0.15)' : '#0f1117',
                  color: method === m ? '#34d399' : '#64748b',
                  fontWeight: method === m ? 600 : 400
                }}>
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>Amount (₹)</label>
            <input type="number" placeholder="Enter amount" value={amount} onChange={e => setAmount(e.target.value)} style={inputStyle} />
          </div>

          <button onClick={handlePayment} style={{ width: '100%', padding: '10px', borderRadius: '8px', background: '#1D9E75', color: '#fff', border: 'none', fontSize: '14px', fontWeight: 600, cursor: 'pointer' }}>
            Record payment
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { label: 'Total collected', value: `₹${totalCollected.toLocaleString()}`, color: '#34d399' },
            { label: 'Total transactions', value: payments.length, color: '#60a5fa' },
            { label: 'UPI payments', value: payments.filter(p => p.method === 'UPI').length, color: '#fbbf24' },
          ].map(s => (
            <div key={s.label} style={{ background: '#1e2433', border: '1px solid #2a2f3e', borderRadius: '12px', padding: '1rem' }}>
              <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '6px' }}>{s.label}</div>
              <div style={{ fontSize: '26px', fontWeight: 700, color: s.color }}>{s.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={card}>
        <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '1rem', color: '#e2e8f0' }}>Payment history</div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
          <thead>
            <tr>
              {['ID', 'Card no.', 'Name', 'Amount', 'Method', 'Date', 'Status'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '0 10px 10px', borderBottom: '1px solid #2a2f3e', fontSize: '11px', color: '#475569', textTransform: 'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {payments.length === 0 ? (
              <tr><td colSpan="7" style={{ padding: '2rem', textAlign: 'center', color: '#475569' }}>No payments recorded</td></tr>
            ) : payments.map(p => (
              <tr key={p.id} style={{ borderBottom: '1px solid #2a2f3e' }}>
                <td style={{ padding: '10px', color: '#64748b', fontSize: '12px' }}>PAY-{String(p.id).padStart(3, '0')}</td>
                <td style={{ padding: '10px', color: '#94a3b8', fontSize: '12px' }}>{p.card_number}</td>
                <td style={{ padding: '10px', color: '#e2e8f0' }}>{p.customer_name}</td>
                <td style={{ padding: '10px', color: '#34d399', fontWeight: 600 }}>₹{p.amount}</td>
                <td style={{ padding: '10px', color: '#94a3b8' }}>{p.method}</td>
                <td style={{ padding: '10px', color: '#475569' }}>{new Date(p.created_at).toLocaleDateString()}</td>
                <td style={{ padding: '10px' }}><Badge label={p.status} type="green" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}