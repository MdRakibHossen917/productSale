import { Link } from 'react-router-dom'
import { useProducts } from '../context/ProductContext'
import ProductCard from '../components/ProductCard'

const Home = () => {
  const { categories, getFeaturedProducts, loading } = useProducts()
  const featuredProducts = getFeaturedProducts()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white rounded-lg p-12 mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Welcome to ProductSale
        </h1>
        <p className="text-xl mb-8">
          Discover amazing products at unbeatable prices
        </p>
        <Link to="/products" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
          Shop Now
        </Link>
      </section>

      {/* Categories Section */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.slice(0, 10).map((category) => (
            <Link
              key={category}
              to={`/products?category=${encodeURIComponent(category)}`}
              className="card p-6 text-center hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-2">📦</div>
              <h3 className="font-semibold">{category}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">Featured Products</h2>
          <Link to="/products" className="text-primary-600 hover:text-primary-700 font-medium">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home

