import React from 'react'
import { useTransactions } from '../context/TransactionContext'
import StatsCard from '../components/StatsCard'
import TransactionForm from '../components/TransactionForm'
import TransactionList from '../components/TransactionList'
import Chart from '../components/Chart'

export default function Dashboard(){
  const { totals } = useTransactions()
  const t = totals()

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatsCard title="Total Income" value={`$${t.income}`} accent={'linear-gradient(135deg,#06b6d4,#6366f1)'} />
        <StatsCard title="Total Expenses" value={`$${t.expenses}`} accent={'linear-gradient(135deg,#fb7185,#ef4444)'} />
        <StatsCard title="Current Balance" value={`$${t.balance}`} accent={'linear-gradient(135deg,#34d399,#10b981)'} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <TransactionForm />
          <TransactionList />
        </div>
        <div className="space-y-4">
          <Chart />
        </div>
      </div>
    </div>
  )
}
