'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

interface InvoiceData {
  vendor: string
  invoiceNumber: string
  date: string
  dueDate: string
  totalAmount: string
  vatAmount: string
  regNumber: string
  description: string
}

export default function Home() {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [invoice, setInvoice] = useState<InvoiceData | null>(null)
  const [saved, setSaved] = useState(false)

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    setFile(f)
    setLoading(true)
    setSaved(false)
    setInvoice(null)

    const formData = new FormData()
    formData.append('file', f)

    try {
      const res = await fetch('/api/process-invoice', {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()
      setInvoice(data)
    } catch (err) {
      alert('Viga arve töötlemisel')
    } finally {
      setLoading(false)
    }
  }

  async function handleSave() {
    if (!invoice) return
    const { error } = await supabase.from('invoices').insert({
      vendor: invoice.vendor,
      invoice_number: invoice.invoiceNumber,
      date: invoice.date,
      due_date: invoice.dueDate,
      total_amount: invoice.totalAmount,
      vat_amount: invoice.vatAmount,
      reg_number: invoice.regNumber,
      category_id: invoice.categoryId,
      file_name: file?.name,
      status: 'new',
    })
    if (error) {
      alert('Viga salvestamisel: ' + error.message)
    } else {
      setSaved(true)
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-medium text-gray-900 mb-8">
          <span className="text-teal-600">viz</span>lo
        </h1>

        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h2 className="text-base font-medium text-gray-700 mb-4">Laadi arve üles</h2>
          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-teal-400 hover:bg-teal-50 transition-colors">
            <span className="text-sm text-gray-500">
              {file ? file.name : 'Kliki või lohista PDF / pilt siia'}
            </span>
            <input type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png" onChange={handleUpload} />
          </label>
        </div>

        {loading && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 text-center text-gray-500">
            <div className="animate-spin w-6 h-6 border-2 border-teal-500 border-t-transparent rounded-full mx-auto mb-3"></div>
            AI töötleb arvet...
          </div>
        )}

        {invoice && !loading && (
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-base font-medium text-gray-700 mb-4">Arve andmed</h2>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {[
                { label: 'Tarnija', value: invoice.vendor },
                { label: 'Arve number', value: invoice.invoiceNumber },
                { label: 'Kuupäev', value: invoice.date },
                { label: 'Tähtaeg', value: invoice.dueDate },
                { label: 'Summa', value: invoice.totalAmount },
                { label: 'KM summa', value: invoice.vatAmount },
                { label: 'Reg. number', value: invoice.regNumber },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">{label}</p>
                  <p className="text-sm font-medium text-gray-800">{value || '—'}</p>
                </div>
              ))}
            </div>

            {saved ? (
              <p className="text-teal-600 text-sm font-medium">✓ Salvestatud andmebaasi</p>
            ) : (
              <button
                onClick={handleSave}
                className="w-full py-2 bg-teal-600 text-white rounded-lg text-sm font-medium hover:bg-teal-700 transition-colors"
              >
                Salvesta andmebaasi
              </button>
            )}
          </div>
        )}
      </div>
    </main>
  )
}
