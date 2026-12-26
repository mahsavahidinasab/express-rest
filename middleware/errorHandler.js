const errorHandler = (err, req, res, next) => {
    let statusCode = 500;
    let message = "Internal Server Error";

    // Mongoose Validation Error
    if(err.name === "ValidationError") {
        statusCode = 400;
        message = err.message;
    }

    // Invalid MongoDB Data Type
    else if(err.name === "CastError") {
        statusCode = 400;
        message = "Invalid Data Format";
    }

    // Duplicate Value Error
    else if(err.code === 11000) {
        statusCode = 409;
        message = "This Value Already Exists";
    }

    // Custom error status
    else if (err.statusCode) {
        statusCode = err.statusCode;
        message = err.message;
    }
    console.log(err);

    res.status(statusCode).json({
        success: false,
        message
    });


};

module.exports = errorHandler;