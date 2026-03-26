import React, { useState, useEffect } from 'react'
import './App.css'
import AdminPanel from './components/AdminPanel/AdminPanel'
import Calculator from './components/Calculator/Calculator'
import LoginPage from './components/Auth/LoginPage'
import { auth } from './services/firebaseConfig'
import { onAuthStateChanged, signOut } from 'firebase/auth'

function App() {
  const [user, setUser] = useState(null)
  const [currentPage, setCurrentPage] = useState('calculator')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const handleLogout = async () => {
    try {
      await signOut(auth)
      setUser(null)
      setCurrentPage('calculator')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1>Medicine Dose Calculator</h1>
          <div className="header-controls">
            {user ? (
              <>
                <span className="user-email">{user.email}</span>
                <button className="nav-btn" onClick={() => setCurrentPage('admin')}>
                  Admin Panel
                </button>
                <button className="nav-btn" onClick={() => setCurrentPage('calculator')}>
                  Calculator
                </button>
                <button className="logout-btn" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <button className="nav-btn" onClick={() => setCurrentPage('calculator')}>
                  Calculator
                </button>
                <button className="login-btn" onClick={() => setCurrentPage('login')}>
                  Admin Login
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="app-main">
        {!user && currentPage === 'login' && <LoginPage onLoginSuccess={() => setCurrentPage('calculator')} />}
        {currentPage === 'calculator' && <Calculator />}
        {user && currentPage === 'admin' && <AdminPanel />}
        {currentPage === 'calculator' && !user && <Calculator />}
      </main>
    </div>
  )
}

export default App
