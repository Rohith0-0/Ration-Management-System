import React from 'react'

const card = { background: '#1e2433', border: '1px solid #2a2f3e', borderRadius: '12px', padding: '1.25rem' }
const inputStyle = { width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #2a2f3e', fontSize: '13px', background: '#0f1117', color: '#e2e8f0' }

export default function Settings() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
      <div style={card}>
        <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '1rem', color: '#e2e8f0' }}>Shop details</div>
        {[
          { label: 'Shop name', value: 'Ward 14 Ration Shop' },
          { label: 'Shopkeeper name', value: 'Suresh Kumar' },
          { label: 'Shop code', value: 'KL-TVM-W14-042' },
          { label: 'Address', value: '14/B Main Road, Ward 14' },
        ].map(f => (
          <div key={f.label} style={{ marginBottom: '12px' }}>
            <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>{f.label}</label>
            <input defaultValue={f.value} style={inputStyle} />
          </div>
        ))}
        <button style={{ background: '#1D9E75', color: '#fff', border: 'none', borderRadius: '8px', padding: '8px 16px', fontSize: '13px', cursor: 'pointer' }}>
          Save changes
        </button>
      </div>
      <div style={card}>
        <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '1rem', color: '#e2e8f0' }}>Monthly entitlements (kg / L)</div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
          <thead>
            <tr>
              {['Category', 'Rice', 'Wheat', 'Sugar', 'Oil'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '0 10px 8px', borderBottom: '1px solid #2a2f3e', fontSize: '11px', color: '#475569', textTransform: 'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { cat: 'APL', rice: 5, wheat: 3, sugar: 1, oil: 1 },
              { cat: 'BPL', rice: 10, wheat: 5, sugar: 1, oil: 2 },
              { cat: 'AAY', rice: 25, wheat: 10, sugar: 2, oil: 3 },
            ].map(r => (
              <tr key={r.cat} style={{ borderBottom: '1px solid #2a2f3e' }}>
                <td style={{ padding: '10px', color: '#e2e8f0', fontWeight: 600 }}>{r.cat}</td>
                <td style={{ padding: '10px', color: '#94a3b8' }}>{r.rice}</td>
                <td style={{ padding: '10px', color: '#94a3b8' }}>{r.wheat}</td>
                <td style={{ padding: '10px', color: '#94a3b8' }}>{r.sugar}</td>
                <td style={{ padding: '10px', color: '#94a3b8' }}>{r.oil}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}