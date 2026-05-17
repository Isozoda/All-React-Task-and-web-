import React, { useState } from 'react'
import { useTransactions } from '../context/TransactionContext'

export default function TransactionForm() {
  const { addTransaction } = useTransactions()
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('expense')
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))

  function submit(e) {
    e.preventDefault()
    if (!title || !amount) return
    addTransaction({ title, amount: Number(amount), type, date })
    setTitle('')
    setAmount('')
  }

  return (
    <form className="card space-y-3" onSubmit={submit}>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input className="p-2 rounded-md border" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input className="p-2 rounded-md border" placeholder="Amount" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <input className="p-2 rounded-md border" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>
      <div className="flex items-center justify-between gap-3">
        <div className="flex gap-2">
          <label className={`px-3 py-1 rounded-md cursor-pointer ${type==='income' ? 'bg-green-100 text-green-700' : 'bg-white/5'}`}>
            <input type="radio" name="type" value="income" checked={type==='income'} onChange={() => setType('income')} className="hidden" /> Income
          </label>
          <label className={`px-3 py-1 rounded-md cursor-pointer ${type==='expense' ? 'bg-red-100 text-red-700' : 'bg-white/5'}`}>
            <input type="radio" name="type" value="expense" checked={type==='expense'} onChange={() => setType('expense')} className="hidden" /> Expense
          </label>
        </div>
        <div className="flex items-center gap-2">
          <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:opacity-95 transition">Add Transaction</button>
        </div>
      </div>
    </form>
  )
}
