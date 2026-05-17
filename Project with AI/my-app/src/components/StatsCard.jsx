import React from 'react'

export default function StatsCard({ title, value, accent }) {
  return (
    <div className="card flex items-center justify-between gap-4">
      <div>
        <div className="text-sm text-gray-500 dark:text-gray-400">{title}</div>
        <div className="text-2xl font-semibold mt-1">{value}</div>
      </div>
      <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ background: accent }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </div>
    </div>
  )
}
