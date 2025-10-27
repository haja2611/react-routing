import React from 'react'

function LazyComponent() {
  return (
    <div className="card">
      <h3>🎉 Lazy Component Loaded!</h3>
      <p>This component was loaded on demand using React.lazy() and Suspense.</p>
      <p>Check the Network tab in your browser's developer tools to see the separate bundle being loaded.</p>
      
      <div className="alert alert-success">
        <strong>Success!</strong> The lazy component has been successfully loaded.
      </div>
    </div>
  )
}

export default LazyComponent
