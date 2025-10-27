import React, { Suspense, lazy, useState } from 'react'

// Lazy load components
const LazyComponent = lazy(() => import('../components/LazyComponent'))

function LazyPage() {
  const [showLazyComponent, setShowLazyComponent] = useState(false)
  
  return (
    <div className="page">
      <h1>Lazy Loading Demo</h1>
      <p>This page demonstrates code splitting and lazy loading with React.lazy() and Suspense.</p>
      
      <h2>Lazy Loading with Suspense</h2>
      <p>Click the button below to load a component that is split into a separate bundle:</p>
      
      <button 
        onClick={() => setShowLazyComponent(!showLazyComponent)} 
        className="btn"
      >
        {showLazyComponent ? 'Hide' : 'Show'} Lazy Component
      </button>
      
      {showLazyComponent && (
        <Suspense fallback={<div className="loading">Loading lazy component...</div>}>
          <LazyComponent />
        </Suspense>
      )}
      
      <h2>Code Splitting Benefits</h2>
      <div className="card">
        <h3>Advantages of Lazy Loading:</h3>
        <ul>
          <li>Reduces initial bundle size</li>
          <li>Improves page load performance</li>
          <li>Loads components only when needed</li>
          <li>Better user experience on slower connections</li>
        </ul>
      </div>
      
      <h2>Implementation</h2>
      <div className="code-example">
        {`const LazyComponent = lazy(() => import('./LazyComponent'))

<Suspense fallback={<div>Loading...</div>}>
  <LazyComponent />
</Suspense>`}
      </div>
    </div>
  )
}

export default LazyPage
