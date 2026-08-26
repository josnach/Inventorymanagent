require('dotenv').config();
const express = require('express');
const productRoutes = require('./routes/productRoute');
const userRoutes = require('./routes/userRoute');
const connectDB = require('./config/databaseConfig');



connectDB(); // Connect to the database

const app = express();

// Middleware to parse JSON requests
app.use(express.json());

// Use product routes
app.use('/products', productRoutes);
app.use('/users', userRoutes);


app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});