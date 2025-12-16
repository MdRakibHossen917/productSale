import express from 'express'
import { authenticate } from '../middleware/auth.js'
import {
  initiate,
  success,
  fail,
  cancel,
  ipn,
} from '../controllers/paymentController.js'

const router = express.Router()

router.post('/initiate', authenticate, initiate)
router.get('/success', success)
router.get('/fail', fail)
router.get('/cancel', cancel)
router.post('/ipn', ipn)

export default router

