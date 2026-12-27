var express = require("express");
var server = express();
var routes = require("./routes/route");
const mongoURI = process.env.MONGODB_URI;

var mongoose = require("mongoose");
const cors = require("cors");

if (!mongoURI) {
    console.error("Error: MONGO URI is missing in .env");
    process.exit(1);
}

mongoose
    .connect(mongoURI)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("db error"));

server.use(cors());
server.use(express.json());
server.use(routes);

server.listen(8000, function check(error) {
    if (error) {
        console.log("error");
    } else {
        console.log("started");
    }
});

// Global error handler
server.use((err, req, res, next) => {
    if (err.name === "CastError" && err.kind === "ObjectId") {
        return res.status(400).json({
            status: false,
            message: "Invalid user ID format",
        });
    }

    console.error("Unhandled Error:", err);
    const statusCode = err.status || 500;
    res.status(statusCode).json({
        status: false,
        message: err.message || "Internal Server Error",
    });
});
