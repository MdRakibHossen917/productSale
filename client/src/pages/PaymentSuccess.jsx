import { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams()
  const orderId = searchParams.get('orderId')
  const { clearCart } = useCart()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Clear cart after successful payment
    if (orderId) {
      clearCart()
      setLoading(false)
    }
  }, [orderId, clearCart])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto text-center">
        <div className="card p-8">
          <div className="mb-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-12 h-12 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-green-600 mb-2">
              Payment Successful!
            </h1>
            <p className="text-gray-600 mb-4">
              Thank you for your purchase. Your order has been placed successfully.
            </p>
            {orderId && (
              <p className="text-sm text-gray-500">
                Order ID: {orderId}
              </p>
            )}
          </div>

          <div className="space-y-4">
            <Link to="/dashboard" className="btn-primary inline-block">
              View My Orders
            </Link>
            <Link to="/products" className="btn-secondary inline-block ml-4">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PaymentSuccess

