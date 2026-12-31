var mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
        minlength: [2, "Name must be at least 2 characters"],
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
    },
    phone: {
        type: String,
        required: false,
        default: "",
        trim: true,
        match: [
            /^$|^\+?[0-9\s\-()]{7,15}$/,
            "Please enter a valid phone number",
        ],
    },
});

module.exports = mongoose.model("employees", userSchema);
