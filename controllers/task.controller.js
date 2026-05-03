const Task = require("../models/task.model");

// 🔥 CACHE VARIABLES
let cache = null;
let cacheTime = null;
const CACHE_DURATION = 60 * 1000; // 60 seconds

// ✅ CREATE TASK
exports.createTask = async (req, res) => {
    try {
        const task = await Task.create(req.body);

        // ❌ CLEAR CACHE (IMPORTANT)
        cache = null;
        cacheTime = null;

        res.json(task);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// ✅ GET ALL TASKS (WITH CACHE)
exports.getTasks = async (req, res) => {
    try {
        const now = Date.now();

        // 🔥 RETURN CACHE IF VALID
        if (cache && (now - cacheTime < CACHE_DURATION)) {
            return res.json({ source: "cache", data: cache });
        }

        // ❌ FETCH FROM DB
        const tasks = await Task.find();

        // ✅ STORE IN CACHE
        cache = tasks;
        cacheTime = now;

        res.json({ source: "db", data: tasks });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// ✅ UPDATE TASK
exports.updateTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        // ❌ CLEAR CACHE
        cache = null;
        cacheTime = null;

        res.json(task);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// ✅ DELETE TASK
exports.deleteTask = async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);

        // ❌ CLEAR CACHE
        cache = null;
        cacheTime = null;

        res.json({ message: "Deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};