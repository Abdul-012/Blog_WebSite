# 🚀 Blog Application (CRUD)

A simple **CRUD Blog Application** built with **Node.js, Express, and EJS**.  
Users can create, read, update, and delete blog posts.  
This project demonstrates backend fundamentals with Express and EJS templating.

---

## ✨ Features
- Create new blog posts
- View all posts
- Edit posts
- Delete posts
- EJS templating for frontend
- Method override for PATCH & DELETE
- Responsive design with custom CSS
- Clean project structure

---

## 🛠 Tech Stack
- **Backend:** Node.js, Express.js  
- **Frontend:** EJS Templates, HTML, CSS  
- **Database (optional):** MongoDB with Mongoose  
- **Other:** Method-Override, Body-Parser

---

## 📂 Project Structure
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

---

## 🚦 Getting Started
1. Install dependencies:
   ```sh
   npm install
   ```
2. Start the server:
   ```sh
   node index.js
   ```
3. Visit `http://localhost:3000` in your browser.

---

## 🔐 Environment Variables
Create a `.env` file for any secrets or configuration (if needed). Example:
```
PORT=3000
DB_URL=your_database_url
```

---

## 📄 License
MIT
