import express from 'express'
import { authenticate } from '../middleware/auth.js'
import {
  createOrder,
  getUserOrders,
  getOrderById,
} from '../controllers/orderController.js'

const router = express.Router()

// All routes require authentication
router.use(authenticate)

router.post('/', createOrder)
router.get('/', getUserOrders)
router.get('/:id', getOrderById)

export default router

