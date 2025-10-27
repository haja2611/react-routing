import React, { useState, useEffect } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

function ProtectedRoute({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)
  const location = useLocation()
  
  useEffect(() => {
    // Simulate checking authentication status
    const checkAuth = () => {
      const token = localStorage.getItem('authToken')
      setIsAuthenticated(!!token)
      setLoading(false)
    }
    
    checkAuth()
  }, [])
  
  const handleLogin = () => {
    localStorage.setItem('authToken', 'fake-jwt-token')
    setIsAuthenticated(true)
  }
  
  const handleLogout = () => {
    localStorage.removeItem('authToken')
    setIsAuthenticated(false)
  }
  
  if (loading) {
    return <div className="loading">Checking authentication...</div>
  }
  
  if (!isAuthenticated) {
    return (
      <div className="page">
        <h1>Access Denied</h1>
        <div className="alert alert-danger">
          <p>You need to be logged in to access this page.</p>
        </div>
        <button onClick={handleLogin} className="btn">
          Login (Demo)
        </button>
        <p style={{ marginTop: '1rem' }}>
          <strong>Note:</strong> This is a demo. In a real app, you would redirect to a login page.
        </p>
      </div>
    )
  }
  
  return (
    <div>
      <div style={{ textAlign: 'right', marginBottom: '1rem' }}>
        <button onClick={handleLogout} className="btn btn-secondary">
          Logout
        </button>
      </div>
      {children}
    </div>
  )
}

export default ProtectedRoute
