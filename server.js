const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./config/db'); // Test kết nối DB
// --- ĐOẠN CODE KIỂM TRA KẾT NỐI (Thêm vào đây) ---
db.getConnection()
    .then(connection => {
        console.log("✅ ĐÃ KẾT NỐI THÀNH CÔNG VỚI DATABASE!");
        console.log(`👉 Đang dùng User: '${connection.config.user}' | Database: '${connection.config.database}'`);
        connection.release();
    })
    .catch(err => {
        console.error("❌ KẾT NỐI THẤT BẠI! Vui lòng kiểm tra lại db.js");
        console.error("⚠️  Lỗi chi tiết:", err.code); // In mã lỗi (VD: ER_ACCESS_DENIED_ERROR)
        console.error("⚠️  Thông báo:", err.message); // In thông báo lỗi
    });
    
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// --- 1. AUTH ROUTES (Quan trọng nhất) ---
const authController = require('./controllers/authController');
app.post('/api/register', authController.register);
app.post('/api/login', authController.login);

// --- 2. MOVIE ROUTES ---
const movieRoutes = require('./routes/movieRoutes');
app.use('/api/movies', movieRoutes);

// --- 3. CÁC API KHÁC (Booking, Dashboard...) ---
const showtimeController = require('./controllers/showtimeController');
const dashboardController = require('./controllers/dashboardController');
const bookingController = require('./controllers/bookingController');

// Booking & Showtime
app.get('/api/movies/:movieId/showtimes', showtimeController.getShowtimesByMovie);
app.get('/api/showtimes/:showtimeId/seats', bookingController.getBookedSeats); // Dùng 1 cái thôi
app.post('/api/bookings', bookingController.createBooking);
app.get('/api/bookings/user/:userId', bookingController.getUserBookings);
app.post('/api/bookings/verify', bookingController.verifyTicket);

// Admin Stats
app.get('/api/admin/stats', dashboardController.getStats);

// --- CHẠY SERVER ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`=============================================`);
    console.log(`🚀 SERVER ĐANG CHẠY TẠI PORT ${PORT}`);
    console.log(`=============================================`);
});