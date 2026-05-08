const mongoose = require('mongoose');
const dotenv = require('dotenv');
const products = require('./data/products');
const categoriesData = require('./data/categories');
const Product = require('./models/Product');
const User = require('./models/User');
const Category = require('./models/Category');
const Cart = require('./models/Cart');
const Order = require('./models/Order');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const importData = async () => {
    try {
        await Order.deleteMany();
        await Product.deleteMany();
        await User.deleteMany();
        await Category.deleteMany();
        await Cart.deleteMany();

        const adminUser = await User.create({
            name: 'Admin User',
            email: 'admin@example.com',
            password: 'password123',
            isAdmin: true
        });

        // Insert Categories first
        const createdCategories = await Category.insertMany(categoriesData);

        // Map Category Name to ID
        const categoryMap = {};
        createdCategories.forEach(cat => {
            categoryMap[cat.name] = cat._id;
        });

        const sampleProducts = products.map((product) => {
            return {
                ...product,
                user: adminUser._id,
                category: categoryMap[product.category] || null
            };
        });

        await Product.insertMany(sampleProducts);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Order.deleteMany();
        await Product.deleteMany();
        await User.deleteMany();
        await Category.deleteMany();
        await Cart.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
