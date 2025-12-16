import { Link } from 'react-router-dom'

const PaymentCancel = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto text-center">
        <div className="card p-8">
          <div className="mb-6">
            <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-12 h-12 text-yellow-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-yellow-600 mb-2">
              Payment Cancelled
            </h1>
            <p className="text-gray-600 mb-4">
              Your payment was cancelled. No charges were made.
            </p>
          </div>

          <div className="space-y-4">
            <Link to="/cart" className="btn-primary inline-block">
              Return to Cart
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

export default PaymentCancel

