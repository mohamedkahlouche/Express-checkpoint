const express = require('express');
const path = require('path');
const workingHoursMiddleware = require('./middleware/workingHours');
const pagesRouter = require('./routes/pages');

const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as the template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files from /public
app.use(express.static(path.join(__dirname, 'public')));

// Parse form data
app.use(express.urlencoded({ extended: true }));

// Apply working hours middleware globally
app.use(workingHoursMiddleware);

// Use page routes
app.use('/', pagesRouter);

// 404 handler
app.use((req, res) => {
    res.status(404).render('404', { currentPage: '' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
