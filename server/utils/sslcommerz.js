import crypto from 'crypto'
import axios from 'axios'

const SSLCOMMERZ_STORE_ID = process.env.SSLCOMMERZ_STORE_ID
const SSLCOMMERZ_STORE_PASSWORD = process.env.SSLCOMMERZ_STORE_PASSWORD
const SSLCOMMERZ_IS_LIVE = process.env.SSLCOMMERZ_IS_LIVE === 'true'

// Base URL for SSLCommerz API
const BASE_URL = SSLCOMMERZ_IS_LIVE
  ? 'https://securepay.sslcommerz.com'
  : 'https://sandbox.sslcommerz.com'

/**
 * Initiate payment session with SSLCommerz
 */
export const initiatePayment = async (orderData) => {
  try {
    const {
      orderId,
      totalAmount,
      customerName,
      customerEmail,
      customerPhone,
      customerAddress,
      customerCity,
      customerPostCode,
    } = orderData

    // Create transaction ID
    const tranId = `TXN${Date.now()}${Math.random().toString(36).substr(2, 9)}`

    // Payment data
    const paymentData = {
      store_id: SSLCOMMERZ_STORE_ID,
      store_passwd: SSLCOMMERZ_STORE_PASSWORD,
      total_amount: totalAmount,
      currency: 'BDT',
      tran_id: tranId,
      success_url: `${process.env.SERVER_URL || 'http://localhost:5000'}/api/payment/success`,
      fail_url: `${process.env.SERVER_URL || 'http://localhost:5000'}/api/payment/fail`,
      cancel_url: `${process.env.SERVER_URL || 'http://localhost:5000'}/api/payment/cancel`,
      ipn_url: `${process.env.SERVER_URL || 'http://localhost:5000'}/api/payment/ipn`,
      cus_name: customerName,
      cus_email: customerEmail,
      cus_add1: customerAddress,
      cus_city: customerCity,
      cus_postcode: customerPostCode,
      cus_country: 'Bangladesh',
      cus_phone: customerPhone,
      shipping_method: 'NO',
      product_name: 'ProductSale Order',
      product_category: 'E-Commerce',
      product_profile: 'general',
      value_a: orderId, // Store order ID for reference
    }

    // Make API call to SSLCommerz
    const response = await axios.post(`${BASE_URL}/gwprocess/v4/api.php`, paymentData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    })

    if (response.data.status === 'SUCCESS' && response.data.GatewayPageURL) {
      return {
        success: true,
        paymentUrl: response.data.GatewayPageURL,
        sessionKey: response.data.sessionkey,
        tranId: tranId,
      }
    } else {
      throw new Error(response.data.failedreason || 'Payment initiation failed')
    }
  } catch (error) {
    console.error('SSLCommerz payment initiation error:', error)
    throw error
  }
}

/**
 * Verify payment from SSLCommerz
 */
export const verifyPayment = async (valId, tranId) => {
  try {
    const verificationData = {
      store_id: SSLCOMMERZ_STORE_ID,
      store_passwd: SSLCOMMERZ_STORE_PASSWORD,
      val_id: valId,
      format: 'json',
    }

    const response = await axios.get(`${BASE_URL}/validator/api/validationserverAPI.php`, {
      params: verificationData,
    })

    if (response.data.status === 'VALID' || response.data.status === 'VALIDATED') {
      return {
        success: true,
        transactionId: response.data.tran_id,
        amount: response.data.amount,
        currency: response.data.currency,
        cardType: response.data.card_type,
        cardNo: response.data.card_no,
        bankTranId: response.data.bank_tran_id,
      }
    } else {
      return {
        success: false,
        message: 'Payment verification failed',
      }
    }
  } catch (error) {
    console.error('SSLCommerz payment verification error:', error)
    throw error
  }
}

