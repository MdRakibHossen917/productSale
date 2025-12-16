import User from '../models/User.js'
import { generateToken } from '../utils/jwt.js'

// Register new user
export const register = async (req, res) => {
  try {
    const { uid, email, name } = req.body

    // Check if user already exists
    let user = await User.findOne({ $or: [{ uid }, { email }] })

    if (user) {
      // User exists, return token
      const token = generateToken(user._id)
      return res.json({
        token,
        user: {
          _id: user._id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      })
    }

    // Create new user
    user = new User({
      uid,
      email,
      name: name || '',
      role: 'user',
    })

    await user.save()

    const token = generateToken(user._id)

    res.status(201).json({
      token,
      user: {
        _id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

// Login user (verify Firebase token and return JWT)
export const login = async (req, res) => {
  try {
    const { email, idToken } = req.body

    // Find user by email
    let user = await User.findOne({ email })

    if (!user) {
      // Create user if doesn't exist (for Google login)
      user = new User({
        uid: `firebase_${Date.now()}`,
        email,
        name: '',
        role: 'user',
      })
      await user.save()
    }

    // Generate JWT token
    const token = generateToken(user._id)

    res.json({
      token,
      user: {
        _id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

// Verify token
export const verifyToken = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-__v')
    res.json({
      user: {
        _id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

