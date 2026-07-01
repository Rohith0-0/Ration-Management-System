import React from 'react'
import { useLocation } from 'react-router-dom'

const titles = {
  '/dashboard': 'Dashboard',
  '/customers': 'Customers',
  '/stock': 'Stock Management',
  '/distribution': 'Distribution',
  '/reports': 'Reports',
  '/settings': 'Settings',
}

export default function Topbar() {
  const { pathname } = useLocation()
  return (
    <div style={{
      background: '#161b27',
      borderBottom: '1px solid #2a2f3e',
      padding: '1rem 1.5rem',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center'
    }}>
      <span style={{ fontWeight: 600, fontSize: '15px', color: '#e2e8f0' }}>
        {titles[pathname] || 'RMS'}
      </span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ fontSize: '12px', color: '#64748b' }}>April 2026</span>
        <div style={{
          width: '32px', height: '32px', borderRadius: '50%',
          background: '#1D9E75', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '13px', fontWeight: 600
        }}>SK</div>
      </div>
    </div>
  )
}