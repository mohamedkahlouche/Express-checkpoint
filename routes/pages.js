const express = require('express');
const router = express.Router();

// Home page
router.get('/', (req, res) => {
    res.render('home', { currentPage: 'home' });
});

// Our Services page
router.get('/services', (req, res) => {
    res.render('services', { currentPage: 'services' });
});

// Contact Us page
router.get('/contact', (req, res) => {
    res.render('contact', { currentPage: 'contact' });
});

// Handle contact form submission (optional)
router.post('/contact', (req, res) => {
    const { name, email, message } = req.body;
    // In a real app you would process this data (send email, save to DB, etc.)
    console.log('Contact form submission:', { name, email, message });
    res.render('contact', {
        currentPage: 'contact',
        success: true
    });
});

module.exports = router;
