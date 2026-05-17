import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { TransactionProvider } from './context/TransactionContext'
import Dashboard from './pages/Dashboard'
import Navbar from './components/Navbar'
import './index.css'

export default function App() {
  return (
    <TransactionProvider>
      <BrowserRouter>
        <div className="app-container min-h-screen">
          <Navbar />
          <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </TransactionProvider>
  )
}
