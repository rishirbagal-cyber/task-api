const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true // ✅ IMPORTANT (UNIQUE INDEX)
    },
    password: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model("User", userSchema);