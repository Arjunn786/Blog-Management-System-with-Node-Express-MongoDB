# Blog Management System

A comprehensive Blog Management System built with Node.js, Express, and MongoDB.

## Features

- ✅ Complete CRUD operations for blog posts
- ✅ Schema validation with Mongoose
- ✅ Category filtering
- ✅ View counter functionality
- ✅ Custom middleware for logging and error handling
- ✅ Environment variable configuration
- ✅ MVC architecture

## Project Structure

```
Blog-Management-System-with-Node-Express-MongoDB/
├── controllers/
│   └── blogController.js
├── middleware/
│   └── middleware.js
├── models/
│   └── Blog.js
├── routes/
│   └── blogRoutes.js
├── .env
├── package.json
└── server.js
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory with:
   ```
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/blogDB
   ```
4. Start MongoDB service on your system
5. Run the application:
   ```bash
   npm start
   # or for development
   npm run dev
   ```

## API Endpoints

### Blog Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/blogs` | Create a new blog |
| GET | `/blogs` | Get all blogs (supports ?category=tech filter) |
| GET | `/blogs/:id` | Get a specific blog by ID (increments views) |
| PATCH | `/blogs/:id` | Update a blog |
| DELETE | `/blogs/:id` | Delete a blog |

## Blog Schema

```javascript
{
  title: String (required, 5-100 chars),
  content: String (required, min 20 chars),
  author: String (required, letters and spaces only),
  category: Enum ["tech", "lifestyle", "education", "travel"] (default: "tech"),
  views: Number (default: 0, min: 0),
  isPublished: Boolean (default: false),
  publishedAt: Date (required if isPublished: true),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

## Example Usage

### Create a Blog
```bash
POST /blogs
Content-Type: application/json

{
  "title": "Getting Started with Node.js",
  "content": "Node.js is a powerful runtime for building server-side applications...",
  "author": "John Doe",
  "category": "tech",
  "isPublished": true
}
```

### Get All Blogs
```bash
GET /blogs
# or filter by category
GET /blogs?category=tech
```

### Get Single Blog
```bash
GET /blogs/64f5a1b2c3d4e5f6g7h8i9j0
```

### Update a Blog
```bash
PATCH /blogs/64f5a1b2c3d4e5f6g7h8i9j0
Content-Type: application/json

{
  "title": "Updated Title",
  "isPublished": true
}
```

### Delete a Blog
```bash
DELETE /blogs/64f5a1b2c3d4e5f6g7h8i9j0
```

## Features Implemented

- ✅ Environment configuration with dotenv
- ✅ MongoDB connection with Mongoose
- ✅ Comprehensive schema validations
- ✅ Custom validators for publishedAt field
- ✅ Automatic view counter increment
- ✅ Category filtering
- ✅ Custom logger middleware
- ✅ Error handling middleware
- ✅ MVC architecture
- ✅ Clean and maintainable code

## Error Handling

The application includes comprehensive error handling for:
- Validation errors
- Database connection issues
- Invalid ObjectId formats
- Duplicate entries
- 404 routes
- General server errors

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv