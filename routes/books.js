const express = require('express');
const router = express.Router();

// In-memory data storage
let books = [
  {
    id: 1,
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt and David Thomas",
    imageUrl: "https://m.media-amazon.com/images/I/71VStAHfb-L._SY466_.jpg",
    year: 1999
  },
  {
    id: 2,
    title: "Clean Code",
    author: "Robert C. Martin",
    imageUrl: "https://m.media-amazon.com/images/I/51E2055ZGUL._SY445_SX342_.jpg",
    year: 2008
  },
  {
    id: 3,
    title: "You Don't Know JS",
    author: "Kyle Simpson",
    imageUrl: "https://m.media-amazon.com/images/I/81kqrwS1nNL._SY466_.jpg",
    year: 2014
  }
];

// Helper function to find book by ID
const findBookById = (id) => {
  return books.find(book => book.id === parseInt(id));
};

// Helper function to generate next ID
const getNextId = () => {
  if (books.length === 0) return 1;
  return Math.max(...books.map(book => book.id)) + 1;
};

// Helper function to validate book data
const validateBookData = (data, isUpdate = false) => {
  const errors = [];

  if (!isUpdate) {
    // For POST requests, all fields are required
    if (!data.title || typeof data.title !== 'string' || data.title.trim() === '') {
      errors.push('title is required and must be a non-empty string');
    }
    if (!data.author || typeof data.author !== 'string' || data.author.trim() === '') {
      errors.push('author is required and must be a non-empty string');
    }
    if (!data.imageUrl || typeof data.imageUrl !== 'string' || data.imageUrl.trim() === '') {
      errors.push('imageUrl is required and must be a non-empty string');
    }
    if (!data.year || typeof data.year !== 'number') {
      errors.push('year is required and must be a number');
    }
  } else {
    // For PUT requests, validate only provided fields
    if (data.title !== undefined && (typeof data.title !== 'string' || data.title.trim() === '')) {
      errors.push('title must be a non-empty string');
    }
    if (data.author !== undefined && (typeof data.author !== 'string' || data.author.trim() === '')) {
      errors.push('author must be a non-empty string');
    }
    if (data.imageUrl !== undefined && (typeof data.imageUrl !== 'string' || data.imageUrl.trim() === '')) {
      errors.push('imageUrl must be a non-empty string');
    }
    if (data.year !== undefined && typeof data.year !== 'number') {
      errors.push('year must be a number');
    }
  }

  return errors;
};

// GET /books - Get all books
router.get('/', (req, res) => {
  try {
    res.status(200).json({
      count: books.length,
      books: books
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
});

// GET /books/:id - Get a specific book by ID
router.get('/:id', (req, res) => {
  try {
    const book = findBookById(req.params.id);

    if (!book) {
      return res.status(404).json({
        error: `Book not found with ID: ${req.params.id}`
      });
    }

    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
});

// POST /books - Add a new book
router.post('/', (req, res) => {
  try {
    const { title, author, imageUrl, year } = req.body;

    // Validate required fields
    const validationErrors = validateBookData(req.body);
    if (validationErrors.length > 0) {
      return res.status(400).json({
        error: 'Validation failed',
        details: validationErrors
      });
    }

    // Create new book
    const newBook = {
      id: getNextId(),
      title: title.trim(),
      author: author.trim(),
      imageUrl: imageUrl.trim(),
      year: year
    };

    books.push(newBook);

    res.status(201).json({
      message: 'Book added successfully',
      book: newBook
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
});

// PUT /books/:id - Update an existing book
router.put('/:id', (req, res) => {
  try {
    const book = findBookById(req.params.id);

    if (!book) {
      return res.status(404).json({
        error: `Book not found with ID: ${req.params.id}`
      });
    }

    const { title, author, imageUrl, year } = req.body;

    // Check if at least one field is provided
    if (!title && !author && !imageUrl && !year) {
      return res.status(400).json({
        error: 'At least one field must be provided to update'
      });
    }

    // Validate provided fields
    const validationErrors = validateBookData(req.body, true);
    if (validationErrors.length > 0) {
      return res.status(400).json({
        error: 'Validation failed',
        details: validationErrors
      });
    }

    // Update only provided fields
    if (title !== undefined) book.title = title.trim();
    if (author !== undefined) book.author = author.trim();
    if (imageUrl !== undefined) book.imageUrl = imageUrl.trim();
    if (year !== undefined) book.year = year;

    res.status(200).json({
      message: 'Book updated successfully',
      book: book
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
});

// DELETE /books/:id - Delete a book
router.delete('/:id', (req, res) => {
  try {
    const bookIndex = books.findIndex(book => book.id === parseInt(req.params.id));

    if (bookIndex === -1) {
      return res.status(404).json({
        error: `Book not found with ID: ${req.params.id}`
      });
    }

    const deletedBook = books[bookIndex];
    books.splice(bookIndex, 1);

    res.status(200).json({
      message: 'Book deleted successfully',
      book: deletedBook
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
});

module.exports = router;
