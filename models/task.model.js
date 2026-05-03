const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    title: String,
    status: String,
    priority: String,
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
});

// ✅ INDEX 1 (for fast user queries)
taskSchema.index({ userId: 1 });

// ✅ INDEX 2 (compound index for filtering)
taskSchema.index({ status: 1, priority: 1 });

module.exports = mongoose.model("Task", taskSchema);