const express = require('express');
const app = express();
const port = 3000;
const path=require('path');
app.set('view engine','ejs');
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
const methodOverride = require('method-override');
app.use(methodOverride('_method'));

let posts = [
  {
    id: 1,
    title: "How I Got Started in Web Development",
    content: "In 2023, I built my first to-do app with HTML, CSS, and JavaScript. That small project sparked my journey into full stack development...",
  
  },
  {
    id: 2,
    title: "REST APIs with Node and Express Explained Simply",
    content: "REST APIs allow communication between client and server. With Express, we define routes like GET, POST, PUT, DELETE to handle requests...",
   
  },
  {
    id: 3,
    title: "Top 5 VS Code Extensions Every Developer Should Use",
    content: "Here are my top picks: 1) Prettier, 2) Live Server, 3) GitLens, 4) REST Client, and 5) ESLint. These tools will boost your coding speed and quality...",
   

  },
  {
    id: 4,
    title: "Why JavaScript is Still the King of the Web",
    content: "Even with new languages and tools, JavaScript dominates because of its flexibility on both frontend and backend using Node.js...",
   
  
  },
  {
    id: 5,
    title: "Deploy Your Node.js App for Free Using Render",
    content: "Render lets you host your Node.js apps for free. Simply connect your GitHub repo, set environment variables, and go live in minutes...",
   
    },

    {
        id: 6,
        title: "Understanding Asynchronous JavaScript with Promises and Async/Await",
        content: "Asynchronous programming is key in JavaScript. Promises and async/await make it easier to handle operations like API calls without blocking the main thread...",
    },
    ];


// Display all posts
app.get("/posts", (req, res) => {
    
   res.render("index.ejs",{posts : posts});
});
// Display form to create a new post
app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});
// Handle form submission to create a new post
app.post("/posts", (req, res) => 
    {
    const { title, content} = req.body;
    const newPost = {
        id: posts.length + 1,
        title,
        content,
    };
    posts.push(newPost);
    res.redirect("/posts");
});
// Display a single post by ID
app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    // Convert id to number for comparison
    let post = posts.find((post) => post.id === Number(id));
    if (!post) {
        return res.status(404).send("Post not found");
    }
    res.render("show.ejs", { post });
});
// Display form to edit a post
app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find((post) => post.id === Number(id));
    if (!post) {
        return res.status(404).send("Post not found");
    }
    res.render("edit.ejs", { post });
});

app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;
    posts = posts.filter((post) => post.id !== Number(id));
    res.redirect("/posts");
});

app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let { title, content } = req.body;
    let post = posts.find((post) => post.id === Number(id));
    if (post) {
        if (title) post.title = title;
        if (content) post.content = content;
    }
    res.redirect("/posts");
});

app.get("/", (req, res) => {
    res.redirect("/posts"); // or render a home.ejs
});
app.get("/about", (req, res) => {
    res.render("about.ejs");
});
app.get("/contact", (req, res) => {
    res.render("contact.ejs");
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
