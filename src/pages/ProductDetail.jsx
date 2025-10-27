import { useParams, useSearchParams } from 'react-router-dom'

function ProductDetail() {
  const { productId } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  
  const handleAddQueryParam = () => {
    setSearchParams({ color: 'red', size: 'large' })
  }
  
  const handleRemoveQueryParams = () => {
    setSearchParams({})
  }
  
  return (
    <div className="page">
      <h1>Product Detail</h1>
      <p>This page demonstrates dynamic routing with URL parameters and query parameters.</p>
      
      <div className="card">
        <h2>Product ID: {productId}</h2>
        <p>This product ID was extracted from the URL parameter.</p>
      </div>
      
      <h2>Query Parameters</h2>
      <p>Current query parameters: {searchParams.toString() || 'None'}</p>
      
      <div className="card">
        <h3>Available Query Parameters:</h3>
        <p><strong>Color:</strong> {searchParams.get('color') || 'Not specified'}</p>
        <p><strong>Size:</strong> {searchParams.get('size') || 'Not specified'}</p>
        <p><strong>Category:</strong> {searchParams.get('category') || 'Not specified'}</p>
      </div>
      
      <h2>Query Parameter Actions</h2>
      <button onClick={handleAddQueryParam} className="btn">
        Add Query Parameters
      </button>
      <button onClick={handleRemoveQueryParams} className="btn btn-secondary">
        Remove Query Parameters
      </button>
      
      <h2>useSearchParams Hook</h2>
      <p>The useSearchParams hook allows you to read and modify URL query parameters.</p>
      <div className="code-example">
        URL: /product/456?color=red&size=large<br/>
        searchParams.get('color') returns: "red"<br/>
        searchParams.get('size') returns: "large"
      </div>
    </div>
  )
}

export default ProductDetail
