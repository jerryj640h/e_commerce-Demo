// Optional: Seed script to populate database with sample data
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Category = require('./models/Category');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Category.deleteMany();
    await Product.deleteMany();

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
      isAdmin: true,
    });

    console.log('Admin user created: admin@example.com / admin123');

    // Create sample user
    const user = await User.create({
      name: 'John Doe',
      email: 'user@example.com',
      password: 'user123',
    });

    console.log('Sample user created: user@example.com / user123');

    // Create categories
    const categories = await Category.insertMany([
      {
        name: 'Blenders',
        description: 'High-quality blenders for smoothies and more',
      },
      {
        name: 'Coffee Makers',
        description: 'Premium coffee makers for perfect brew',
      },
      {
        name: 'Toasters',
        description: 'Modern toasters for perfect toast',
      },
      {
        name: 'Microwaves',
        description: 'Advanced microwave ovens',
      },
      {
        name: 'Air Fryers',
        description: 'Healthy cooking with air fryers',
      },
    ]);

    console.log('Categories created');

    // Create sample products
    const products = await Product.insertMany([
      {
        name: 'Professional Blender Pro 3000',
        description: 'High-performance blender with 10 speed settings and pulse function. Perfect for smoothies, soups, and more.',
        price: 149.99,
        category: categories[0]._id,
        brand: 'KitchenPro',
        stock: 25,
        featured: true,
        rating: 4.5,
        numReviews: 12,
      },
      {
        name: 'Espresso Master Coffee Maker',
        description: 'Premium espresso machine with milk frother. Make barista-quality coffee at home.',
        price: 299.99,
        category: categories[1]._id,
        brand: 'BrewMaster',
        stock: 15,
        featured: true,
        rating: 4.8,
        numReviews: 24,
      },
      {
        name: 'Smart Toaster 4-Slice',
        description: 'Digital toaster with 7 browning levels and bagel setting. Extra-wide slots for thick bread.',
        price: 79.99,
        category: categories[2]._id,
        brand: 'ToastKing',
        stock: 30,
        featured: false,
        rating: 4.3,
        numReviews: 8,
      },
      {
        name: 'Microwave Oven 1200W',
        description: 'Spacious microwave with sensor cooking and multiple power levels. Easy to clean interior.',
        price: 189.99,
        category: categories[3]._id,
        brand: 'QuickHeat',
        stock: 20,
        featured: true,
        rating: 4.6,
        numReviews: 15,
      },
      {
        name: 'Digital Air Fryer XL',
        description: 'Large capacity air fryer with digital controls. Cook healthier meals with less oil.',
        price: 129.99,
        category: categories[4]._id,
        brand: 'HealthyCook',
        stock: 18,
        featured: true,
        rating: 4.7,
        numReviews: 20,
      },
    ]);

    console.log('Sample products created');
    console.log('Database seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
