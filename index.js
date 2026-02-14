// Load biến môi trường từ file .env
require('dotenv').config();

// Import thư viện
const express = require('express');
const mongoose = require('mongoose');

// Khởi tạo app
const app = express();

// Cho phép nhận JSON từ client
app.use(express.json());

// Kết nối MongoDB
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// Route test
app.get('/', (req, res) => {
    res.send("🚀 API is running...");
});

// Khởi động server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🔥 Server running on port ${PORT}`);
});
