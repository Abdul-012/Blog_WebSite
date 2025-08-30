# Blog Website

A simple blog website built with Node.js, Express, and EJS.

## Features
- Create, view, edit, and delete blog posts
- Responsive design with custom CSS
- Clean project structure

## Project Structure
```
Blog_WebSite/
├── index.js            # Main server file
├── package.json        # Project dependencies
├── public/
│   └── styles.css      # CSS styles
├── views/
│   ├── index.ejs       # Home page
│   ├── new.ejs         # New post form
│   ├── edit.ejs        # Edit post form
│   └── show.ejs        # Post details
└── .gitignore          # Files/folders ignored by git
```

## Getting Started
1. Install dependencies:
   ```sh
   npm install
   ```
2. Start the server:
   ```sh
   node index.js
   ```
3. Visit `http://localhost:3000` in your browser.

## Environment Variables
Create a `.env` file for any secrets or configuration (if needed). Example:
```
PORT=3000
DB_URL=your_database_url
```

## License
MIT
