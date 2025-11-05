const express = require('express');
const app = express();
const authRoutes = require('./routes/auth')
const connectDB = require('./config/db');
const cors = require('cors');
require('dotenv').config();

// Connect Database
connectDB();

// Middlewares
app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.send('Hello server!');
})

app.use('/api/auth', authRoutes);

const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`The server is running on port ${PORT}`);
})