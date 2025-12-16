import express from 'express'
import { authenticate } from '../middleware/auth.js'
import {
  register,
  login,
  verifyToken,
} from '../controllers/authController.js'

const router = express.Router()

router.post('/register', register)
router.post('/login', login)
router.get('/verify', authenticate, verifyToken)

export default router

