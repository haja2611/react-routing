import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'

function UserProfile() {
  const { userId } = useParams()
  const navigate = useNavigate()
  
  const handleGoBack = () => {
    navigate(-1) // Go back to previous page
  }
  
  const handleGoToProduct = () => {
    navigate('/product/789')
  }
  
  return (
    <div className="page">
      <h1>User Profile</h1>
      <p>This page demonstrates dynamic routing with URL parameters.</p>
      
      <div className="card">
        <h2>User ID: {userId}</h2>
        <p>This user ID was extracted from the URL parameter using useParams hook.</p>
        <p>Try changing the URL to /user/456 or /user/789 to see different user IDs.</p>
      </div>
      
      <h2>Navigation Examples</h2>
      <button onClick={handleGoBack} className="btn">
        Go Back
      </button>
      <button onClick={handleGoToProduct} className="btn">
        Go to Product 789
      </button>
      
      <h2>useParams Hook</h2>
      <p>The useParams hook allows you to access URL parameters defined in your route configuration.</p>
      <div className="code-example">
        Route: /user/:userId<br/>
        URL: /user/123<br/>
        useParams() returns: {JSON.stringify({ userId })}
      </div>
    </div>
  )
}

export default UserProfile
