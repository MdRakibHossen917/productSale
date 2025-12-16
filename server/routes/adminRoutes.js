import express from 'express'
import { authenticate, isAdmin } from '../middleware/auth.js'
import {
  createProduct,
  updateProduct,
  deleteProduct,
  getAllOrders,
} from '../controllers/adminController.js'

const router = express.Router()

// All admin routes require authentication and admin role
router.use(authenticate)
router.use(isAdmin)

router.post('/products', createProduct)
router.put('/products/:id', updateProduct)
router.delete('/products/:id', deleteProduct)
router.get('/orders', getAllOrders)

export default router

