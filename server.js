const express = require("express");
const app = express();
const PORT = 3000;

// app.use(express.json())

app.get('/', (req, res) => {
    res.send("Welcome to my API");
});

app.get('/about', (req, res) => {
    res.send("this is my first Express application");
});

app.get('/api/user', (req, res) => {
    res.json({
        name: "mahsa", 
        role: "developer",
        experience: 3
    });
});

// Create a GET route called /contact that returns your contact information as JSON.
app.get('/create', (req, res) => {
    res.json({
        email: "mahsa.vahidinasab@gmail.com",
        phone: 4384706102
    });
});

// Create a GET route called /products that returns an array of three products.
app.get('/products', (req, res) => {
    res.json([
        {
            name: "shampoo",
            price: 7.99
        },
        {
            name: "conditoner",
            price: 6.99
        },
        {
            name: "hair mask",
            price: 12.99
        }
    ]);
});

// Create a GET route called /api/status that returns { success: true, message: 'API is running' }.
app.get('/api/status', (req, res) => {
    res.json({
        success: true,
        message: "API is running"
    });
});

// Create a GET route called /hello that returns a welcome message using res.send().
app.get('/hello', (req, res) => {
    res.send("Welcome to my express app");
});

app.listen(PORT, () => {
    console.log(`server is running on ${PORT}`)
})