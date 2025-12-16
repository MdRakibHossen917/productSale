import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Product from '../models/Product.js'

dotenv.config()

const categories = [
  'Electronics',
  'Clothing',
  'Books',
  'Home & Garden',
  'Sports',
  'Toys',
  'Beauty',
  'Automotive',
  'Food & Beverages',
  'Health',
]

const sampleProducts = [
  // Electronics
  {
    name: 'Smartphone Pro Max',
    description: 'Latest smartphone with advanced features and high-quality camera.',
    price: 45000,
    category: 'Electronics',
    stock: 50,
    image: 'https://via.placeholder.com/400?text=Smartphone',
  },
  {
    name: 'Wireless Headphones',
    description: 'Premium wireless headphones with noise cancellation.',
    price: 3500,
    category: 'Electronics',
    stock: 100,
    image: 'https://via.placeholder.com/400?text=Headphones',
  },
  // Clothing
  {
    name: 'Cotton T-Shirt',
    description: 'Comfortable cotton t-shirt in various colors.',
    price: 800,
    category: 'Clothing',
    stock: 200,
    image: 'https://via.placeholder.com/400?text=T-Shirt',
  },
  {
    name: 'Denim Jeans',
    description: 'Classic denim jeans with perfect fit.',
    price: 2500,
    category: 'Clothing',
    stock: 150,
    image: 'https://via.placeholder.com/400?text=Jeans',
  },
  // Books
  {
    name: 'JavaScript: The Definitive Guide',
    description: 'Comprehensive guide to JavaScript programming.',
    price: 1200,
    category: 'Books',
    stock: 75,
    image: 'https://via.placeholder.com/400?text=Book',
  },
  {
    name: 'React Complete Guide',
    description: 'Learn React from basics to advanced concepts.',
    price: 1500,
    category: 'Books',
    stock: 60,
    image: 'https://via.placeholder.com/400?text=Book',
  },
  // Home & Garden
  {
    name: 'Garden Tool Set',
    description: 'Complete set of gardening tools for your garden.',
    price: 3000,
    category: 'Home & Garden',
    stock: 40,
    image: 'https://via.placeholder.com/400?text=Garden+Tools',
  },
  {
    name: 'Indoor Plant Pot',
    description: 'Beautiful ceramic pot for indoor plants.',
    price: 500,
    category: 'Home & Garden',
    stock: 120,
    image: 'https://via.placeholder.com/400?text=Plant+Pot',
  },
  // Sports
  {
    name: 'Football',
    description: 'Professional quality football for all ages.',
    price: 1500,
    category: 'Sports',
    stock: 80,
    image: 'https://via.placeholder.com/400?text=Football',
  },
  {
    name: 'Yoga Mat',
    description: 'Non-slip yoga mat for your fitness routine.',
    price: 2000,
    category: 'Sports',
    stock: 90,
    image: 'https://via.placeholder.com/400?text=Yoga+Mat',
  },
  // Toys
  {
    name: 'Building Blocks Set',
    description: 'Educational building blocks for children.',
    price: 1800,
    category: 'Toys',
    stock: 100,
    image: 'https://via.placeholder.com/400?text=Toys',
  },
  {
    name: 'Remote Control Car',
    description: 'Fast remote control car with LED lights.',
    price: 2500,
    category: 'Toys',
    stock: 70,
    image: 'https://via.placeholder.com/400?text=RC+Car',
  },
  // Beauty
  {
    name: 'Face Moisturizer',
    description: 'Hydrating face moisturizer for all skin types.',
    price: 1200,
    category: 'Beauty',
    stock: 150,
    image: 'https://via.placeholder.com/400?text=Moisturizer',
  },
  {
    name: 'Lipstick Set',
    description: 'Premium lipstick set with multiple shades.',
    price: 1800,
    category: 'Beauty',
    stock: 110,
    image: 'https://via.placeholder.com/400?text=Lipstick',
  },
  // Automotive
  {
    name: 'Car Phone Mount',
    description: 'Universal car phone mount for safe driving.',
    price: 800,
    category: 'Automotive',
    stock: 200,
    image: 'https://via.placeholder.com/400?text=Phone+Mount',
  },
  {
    name: 'Car Air Freshener',
    description: 'Long-lasting car air freshener with pleasant scent.',
    price: 300,
    category: 'Automotive',
    stock: 300,
    image: 'https://via.placeholder.com/400?text=Air+Freshener',
  },
  // Food & Beverages
  {
    name: 'Organic Honey',
    description: 'Pure organic honey from local farms.',
    price: 600,
    category: 'Food & Beverages',
    stock: 180,
    image: 'https://via.placeholder.com/400?text=Honey',
  },
  {
    name: 'Green Tea Pack',
    description: 'Premium green tea with health benefits.',
    price: 400,
    category: 'Food & Beverages',
    stock: 250,
    image: 'https://via.placeholder.com/400?text=Green+Tea',
  },
  // Health
  {
    name: 'Vitamin C Supplements',
    description: 'High-quality vitamin C supplements for immunity.',
    price: 900,
    category: 'Health',
    stock: 160,
    image: 'https://via.placeholder.com/400?text=Vitamins',
  },
  {
    name: 'Digital Thermometer',
    description: 'Accurate digital thermometer for home use.',
    price: 500,
    category: 'Health',
    stock: 140,
    image: 'https://via.placeholder.com/400?text=Thermometer',
  },
]

const seedProducts = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/productsale')
    console.log('Connected to MongoDB')

    // Clear existing products
    await Product.deleteMany({})
    console.log('Cleared existing products')

    // Insert sample products
    await Product.insertMany(sampleProducts)
    console.log(`Seeded ${sampleProducts.length} products`)

    // Close connection
    await mongoose.connection.close()
    console.log('Database connection closed')
    process.exit(0)
  } catch (error) {
    console.error('Error seeding products:', error)
    process.exit(1)
  }
}

seedProducts()

