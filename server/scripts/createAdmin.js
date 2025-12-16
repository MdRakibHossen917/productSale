import mongoose from 'mongoose'
import dotenv from 'dotenv'
import User from '../models/User.js'

dotenv.config()

const createAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/productsale')
    console.log('Connected to MongoDB')

    const email = process.argv[2] || 'admin@example.com'
    const name = process.argv[3] || 'Admin User'

    // Check if user exists
    let user = await User.findOne({ email })

    if (user) {
      // Update existing user to admin
      user.role = 'admin'
      await user.save()
      console.log(`User ${email} is now an admin`)
    } else {
      // Create new admin user
      user = new User({
        uid: `admin_${Date.now()}`,
        email,
        name,
        role: 'admin',
      })
      await user.save()
      console.log(`Admin user created: ${email}`)
    }

    // Close connection
    await mongoose.connection.close()
    console.log('Database connection closed')
    process.exit(0)
  } catch (error) {
    console.error('Error creating admin:', error)
    process.exit(1)
  }
}

console.log('Usage: node scripts/createAdmin.js [email] [name]')
console.log('Example: node scripts/createAdmin.js admin@example.com "Admin User"')
createAdmin()

