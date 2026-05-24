'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

interface Invoice {
  id: string
  created_at: string
  vendor: string
  invoice_number: string
  date: string
  due_date: string
  total_amount: string
  vat_amount: string
  reg_number: string
  status: string
  file_name: string
  category_id: string | null
}

const statusLabel: Record<string, string> = {
  new: 'Uus',
  processing: 'Töötlemisel',
  approved: 'Kinnitatud',
  rejected: 'Tagasi lükatud',
}

const statusColor: Record<string, string> = {
  new: '#5A82DE',
  processing: '#F59E0B',
  approved: '#1EA672',
  rejected: '#EF4444',
}

export default function Inbox() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchInvoices()
  }, [])

  async function fetchInvoices() {
    const { data, error } = await supabase
      .from('invoices')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error && data) setInvoices(data)
    setLoading(false)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#FAF9F8', fontFamily: 'system-ui, sans-serif' }}>
      <nav style={{ background: '#19224A', padding: '0 2rem', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ color: 'white', fontSize: '18px', fontWeight: 500 }}>
          <span style={{ color: '#5A82DE' }}>viz</span>lo
        </span>
        <a href="/" style={{ color: '#5A82DE', fontSize: '13px', textDecoration: 'none' }}>+ Uus arve</a>
      </nav>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: '20px', fontWeight: 500, color: '#19224A' }}>Inbox</h1>
          <span style={{ fontSize: '13px', color: '#706E6D' }}>{invoices.length} arvet</span>
        </div>

        <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #E5E3E1', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #E5E3E1' }}>
{['Staatus', 'Kuupäev', 'Tarnija', 'Arve nr', 'Kategooria', 'Summa', 'Tähtaeg'].map(h => (                
                  <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: 600, color: '#19224A', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} style={{ padding: '3rem', textAlign: 'center', color: '#706E6D', fontSize: '14px' }}>Laen...</td></tr>
              ) : invoices.length === 0 ? (
                <tr><td colSpan={7} style={{ padding: '3rem', textAlign: 'center', color: '#706E6D', fontSize: '14px' }}>Inbox on tühi — laadi esimene arve üles</td></tr>
              ) : invoices.map((inv, i) => (
                <tr key={inv.id} style={{ borderBottom: i < invoices.length - 1 ? '1px solid #F0EEEC' : 'none', transition: 'background 0.1s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#FAF9F8')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'white')}>
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{
                      fontSize: '11px', fontWeight: 600, padding: '3px 10px', borderRadius: '99px',
                      background: statusColor[inv.status] + '18',
                      color: statusColor[inv.status]
                    }}>
                      {statusLabel[inv.status] || inv.status}
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: '13px', color: '#706E6D' }}>{inv.date || '—'}</td>
                  <td style={{ padding: '14px 16px', fontSize: '14px', fontWeight: 500, color: '#19224A' }}>{inv.vendor || '—'}</td>
                  <td style={{ padding: '14px 16px', fontSize: '13px', color: '#706E6D' }}>{inv.invoice_number || '—'}</td>
                  <td style={{ padding: '14px 16px', fontSize: '13px', color: '#706E6D' }}>{inv.category_id || 'Other'}</td>
                  <td style={{ padding: '14px 16px', fontSize: '14px', fontWeight: 500, color: '#19224A' }}>{inv.total_amount || '—'}</td>
                  <td style={{ padding: '14px 16px', fontSize: '13px', color: inv.due_date ? '#19224A' : '#706E6D' }}>{inv.due_date || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
