const express = require('express');
const booksRouter = require('./routes/books');

const app = express();
const PORT = 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// Mount books router
app.use('/books', booksRouter);

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Reading List API',
    endpoints: {
      'GET /books': 'Get all books',
      'GET /books/:id': 'Get a specific book',
      'POST /books': 'Add a new book',
      'PUT /books/:id': 'Update a book',
      'DELETE /books/:id': 'Delete a book'
    }
  });
});

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    message: `Cannot ${req.method} ${req.path}`
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`📚 Reading List API is running on http://localhost:${PORT}`);
  console.log(`📖 Visit http://localhost:${PORT}/books to view all books`);
});
