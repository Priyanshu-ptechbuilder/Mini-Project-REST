const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const { v4: uuidv4 } = require("uuid"); // Importing uuid for generating unique IDs

const methodOverride = require("method-override"); // Middleware to support PUT and DELETE methods in forms
app.use(methodOverride("_method")); // Override HTTP methods using query parameter _method


app.use(express.json()); // Middleware to parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Middleware to parse URL-encoded bodies
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views")); // Set the views directory for EJS templates
app.use(express.static(path.join(__dirname, "public"))); // Serve static files from the public directory

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

let posts = [
  {
    id: uuidv4(), 
    username: "JohnDoe",
    content: "This is my first post!",
  },
  {
    id: uuidv4(), 
    username: "RinSoDoe",
    content: "Hello, world! This is Jane's post.",
  },
  { id: uuidv4(), 
    username: "Alice", 
    content: "I love programming!" },
];

//this is the home route
app.get("/posts", (req, res) => {
  //   res.send("GET request received");

  res.render("index.ejs", { posts });
});


// Route to render the form for creating a new post
app.get("/posts/new", (req, res) => {
  res.render("new.ejs");
});

// Route to handle the form submission for creating a new post
app.post("/posts", (req, res) => {
   const { username, content } = req.body; 
   let id = uuidv4(); // Generate a new unique ID for the post
  posts.push({ id, username, content }); 
  res.redirect("/posts");
});


// Route to display a specific post based on its ID
app.get("/posts/:id", (req, res) => {
    let  {id} = req.params;
    // console.log(id);
    
    let post = posts.find((p) => id === p.id);
    // res.send("received id ")
    console.log(post);
    res.render("show.ejs", { post });
});



// Route to handle the form submission for editing a post
app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let newContent = req.body.content; 
    let post = posts.find((p) => id === p.id);
    post.content = newContent; 
    res.redirect("/posts"); 
});
// Route to render the form for editing a post
app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs", { post });
});


// Route to handle the deletion of a post
app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;
    posts = posts.filter((p) => p.id !== id); // Remove the post with the given ID
    res.redirect("/posts"); // Redirect to the posts list
});