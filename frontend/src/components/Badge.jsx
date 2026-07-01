import React from 'react'

const styles = {
  green: { background: 'rgba(29,158,117,0.15)', color: '#34d399' },
  amber: { background: 'rgba(251,191,36,0.15)', color: '#fbbf24' },
  red:   { background: 'rgba(239,68,68,0.15)', color: '#f87171' },
  blue:  { background: 'rgba(59,130,246,0.15)', color: '#60a5fa' },
}

export default function Badge({ label, type = 'green' }) {
  return (
    <span style={{
      ...styles[type], padding: '2px 10px',
      borderRadius: '20px', fontSize: '12px', fontWeight: 500
    }}>
      {label}
    </span>
  )
}