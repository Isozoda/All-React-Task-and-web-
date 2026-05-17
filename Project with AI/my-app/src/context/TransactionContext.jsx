import React, { createContext, useContext, useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

const TransactionContext = createContext()

const STORAGE_KEY = 'smartbudget.transactions.v1'

const seed = [
  { id: uuidv4(), title: 'Salary', amount: 4500, type: 'income', date: '2026-02-01' },
  { id: uuidv4(), title: 'Groceries', amount: 220, type: 'expense', date: '2026-02-03' },
  { id: uuidv4(), title: 'Rent', amount: 1200, type: 'expense', date: '2026-02-01' },
  { id: uuidv4(), title: 'Freelance', amount: 900, type: 'income', date: '2026-02-12' }
]

export function TransactionProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : seed
    } catch (e) {
      return seed
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
  }, [transactions])

  function addTransaction(tx) {
    setTransactions((t) => [{ id: uuidv4(), ...tx }, ...t])
  }

  function deleteTransaction(id) {
    setTransactions((t) => t.filter((x) => x.id !== id))
  }

  function totals() {
    const income = transactions.filter((t) => t.type === 'income').reduce((s, n) => s + Number(n.amount), 0)
    const expenses = transactions.filter((t) => t.type === 'expense').reduce((s, n) => s + Number(n.amount), 0)
    return { income, expenses, balance: income - expenses }
  }

  return (
    <TransactionContext.Provider value={{ transactions, addTransaction, deleteTransaction, totals }}>
      {children}
    </TransactionContext.Provider>
  )
}

export function useTransactions() {
  return useContext(TransactionContext)
}
