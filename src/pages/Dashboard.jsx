import React from 'react'

function Dashboard() {
  return (
    <div>
      <h1>Dashboard Home</h1>
      <p>Welcome to the dashboard! This is the main dashboard page.</p>
      
      <div className="card">
        <h3>Dashboard Stats</h3>
        <p>Total Users: 1,234</p>
        <p>Active Sessions: 56</p>
        <p>Revenue: $12,345</p>
      </div>
      
      <div className="card">
        <h3>Recent Activity</h3>
        <ul>
          <li>User John Doe logged in</li>
          <li>New product added</li>
          <li>Order #1234 completed</li>
        </ul>
      </div>
    </div>
  )
}

export default Dashboard
