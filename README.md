# 🎬 MovieVault — Movie Collection System

A full-stack CRUD web application to manage your personal movie collection.

## Tech Stack
- **Node.js** + **Express** — backend server
- **MongoDB Atlas** + **Mongoose** — database & ODM
- **EJS** — server-side templating
- **dotenv** — environment variable management

## Features
- ✅ View all movies in a clean table
- ✅ Add a new movie
- ✅ Edit any movie
- ✅ Delete a movie (with confirmation)
- ✅ Search by movie name or director
- ✅ Filter by genre
- ✅ Sort by name, rating, or release year
- ✅ Input validation with error messages
- ✅ Request logger (logs/access.log)
- ✅ Error logger (logs/error.log)
- ✅ 404 & global error handler

## Project Structure
```
movie-collection/
├── config/
│   └── db.js                  # MongoDB connection
├── controllers/
│   └── movieController.js     # All route logic
├── logs/
│   ├── access.log             # Auto-generated
│   └── error.log              # Auto-generated
├── middleware/
│   ├── logger.js              # Request logger
│   └── errorHandler.js        # 404 & error handler
├── models/
│   └── movie.js               # Mongoose schema
├── public/
│   ├── css/style.css
│   └── js/main.js
├── routes/
│   └── movieRoutes.js
├── utils/
│   └── helpers.js
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── movies/
│   │   ├── index.ejs          # All movies
│   │   ├── add.ejs            # Add form
│   │   └── edit.ejs           # Edit form
│   └── error.ejs
├── .env
├── .gitignore
├── app.js
└── package.json
```

## Setup & Run

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure `.env`**
   ```
   PORT=3000
   MONGO_URI=your_mongodb_atlas_connection_string
   ```

3. **Start the server**
   ```bash
   # Production
   npm start

   # Development (auto-restart on file change — Node 18+)
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## Movie Schema
| Field       | Type   | Validation                  |
|-------------|--------|-----------------------------|
| name        | String | Required                    |
| director    | String | Required                    |
| genre       | String | Enum (10 genres)            |
| releaseYear | Number | Required, min 1888          |
| rating      | Number | Required, 1–10              |
