import Order from '../models/Order.js'
import { initiatePayment, verifyPayment } from '../utils/sslcommerz.js'
import mongoose from 'mongoose'

// Initiate payment
export const initiate = async (req, res) => {
  try {
    const { items, totalAmount, shipping, customer } = req.body
    const userId = req.user._id

    // Create order first
    const order = new Order({
      user: userId,
      items,
      totalAmount: totalAmount + shipping,
      shipping,
      customer,
      status: 'pending',
      paymentStatus: 'pending',
    })

    const savedOrder = await order.save()

    // Prepare payment data
    const paymentData = {
      orderId: savedOrder._id.toString(),
      totalAmount: savedOrder.totalAmount.toFixed(2),
      customerName: customer.name,
      customerEmail: customer.email,
      customerPhone: customer.phone,
      customerAddress: customer.address,
      customerCity: customer.city,
      customerPostCode: customer.postalCode,
    }

    // Initiate payment with SSLCommerz
    const paymentResult = await initiatePayment(paymentData)

    // Update order with transaction ID
    savedOrder.transactionId = paymentResult.tranId
    await savedOrder.save()

    res.json({
      paymentUrl: paymentResult.paymentUrl,
      orderId: savedOrder._id,
      tranId: paymentResult.tranId,
    })
  } catch (error) {
    console.error('Payment initiation error:', error)
    res.status(500).json({ message: error.message || 'Failed to initiate payment' })
  }
}

// Payment success callback
export const success = async (req, res) => {
  try {
    const { val_id, tran_id } = req.query

    if (!val_id || !tran_id) {
      return res.status(400).json({ message: 'Missing payment parameters' })
    }

    // Verify payment with SSLCommerz
    const verification = await verifyPayment(val_id, tran_id)

    if (verification.success) {
      // Find order by transaction ID
      const order = await Order.findOne({ transactionId: tran_id })

      if (order) {
        // Update order status
        order.paymentStatus = 'paid'
        order.status = 'processing'
        order.transactionId = verification.bankTranId || tran_id
        await order.save()

        res.redirect(`${process.env.CLIENT_URL || 'http://localhost:3000'}/payment/success?orderId=${order._id}`)
      } else {
        res.redirect(`${process.env.CLIENT_URL || 'http://localhost:3000'}/payment/fail`)
      }
    } else {
      res.redirect(`${process.env.CLIENT_URL || 'http://localhost:3000'}/payment/fail`)
    }
  } catch (error) {
    console.error('Payment success callback error:', error)
    res.redirect(`${process.env.CLIENT_URL || 'http://localhost:3000'}/payment/fail`)
  }
}

// Payment fail callback
export const fail = async (req, res) => {
  try {
    const { tran_id } = req.query

    if (tran_id) {
      const order = await Order.findOne({ transactionId: tran_id })
      if (order) {
        order.paymentStatus = 'failed'
        order.status = 'cancelled'
        await order.save()
      }
    }

    res.redirect(`${process.env.CLIENT_URL || 'http://localhost:3000'}/payment/fail`)
  } catch (error) {
    console.error('Payment fail callback error:', error)
    res.redirect(`${process.env.CLIENT_URL || 'http://localhost:3000'}/payment/fail`)
  }
}

// Payment cancel callback
export const cancel = async (req, res) => {
  try {
    const { tran_id } = req.query

    if (tran_id) {
      const order = await Order.findOne({ transactionId: tran_id })
      if (order) {
        order.status = 'cancelled'
        await order.save()
      }
    }

    res.redirect(`${process.env.CLIENT_URL || 'http://localhost:3000'}/payment/cancel`)
  } catch (error) {
    console.error('Payment cancel callback error:', error)
    res.redirect(`${process.env.CLIENT_URL || 'http://localhost:3000'}/payment/cancel`)
  }
}

// IPN (Instant Payment Notification) handler
export const ipn = async (req, res) => {
  try {
    const { tran_id, val_id, status } = req.body

    if (status === 'VALID' || status === 'VALIDATED') {
      const verification = await verifyPayment(val_id, tran_id)

      if (verification.success) {
        const order = await Order.findOne({ transactionId: tran_id })
        if (order) {
          order.paymentStatus = 'paid'
          order.status = 'processing'
          await order.save()
        }
      }
    }

    res.status(200).send('OK')
  } catch (error) {
    console.error('IPN handler error:', error)
    res.status(500).send('Error')
  }
}

