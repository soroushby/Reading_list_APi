# Reading List API

A RESTful API built with Express.js for managing a personal reading list. This API allows you to create, read, update, and delete books from your reading list.

## Features

- Add new books to your reading list
- View all books in your collection
- Get details of a specific book
- Update book information
- Remove books from your list
- Full input validation and error handling
- Clean JSON responses

## Technology Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Express Router** - Modular route handling
- **JSON** - Data format

## Installation

1. Clone the repository:
```bash
git clone https://github.com/soroushby/Reading_list_APi.git
cd Reading_list_APi
```

2. Install dependencies:
```bash
npm install
```

## Running the Server

Start the server with:
```bash
npm start
```

The server will start on `http://localhost:3000`

You should see:
```
📚 Reading List API is running on http://localhost:3000
📖 Visit http://localhost:3000/books to view all books
```

## API Endpoints

### 1. Get All Books
**Endpoint:** `GET /books`

**Description:** Retrieves all books in the reading list.

**Response (200 OK):**
```json
{
  "count": 3,
  "books": [
    {
      "id": 1,
      "title": "The Pragmatic Programmer",
      "author": "Andrew Hunt and David Thomas",
      "imageUrl": "https://m.media-amazon.com/images/I/71VStAHfb-L._SY466_.jpg",
      "year": 1999
    }
  ]
}
```

**Testing with curl:**
```bash
curl http://localhost:3000/books
```

---

### 2. Get Specific Book
**Endpoint:** `GET /books/:id`

**Description:** Retrieves a single book by its ID.

**Response (200 OK):**
```json
{
  "id": 1,
  "title": "The Pragmatic Programmer",
  "author": "Andrew Hunt and David Thomas",
  "imageUrl": "https://m.media-amazon.com/images/I/71VStAHfb-L._SY466_.jpg",
  "year": 1999
}
```

**Error Response (404 Not Found):**
```json
{
  "error": "Book not found with ID: 999"
}
```

**Testing with curl:**
```bash
curl http://localhost:3000/books/1
```

---

### 3. Add New Book
**Endpoint:** `POST /books`

**Description:** Adds a new book to the reading list.

**Request Body:**
```json
{
  "title": "JavaScript: The Good Parts",
  "author": "Douglas Crockford",
  "imageUrl": "https://m.media-amazon.com/images/I/81kqrwS1nNL._SY466_.jpg",
  "year": 2008
}
```

**Response (201 Created):**
```json
{
  "message": "Book added successfully",
  "book": {
    "id": 4,
    "title": "JavaScript: The Good Parts",
    "author": "Douglas Crockford",
    "imageUrl": "https://m.media-amazon.com/images/I/81kqrwS1nNL._SY466_.jpg",
    "year": 2008
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "error": "Validation failed",
  "details": [
    "title is required and must be a non-empty string",
    "year is required and must be a number"
  ]
}
```

**Testing with curl:**
```bash
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "JavaScript: The Good Parts",
    "author": "Douglas Crockford",
    "imageUrl": "https://m.media-amazon.com/images/I/81kqrwS1nNL._SY466_.jpg",
    "year": 2008
  }'
```

---

### 4. Update Book
**Endpoint:** `PUT /books/:id`

**Description:** Updates an existing book's information. All fields are optional, but at least one must be provided.

**Request Body:**
```json
{
  "title": "Clean Code: Updated Edition",
  "year": 2009
}
```

**Response (200 OK):**
```json
{
  "message": "Book updated successfully",
  "book": {
    "id": 2,
    "title": "Clean Code: Updated Edition",
    "author": "Robert C. Martin",
    "imageUrl": "https://m.media-amazon.com/images/I/51E2055ZGUL._SY445_SX342_.jpg",
    "year": 2009
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "error": "Book not found with ID: 999"
}
```

**Error Response (400 Bad Request):**
```json
{
  "error": "At least one field must be provided to update"
}
```

**Testing with curl:**
```bash
curl -X PUT http://localhost:3000/books/2 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Clean Code: Updated Edition",
    "year": 2009
  }'
```

---

### 5. Delete Book
**Endpoint:** `DELETE /books/:id`

**Description:** Removes a book from the reading list.

**Response (200 OK):**
```json
{
  "message": "Book deleted successfully",
  "book": {
    "id": 3,
    "title": "You Don't Know JS",
    "author": "Kyle Simpson",
    "imageUrl": "https://m.media-amazon.com/images/I/81kqrwS1nNL._SY466_.jpg",
    "year": 2014
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "error": "Book not found with ID: 999"
}
```

**Testing with curl:**
```bash
curl -X DELETE http://localhost:3000/books/3
```

---

## Project Structure

```
reading-list-api/
├── routes/
│   └── books.js          # Book routes and business logic
├── app.js                # Main application file
├── package.json          # Project metadata and dependencies
└── README.md            # Project documentation
```

---

## Error Handling

The API provides clear error messages for common issues:

- **400 Bad Request** - Invalid or missing data
- **404 Not Found** - Book or route doesn't exist
- **500 Internal Server Error** - Server-side errors

All errors return JSON with descriptive messages:
```json
{
  "error": "Error message",
  "details": ["Specific validation errors"]
}
```

---

## Data Validation

The API validates all incoming data:

- **title**: Required string, cannot be empty
- **author**: Required string, cannot be empty
- **imageUrl**: Required string, cannot be empty
- **year**: Required number

For updates, fields are optional but must be valid if provided.

---

## Initial Data

The API comes pre-loaded with three programming books:

1. **The Pragmatic Programmer** by Andrew Hunt and David Thomas (1999)
2. **Clean Code** by Robert C. Martin (2008)
3. **You Don't Know JS** by Kyle Simpson (2014)

---

## Notes

- **Data Persistence:** Books are stored in memory. Data will reset when the server restarts.
- **ID Generation:** IDs are auto-incremented based on the highest existing ID.
- **Validation:** All inputs are validated before processing.
- **Error Messages:** Clear, descriptive error messages for troubleshooting.

---

## What I Learned

- Implementing RESTful API design principles
- Using Express Router for modular route organization
- Proper HTTP status code usage (200, 201, 400, 404, 500)
- Input validation and error handling best practices
- Creating helper functions to keep code DRY
- Structuring Express.js applications

## Challenges Faced

- Implementing comprehensive validation for both POST and PUT requests
- Handling partial updates (PUT) vs full creation (POST)
- Ensuring unique ID generation when books are deleted
- Creating consistent error response formats

## Solutions Implemented

- Created separate validation functions for creation vs updates
- Used helper functions (`findBookById`, `getNextId`, `validateBookData`) to avoid code duplication
- Implemented clear error messages with specific validation details
- Added proper try-catch blocks for error handling

---

## License

ISC

---

**Happy Reading!** 📚
