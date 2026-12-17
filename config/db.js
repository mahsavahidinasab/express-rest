const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully")
    } catch (error) {
        console.log("MongoDB connection failed:", error.message);
        process.exit(1); // stops the application if it cannot connect. We don't want MealMate running without its database.
    }
};

module.exports = connectDB;