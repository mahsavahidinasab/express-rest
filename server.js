require("dotenv").config();

const dns = require("dns");
dns.setServers(['8.8.8.8', '1.1.1.1']);

const express = require("express");
const app = express();

const connectDB = require('./config/db');
const recipeRoutes = require("./routes/recipeRoutes")
const errorHandler = require("./middleware/errorHandler");

const PORT = process.env.PORT || 3000;


const requestLogger = (req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
}


app.use(express.json());
app.use(requestLogger);

app.use('/api/v1/recipes', recipeRoutes);


app.use(errorHandler);

// connect to database before starting the server
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`server is running on ${PORT}`)
    });
});