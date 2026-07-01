import React from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: '▦' },
  { to: '/customers', label: 'Customers', icon: '◎' },
  { to: '/stock', label: 'Stock', icon: '▣' },
  { to: '/distribution', label: 'Distribution', icon: '◈' },
  { to: '/payment', label: 'Payment', icon: '₹' },
  { to: '/reports', label: 'Reports', icon: '≡' },
  { to: '/settings', label: 'Settings', icon: '⚙' },
]

export default function Sidebar() {
  return (
    <div style={{
      width: '220px', minHeight: '100vh',
      background: '#161b27',
      borderRight: '1px solid #2a2f3e',
      padding: '1.5rem 0',
      display: 'flex', flexDirection: 'column'
    }}>
      <div style={{
        padding: '0 1.25rem 1.25rem',
        borderBottom: '1px solid #2a2f3e',
        marginBottom: '1rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '30px', height: '30px', borderRadius: '8px',
            background: '#1D9E75', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontWeight: 700, fontSize: '14px', color: '#fff'
          }}>R</div>
          <span style={{ fontWeight: 600, fontSize: '15px', color: '#e2e8f0' }}>RMS Portal</span>
        </div>
      </div>
      {links.map(link => (
        <NavLink
          key={link.to}
          to={link.to}
          style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: '10px',
            padding: '10px 1.25rem', fontSize: '13.5px',
            color: isActive ? '#1D9E75' : '#94a3b8',
            background: isActive ? 'rgba(29,158,117,0.1)' : 'transparent',
            fontWeight: isActive ? 600 : 400,
            borderLeft: isActive ? '3px solid #1D9E75' : '3px solid transparent',
            transition: 'all 0.15s'
          })}
        >
          <span style={{ fontSize: '14px' }}>{link.icon}</span>
          {link.label}
        </NavLink>
      ))}
    </div>
  )
}