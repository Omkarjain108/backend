require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const mongoConnect = require('./config/db');

const app = express();

app.use(express.json());
app.use(cookieParser());

// Connect to services
mongoConnect();

// Import routes
const authRoutes = require('./routes/auth');

// Routes
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`App running at port ${PORT}`)
})