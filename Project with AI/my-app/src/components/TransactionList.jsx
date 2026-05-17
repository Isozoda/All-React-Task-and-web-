import React, { useMemo, useState } from 'react'
import { useTransactions } from '../context/TransactionContext'

export default function TransactionList() {
  const { transactions, deleteTransaction } = useTransactions()
  const [filter, setFilter] = useState('all')

  const list = useMemo(() => transactions.filter(t => filter === 'all' ? true : t.type === filter), [transactions, filter])

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <div className="text-lg font-semibold">Transactions</div>
        <div className="flex items-center gap-2">
          <select value={filter} onChange={(e)=>setFilter(e.target.value)} className="p-2 rounded-md border">
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
      </div>
      <ul className="space-y-2">
        {list.map(tx => (
          <li key={tx.id} className="flex items-center justify-between p-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition">
            <div>
              <div className="font-medium">{tx.title}</div>
              <div className="text-sm muted">{new Date(tx.date).toLocaleDateString()}</div>
            </div>
            <div className="flex items-center gap-4">
              <div className={`font-semibold ${tx.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>{tx.type === 'income' ? '+' : '-'}${Math.abs(tx.amount)}</div>
              <button onClick={()=>deleteTransaction(tx.id)} className="text-sm text-red-500 hover:text-red-600">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
