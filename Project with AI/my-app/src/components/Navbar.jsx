import React from 'react'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  return (
    <header className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white py-4 shadow-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center shadow-sm">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 12h18M12 3v18" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <div className="text-lg font-semibold">SmartBudget</div>
            <div className="text-xs opacity-80">Personal Finance Tracker</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <nav className="hidden sm:flex gap-4 text-sm">
            <a className="opacity-90 hover:opacity-100">Dashboard</a>
            <a className="opacity-70 hover:opacity-100">Reports</a>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
