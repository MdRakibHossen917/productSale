import { Link } from 'react-router-dom'

const PaymentFail = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto text-center">
        <div className="card p-8">
          <div className="mb-6">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-12 h-12 text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-red-600 mb-2">
              Payment Failed
            </h1>
            <p className="text-gray-600 mb-4">
              Unfortunately, your payment could not be processed. Please try again.
            </p>
          </div>

          <div className="space-y-4">
            <Link to="/cart" className="btn-primary inline-block">
              Try Again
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

export default PaymentFail

