import React from 'react'
import { Pie } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { useTransactions } from '../context/TransactionContext'

ChartJS.register(ArcElement, Tooltip, Legend)

export default function Chart() {
  const { transactions } = useTransactions()

  const income = transactions.filter(t => t.type === 'income').reduce((s,n)=>s+Number(n.amount),0)
  const expense = transactions.filter(t => t.type === 'expense').reduce((s,n)=>s+Number(n.amount),0)

  const data = {
    labels: ['Income', 'Expenses'],
    datasets: [
      {
        data: [income, expense],
        backgroundColor: ['#6366f1', '#ef4444'],
        hoverBackgroundColor: ['#4f46e5', '#dc2626']
      }
    ]
  }

  return (
    <div className="card">
      <div className="text-lg font-semibold mb-3">Overview</div>
      <Pie data={data} />
    </div>
  )
}
