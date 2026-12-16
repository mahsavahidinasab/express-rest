const express = require("express");
const app = express();
const PORT = 3000;

const recipeRoutes = require("./routes/recipeRoutes")
const errorHandler = require("./middleware/errorHandler")

const requestLogger = (req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
}


app.use(express.json());
app.use(requestLogger);

app.use('/api/v1/recipes', recipeRoutes);


app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`server is running on ${PORT}`)
})