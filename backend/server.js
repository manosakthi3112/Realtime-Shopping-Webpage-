const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config();

const isMockMode = process.env.MOCK_MODE === 'true';

if (!isMockMode) {
    connectDB();
} else {
    console.log('Running in MOCK MODE (Offline) — using static data');
}

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('API is running...');
});

if (isMockMode) {
    // In mock mode, serve static data without MongoDB
    const mockRoutes = require('./routes/mockRoutes');
    app.use(mockRoutes);
} else {
    // Import real Routes (require MongoDB)
    const productRoutes = require('./routes/productRoutes');
    const userRoutes = require('./routes/userRoutes');
    const categoryRoutes = require('./routes/categoryRoutes');
    const cartRoutes = require('./routes/cartRoutes');
    const orderRoutes = require('./routes/orderRoutes');

    app.use('/api/products', productRoutes);
    app.use('/api/users', userRoutes);
    app.use('/api/categories', categoryRoutes);
    app.use('/api/cart', cartRoutes);
    app.use('/api/orders', orderRoutes);
}

// Error Handling Middleware
app.use((req, res, next) => {
    const error = new Error(`Not Found - ${req.originalUrl}`);
    res.status(404);
    next(error);
});

app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);
    res.json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
