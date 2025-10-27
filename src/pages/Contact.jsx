import React from 'react'
import { useLocation } from 'react-router-dom'

function Contact() {
  const location = useLocation()
  
  return (
    <div className="page">
      <h1>Contact Page</h1>
      <p>This page demonstrates receiving state from programmatic navigation.</p>
      
      {location.state && (
        <div className="alert alert-success">
          <strong>Message received:</strong> {location.state.message}
        </div>
      )}
      
      <h2>Contact Information</h2>
      <div className="card">
        <h3>Get in Touch</h3>
        <p>Email: contact@example.com</p>
        <p>Phone: (555) 123-4567</p>
        <p>Address: 123 Main St, City, State 12345</p>
      </div>
      
      <h2>Navigation State</h2>
      <p>This page can receive state from programmatic navigation using the useNavigate hook with state parameter.</p>
    </div>
  )
}

export default Contact
