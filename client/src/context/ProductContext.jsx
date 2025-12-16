import { createContext, useContext, useState, useEffect } from 'react'
import { productAPI } from '../services/api'

const ProductContext = createContext()

export const useProducts = () => {
  const context = useContext(ProductContext)
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider')
  }
  return context
}

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch all products
  const fetchProducts = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await productAPI.getAll()
      setProducts(response.data)
      
      // Extract unique categories
      const uniqueCategories = [...new Set(response.data.map(p => p.category))]
      setCategories(uniqueCategories)
    } catch (err) {
      setError(err.message)
      console.error('Error fetching products:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  // Get products by category
  const getProductsByCategory = (category) => {
    if (!category) return products
    return products.filter((product) => product.category === category)
  }

  // Get product by ID
  const getProductById = (id) => {
    return products.find((product) => product._id === id)
  }

  // Get featured products (first 6 products)
  const getFeaturedProducts = () => {
    return products.slice(0, 6)
  }

  const value = {
    products,
    categories,
    loading,
    error,
    fetchProducts,
    getProductsByCategory,
    getProductById,
    getFeaturedProducts,
  }

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
}

