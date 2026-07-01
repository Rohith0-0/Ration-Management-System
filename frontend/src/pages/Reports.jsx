import React, { useState, useEffect } from 'react'
import axios from 'axios'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import * as XLSX from 'xlsx'

const BASE_URL = 'http://localhost:8000/api'

export default function Reports() {
  const [reportType, setReportType] = useState('distribution')
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [generated, setGenerated] = useState(false)

  const fetchData = async () => {
    setLoading(true)
    setGenerated(false)
    try {
      let res
      if (reportType === 'distribution') res = await axios.get(`${BASE_URL}/distribution`)
      else if (reportType === 'customers') res = await axios.get(`${BASE_URL}/customers`)
      else if (reportType === 'stock') res = await axios.get(`${BASE_URL}/stock`)
      else if (reportType === 'payments') res = await axios.get(`${BASE_URL}/payments`)
      setData(res.data)
      setGenerated(true)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const getColumns = () => {
    if (reportType === 'distribution') return ['card_number', 'customer_name', 'category', 'rice', 'wheat', 'sugar', 'oil', 'status']
    if (reportType === 'customers') return ['card_number', 'name', 'category', 'family_size', 'phone', 'status']
    if (reportType === 'stock') return ['item', 'unit', 'available', 'threshold']
    if (reportType === 'payments') return ['card_number', 'customer_name', 'amount', 'method', 'status']
    return []
  }

  const exportPDF = () => {
    const doc = new jsPDF()
    doc.setFontSize(16)
    doc.text(`RMS Report — ${reportType.toUpperCase()}`, 14, 15)
    doc.setFontSize(10)
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, 22)
    const cols = getColumns()
    autoTable(doc, {
      startY: 28,
      head: [cols.map(c => c.replace(/_/g, ' ').toUpperCase())],
      body: data.map(row => cols.map(c => row[c] ?? '-')),
      theme: 'grid',
      headStyles: { fillColor: [29, 158, 117] },
      styles: { fontSize: 9 }
    })
    doc.save(`rms_${reportType}_report.pdf`)
  }

  const exportExcel = () => {
    const cols = getColumns()
    const rows = data.map(row => {
      const obj = {}
      cols.forEach(c => { obj[c.replace(/_/g, ' ').toUpperCase()] = row[c] ?? '-' })
      return obj
    })
    const ws = XLSX.utils.json_to_sheet(rows)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, reportType)
    XLSX.writeFile(wb, `rms_${reportType}_report.xlsx`)
  }

  const cols = getColumns()
  const card = { background: '#1e2433', border: '1px solid #2a2f3e', borderRadius: '12px', padding: '1.25rem' }
  const inputStyle = { padding: '8px 12px', borderRadius: '8px', border: '1px solid #2a2f3e', background: '#0f1117', color: '#e2e8f0', fontSize: '13px' }

  return (
    <div>
      <div style={{ ...card, marginBottom: '1rem' }}>
        <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '1rem', color: '#e2e8f0' }}>Generate report</div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div>
            <label style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '5px' }}>Report type</label>
            <select style={inputStyle} value={reportType} onChange={e => { setReportType(e.target.value); setGenerated(false) }}>
              <option value="distribution">Distribution summary</option>
              <option value="customers">Customer register</option>
              <option value="stock">Stock report</option>
              <option value="payments">Payment report</option>
            </select>
          </div>
          <button
            onClick={fetchData}
            disabled={loading}
            style={{ marginTop: '18px', padding: '8px 20px', borderRadius: '8px', background: '#1D9E75', color: '#fff', border: 'none', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}
          >
            {loading ? 'Loading...' : 'Generate'}
          </button>

          {generated && (
            <>
              <button
                onClick={exportPDF}
                style={{ marginTop: '18px', padding: '8px 20px', borderRadius: '8px', background: '#f87171', color: '#fff', border: 'none', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}
              >
                Export PDF
              </button>
              <button
                onClick={exportExcel}
                style={{ marginTop: '18px', padding: '8px 20px', borderRadius: '8px', background: '#34d399', color: '#0f1117', border: 'none', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}
              >
                Export Excel
              </button>
            </>
          )}
        </div>
      </div>

      {generated && (
        <div style={card}>
          <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '1rem', color: '#e2e8f0' }}>
            {reportType.charAt(0).toUpperCase() + reportType.slice(1)} report — {data.length} records
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead>
                <tr>
                  {cols.map(c => (
                    <th key={c} style={{ textAlign: 'left', padding: '10px 14px', borderBottom: '1px solid #2a2f3e', fontSize: '11px', color: '#475569', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                      {c.replace(/_/g, ' ')}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.length === 0 ? (
                  <tr><td colSpan={cols.length} style={{ padding: '2rem', textAlign: 'center', color: '#475569' }}>No data found</td></tr>
                ) : data.map((row, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #2a2f3e' }}>
                    {cols.map(c => (
                      <td key={c} style={{ padding: '10px 14px', color: '#94a3b8' }}>{row[c] ?? '-'}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}