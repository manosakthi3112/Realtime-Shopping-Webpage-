const express = require('express');
const router = express.Router();
const products = require('../data/products');
const categories = require('../data/categories');

// Add _id fields to mock data
const mockCategories = categories.map((cat, i) => ({
    ...cat,
    _id: `cat_${i + 1}`,
}));

const mockProducts = products.map((prod, i) => ({
    ...prod,
    _id: `prod_${i + 1}`,
    reviews: [],
    category: mockCategories.find(c => c.name === prod.category) || { _id: 'cat_1', name: prod.category },
}));

// --- Products ---
router.get('/api/products', (req, res) => {
    const pageSize = 8;
    const page = Number(req.query.pageNumber) || 1;
    const keyword = req.query.keyword || '';

    let filtered = mockProducts;
    if (keyword) {
        filtered = mockProducts.filter(p =>
            p.name.toLowerCase().includes(keyword.toLowerCase()) ||
            p.category?.name?.toLowerCase().includes(keyword.toLowerCase())
        );
    }

    const count = filtered.length;
    const paged = filtered.slice(pageSize * (page - 1), pageSize * page);

    res.json({
        products: paged,
        page,
        pages: Math.ceil(count / pageSize),
    });
});

router.get('/api/products/top', (req, res) => {
    const top = [...mockProducts].sort((a, b) => b.rating - a.rating).slice(0, 3);
    res.json(top);
});

router.get('/api/products/:id', (req, res) => {
    const product = mockProducts.find(p => p._id === req.params.id);
    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ message: 'Product not found' });
    }
});

// --- Categories ---
router.get('/api/categories', (req, res) => {
    res.json(mockCategories);
});

// --- Cart (no-op in mock mode) ---
router.get('/api/cart', (req, res) => {
    res.json({ cartItems: [] });
});

router.post('/api/cart', (req, res) => {
    res.json({ message: 'Cart saved (mock)' });
});

// --- Users (basic mock auth) ---
router.post('/api/users/login', (req, res) => {
    const { email, password } = req.body;
    res.json({
        _id: 'user_1',
        name: 'Demo User',
        email: email || 'demo@example.com',
        isAdmin: true,
        token: 'mock-jwt-token-12345',
    });
});

router.post('/api/users', (req, res) => {
    const { name, email } = req.body;
    res.status(201).json({
        _id: 'user_1',
        name: name || 'New User',
        email: email || 'new@example.com',
        isAdmin: false,
        token: 'mock-jwt-token-12345',
    });
});

// --- Orders (mock) ---
router.get('/api/orders/myorders', (req, res) => {
    res.json([]);
});

router.post('/api/orders', (req, res) => {
    res.status(201).json({
        _id: 'order_1',
        ...req.body,
        isPaid: false,
        isDelivered: false,
        createdAt: new Date().toISOString(),
    });
});

module.exports = router;
